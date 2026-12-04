// Room sound: synthesized keyboard clacks, mouse clicks, a CRT whine and soft room tone.

export class RoomAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private ambient: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  muted = false;

  start() {
    if (this.ctx) return;
    const ctx = new AudioContext();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 1;
    this.master.connect(ctx.destination);

    // one second of white noise reused by every sound
    const buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.noise = buf;

    // room tone: brown-ish noise, heavily low-passed
    this.ambient = ctx.createGain();
    this.ambient.gain.value = 0;
    this.ambient.connect(this.master);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 260;
    const ag = ctx.createGain();
    ag.gain.value = 0.05;
    src.connect(lp).connect(ag).connect(this.ambient);
    src.start();

    // CRT: mains hum plus a very quiet flyback whine
    const hum = ctx.createOscillator();
    hum.frequency.value = 50;
    const hg = ctx.createGain();
    hg.gain.value = 0.012;
    hum.connect(hg).connect(this.ambient);
    hum.start();
    const whine = ctx.createOscillator();
    whine.frequency.value = 15625;
    const wg = ctx.createGain();
    wg.gain.value = 0.0012;
    whine.connect(wg).connect(this.ambient);
    whine.start();

    this.ambient.gain.setTargetAtTime(1, ctx.currentTime, 1.5);
  }

  dispose() {
    void this.ctx?.close();
    this.ctx = null;
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 1, this.ctx.currentTime, 0.05);
  }

  private burst(freq: number, q: number, gain: number, dur: number, delay = 0) {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.noise || this.muted) return;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = freq;
    bp.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bp).connect(g).connect(this.master);
    src.start(t, Math.random() * 0.8, dur + 0.02);
  }

  key(down: boolean, big = false) {
    const f = (big ? 1300 : 2400) + Math.random() * 900;
    if (down) {
      this.burst(f, 2.5, big ? 0.5 : 0.35, 0.035);
      this.burst(f * 0.3, 1.2, 0.25, 0.05, 0.004);
    } else this.burst(f * 1.4, 3, 0.12, 0.025);
  }

  click(down: boolean) {
    this.burst(down ? 3800 : 4600, 4, down ? 0.4 : 0.22, 0.02);
  }

  powerOn() {
    const ctx = this.ctx;
    if (!ctx || !this.master || this.muted) return;
    // degauss "thunk" + rising whine
    this.burst(90, 0.8, 0.8, 0.5);
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    const g = ctx.createGain();
    const t = ctx.currentTime;
    o.frequency.setValueAtTime(60, t);
    o.frequency.exponentialRampToValueAtTime(140, t + 0.6);
    g.gain.setValueAtTime(0.05, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    const lp = ctx.createBiquadFilter();
    lp.frequency.value = 400;
    o.connect(lp).connect(g).connect(this.master);
    o.start();
    o.stop(t + 0.9);
  }

  whoosh() {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.noise || this.muted) return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 0.8;
    bp.frequency.setValueAtTime(300, t);
    bp.frequency.exponentialRampToValueAtTime(1400, t + 0.5);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    src.connect(bp).connect(g).connect(this.master);
    src.start(t, 0, 1);
  }
}
