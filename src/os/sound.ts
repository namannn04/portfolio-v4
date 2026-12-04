// Tiny synthesized UI sounds. No audio files: everything is generated with Web Audio.

let ctx: AudioContext | null = null;
let muted = false;

export function setMuted(m: boolean) {
  muted = m;
}

function ac() {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType = 'square', gain = 0.05, delay = 0) {
  if (muted) return;
  const a = ac();
  const t = a.currentTime + delay;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

export function playSound(name: 'click' | 'error' | 'ding' | 'open' | 'startup') {
  try {
    switch (name) {
      case 'click':
        tone(1800, 0.02, 'square', 0.02);
        break;
      case 'open':
        tone(660, 0.05, 'triangle', 0.05);
        tone(990, 0.07, 'triangle', 0.05, 0.05);
        break;
      case 'ding':
        tone(1320, 0.25, 'sine', 0.08);
        tone(1760, 0.3, 'sine', 0.05, 0.08);
        break;
      case 'error':
        tone(220, 0.18, 'square', 0.06);
        tone(180, 0.22, 'square', 0.06, 0.12);
        break;
      case 'startup':
        [392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.5, 'triangle', 0.05, i * 0.13));
        tone(261.63, 1.2, 'sine', 0.05, 0.1);
        break;
    }
  } catch {
    /* audio blocked until the first gesture; ignore */
  }
}
