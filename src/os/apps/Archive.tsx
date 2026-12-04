import { FolderIcon } from '../icons';

const items = [
  { name: 'portfolio-v3', note: 'Minecraft-themed Next.js site', url: 'https://namandadhich.in' },
  { name: 'portfolio-v2', note: 'React + Three.js', url: 'https://namanportfoliov2.vercel.app/' },
  { name: 'portfolio-v1', note: 'HTML, CSS, JS. Where it all began', url: 'https://github.com/namannn04/Portfolio-temp' },
];

export function Archive() {
  return (
    <>
      <div className="sunken scroll" style={{ flex: 1, padding: 14, display: 'flex', flexDirection: 'column', gap: 4 }}>
        {items.map((it) => (
          <a
            key={it.name}
            href={it.url}
            target="_blank"
            rel="noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 8, color: 'inherit', textDecoration: 'none' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#e8e4da')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '')}
          >
            <FolderIcon />
            <span>
              <b style={{ fontFamily: 'var(--mono)' }}>{it.name}/</b>
              <br />
              <span className="muted" style={{ fontSize: 12 }}>
                {it.note}
              </span>
            </span>
          </a>
        ))}
      </div>
      <div className="statusbar">
        <div>{items.length} object(s). Every portfolio is a snapshot of who I was.</div>
      </div>
    </>
  );
}
