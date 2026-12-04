import { useEffect, useState } from 'react';
import { playSound } from './sound';

const LINES: [string, number][] = [
  ['<hl>ND-BIOS</hl> (C) 2003-2026 Dadhich Systems Inc.', 120],
  ['CPU : Caffeine-Powered Full Stack Core @ 4.04 GHz', 90],
  ['Memory Test : 65536K <ok>OK</ok>', 360],
  ['', 40],
  ['Detecting drives...', 220],
  ['  Primary   : NEXT.JS / TYPESCRIPT  <ok>OK</ok>', 110],
  ['  Secondary : NODE / EXPRESS / MONGO <ok>OK</ok>', 110],
  ['  Tertiary  : PYTHON / AI AGENTS     <ok>OK</ok>', 110],
  ['  Peripheral: CHESS ENGINE (1 player) <ok>OK</ok>', 160],
  ['', 40],
  ['Loading user profile: namannn04 ......... <ok>DONE</ok>', 380],
  ['Mounting /projects ...................... <ok>DONE</ok>', 160],
  ['Mounting /experience .................... <ok>DONE</ok>', 160],
  ['', 40],
  ['Starting <hl>NamanOS</hl> v4.0 ...', 400],
];

function render(s: string) {
  const parts = s.split(/(<hl>.*?<\/hl>|<ok>.*?<\/ok>)/);
  return parts.map((p, i) => {
    if (p.startsWith('<hl>')) return <span key={i} className="hl">{p.slice(4, -5)}</span>;
    if (p.startsWith('<ok>')) return <span key={i} className="ok">{p.slice(4, -5)}</span>;
    return <span key={i}>{p}</span>;
  });
}

export function Boot({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const [splash, setSplash] = useState(false);

  useEffect(() => {
    if (splash) {
      playSound('startup');
      const t = setTimeout(onDone, 1500);
      return () => clearTimeout(t);
    }
    if (n >= LINES.length) {
      setSplash(true);
      return;
    }
    const t = setTimeout(() => setN(n + 1), LINES[n][1]);
    return () => clearTimeout(t);
  }, [n, splash, onDone]);

  useEffect(() => {
    const skip = () => onDone();
    window.addEventListener('keydown', skip);
    return () => window.removeEventListener('keydown', skip);
  }, [onDone]);

  if (splash)
    return (
      <div className="boot-splash" onClick={onDone}>
        <div className="logo">
          NAMAN<b>OS</b>
        </div>
        <div className="bar">
          <i />
          <i />
          <i />
        </div>
      </div>
    );

  return (
    <div className="boot" onClick={onDone}>
      {LINES.slice(0, n).map(([l], i) => (
        <div key={i}>{l ? render(l) : ' '}</div>
      ))}
      <span style={{ animation: 'flicker 1s steps(2) infinite' }}>_</span>
      <div style={{ position: 'absolute', bottom: 24, left: 34, color: '#777' }}>Press any key to skip</div>
    </div>
  );
}
