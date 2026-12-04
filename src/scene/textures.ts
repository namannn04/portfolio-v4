import * as THREE from 'three';

// All surface textures are painted on canvases at runtime, so the room needs no image downloads.

// next/font gives the web fonts generated family names; read them from the CSS variables.
export function mono() {
  const f = getComputedStyle(document.documentElement).getPropertyValue('--font-space-mono').trim();
  return f ? `${f}, monospace` : 'monospace';
}

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!] as const;
}

function rand(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function finish(c: HTMLCanvasElement, repeat?: [number, number]) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
}

export function woodTexture(base = '#6b4226', dark = '#4a2c17', seed = 7, repeat?: [number, number]) {
  const [c, g] = canvas(1024, 512);
  const r = rand(seed);
  g.fillStyle = base;
  g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 260; i++) {
    const y = r() * 512;
    g.strokeStyle = r() > 0.5 ? dark : '#8a5a36';
    g.globalAlpha = 0.08 + r() * 0.18;
    g.lineWidth = 0.5 + r() * 2.5;
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 32) g.lineTo(x, y + Math.sin(x * 0.006 + i) * 6 + (r() - 0.5) * 2);
    g.stroke();
  }
  // a few knots
  for (let i = 0; i < 4; i++) {
    const x = r() * 1024;
    const y = r() * 512;
    for (let k = 0; k < 7; k++) {
      g.globalAlpha = 0.12;
      g.strokeStyle = dark;
      g.beginPath();
      g.ellipse(x, y, 6 + k * 5, 2 + k * 2, 0, 0, Math.PI * 2);
      g.stroke();
    }
  }
  g.globalAlpha = 1;
  return finish(c, repeat);
}

export function wallTexture() {
  const [c, g] = canvas(512, 512);
  const r = rand(3);
  g.fillStyle = '#2a2b33';
  g.fillRect(0, 0, 512, 512);
  const img = g.getImageData(0, 0, 512, 512);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (r() - 0.5) * 14;
    img.data[i] += n;
    img.data[i + 1] += n;
    img.data[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  return finish(c, [4, 2]);
}

export function rugTexture() {
  const [c, g] = canvas(512, 512);
  g.fillStyle = '#3b1f1f';
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#c49a4a';
  g.lineWidth = 10;
  g.strokeRect(30, 30, 452, 452);
  g.lineWidth = 3;
  g.strokeRect(54, 54, 404, 404);
  g.fillStyle = '#5a2a2a';
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 8; j++) {
      g.save();
      g.translate(96 + i * 46, 96 + j * 46);
      g.rotate(Math.PI / 4);
      g.fillStyle = (i + j) % 2 ? '#6e3030' : '#2b5a5a';
      g.fillRect(-12, -12, 24, 24);
      g.restore();
    }
  return finish(c);
}

export function labelTexture(text: string, opts: { w?: number; h?: number; bg?: string; fg?: string; font?: string } = {}) {
  const { w = 512, h = 128, bg = 'transparent', fg = '#333', font = `bold 64px ${mono()}` } = opts;
  const [c, g] = canvas(w, h);
  if (bg !== 'transparent') {
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
  }
  g.fillStyle = fg;
  g.font = font;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, w / 2, h / 2);
  return finish(c);
}

export function stickyNoteTexture(lines: string[], color = '#ffe86b') {
  const [c, g] = canvas(256, 256);
  g.fillStyle = color;
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = 'rgba(0,0,0,0.06)';
  g.fillRect(0, 0, 256, 40);
  g.fillStyle = '#1d2b6b';
  g.font = '30px "Comic Sans MS", "Segoe Print", cursive';
  g.textAlign = 'center';
  lines.forEach((l, i) => g.fillText(l, 128, 100 + i * 42));
  return finish(c);
}

export function posterTexture(logo: HTMLImageElement | null) {
  const [c, g] = canvas(600, 840);
  const grd = g.createLinearGradient(0, 0, 0, 840);
  grd.addColorStop(0, '#111');
  grd.addColorStop(1, '#1c1408');
  g.fillStyle = grd;
  g.fillRect(0, 0, 600, 840);
  g.strokeStyle = '#f5a524';
  g.lineWidth = 6;
  g.strokeRect(24, 24, 552, 792);
  if (logo) {
    g.save();
    g.filter = 'invert(1)';
    g.globalCompositeOperation = 'screen';
    g.drawImage(logo, 100, 120, 400, 292);
    g.restore();
  }
  g.fillStyle = '#f5a524';
  g.textAlign = 'center';
  g.font = `bold 54px ${mono()}`;
  g.fillText('BUILD.', 300, 520);
  g.fillText('SHIP.', 300, 590);
  g.fillText('REPEAT.', 300, 660);
  g.fillStyle = '#777';
  g.font = `22px ${mono()}`;
  g.fillText('NAMAN DADHICH · 2026', 300, 760);
  return finish(c);
}

export function nightSkyTexture() {
  const [c, g] = canvas(512, 512);
  const grd = g.createLinearGradient(0, 0, 0, 512);
  grd.addColorStop(0, '#05070f');
  grd.addColorStop(0.7, '#141c38');
  grd.addColorStop(1, '#2a2440');
  g.fillStyle = grd;
  g.fillRect(0, 0, 512, 512);
  const r = rand(11);
  for (let i = 0; i < 160; i++) {
    g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.7})`;
    g.fillRect(r() * 512, r() * 330, r() > 0.9 ? 2 : 1, r() > 0.9 ? 2 : 1);
  }
  // moon
  g.fillStyle = '#f4f1de';
  g.beginPath();
  g.arc(380, 110, 34, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#05070f';
  g.beginPath();
  g.arc(395, 100, 30, 0, Math.PI * 2);
  g.fill();
  // skyline with lit windows
  let x = 0;
  while (x < 512) {
    const w = 30 + r() * 50;
    const h = 60 + r() * 170;
    g.fillStyle = '#07090f';
    g.fillRect(x, 512 - h, w, h);
    for (let wy = 512 - h + 8; wy < 505; wy += 12)
      for (let wx = x + 5; wx < x + w - 6; wx += 10) if (r() > 0.72) {
        g.fillStyle = r() > 0.5 ? '#f5c86a' : '#9fc4ff';
        g.globalAlpha = 0.5 + r() * 0.5;
        g.fillRect(wx, wy, 4, 5);
        g.globalAlpha = 1;
      }
    x += w + 2;
  }
  return finish(c);
}

export function photoFrameTexture(img: HTMLImageElement | null) {
  const [c, g] = canvas(300, 380);
  g.fillStyle = '#f2efe6';
  g.fillRect(0, 0, 300, 380);
  if (img) {
    const s = Math.max(260 / img.width, 340 / img.height);
    const w = img.width * s;
    const h = img.height * s;
    g.save();
    g.beginPath();
    g.rect(20, 20, 260, 340);
    g.clip();
    g.drawImage(img, 150 - w / 2, 20, w, h);
    g.restore();
  }
  return finish(c);
}

export function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}
