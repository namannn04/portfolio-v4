// Room sound: synthesized key taps, mouse clicks, a soft computer hum and room tone.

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

    // a barely audible fan hum from the desktop tower
    const hum = ctx.createOscillator();
    hum.frequency.value = 110;
    const hg = ctx.createGain();
    hg.gain.value = 0.004;
    hum.connect(hg).connect(this.ambient);
    hum.start();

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
    const f = (big ? 1600 : 3000) + Math.random() * 700;
    if (down) {
      this.burst(f, 2.5, big ? 0.3 : 0.2, 0.025);
      this.burst(f * 0.35, 1.2, 0.12, 0.035, 0.003);
    } else this.burst(f * 1.4, 3, 0.12, 0.025);
  }

  click(down: boolean) {
    this.burst(down ? 3800 : 4600, 4, down ? 0.4 : 0.22, 0.02);
  }

  powerOn() {
    const ctx = this.ctx;
    if (!ctx || !this.master || this.muted) return;
    // a soft, original power-on chord (two detuned sines per note, slow fade)
    const t = ctx.currentTime;
    [349.23, 440, 523.25].forEach((f, i) => {
      for (const detune of [-4, 4]) {
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.value = f;
        o.detune.value = detune;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t + i * 0.04);
        g.gain.exponentialRampToValueAtTime(0.03, t + i * 0.04 + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
        o.connect(g).connect(this.master!);
        o.start(t + i * 0.04);
        o.stop(t + 1.9);
      }
    });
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
