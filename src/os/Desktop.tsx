import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { apps, appById } from './apps';
import { OsContext, type OsApi } from './context';
import { Window, type WinState } from './Window';
import { LogoMark, PowerIcon, UserIcon } from './icons';
import { profile, socials } from './data';
import { playSound, setMuted } from './sound';
import { embedded, onSceneMessage, send } from './bridge';
import { Boot } from './Boot';

let seq = 0;

function fitWindow(w: number, h: number, offset: number) {
  const vw = window.innerWidth;
  const vh = window.innerHeight - 40;
  const ww = Math.min(w, vw - 16);
  const hh = Math.min(h, vh - 16);
  const x = Math.max(8, Math.round((vw - ww) / 2 + offset * 26 - 60));
  const y = Math.max(8, Math.round((vh - hh) / 2 + offset * 22 - 40));
  return { x: Math.min(x, vw - ww), y: Math.min(y, vh - hh), w: ww, h: hh };
}

export function Desktop() {
  const [phase, setPhase] = useState<'boot' | 'on' | 'off'>(new URLSearchParams(location.search).has('skipboot') ? 'on' : 'boot');
  const [wins, setWins] = useState<WinState[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [startOpen, setStartOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [muted, setMute] = useState(false);
  const [crt, setCrt] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const zTop = useRef(10);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);

  useEffect(
    () =>
      onSceneMessage((m) => {
        if (m.type === 'scene:mute') {
          setMute(m.muted);
          setMuted(m.muted);
        }
      }),
    [],
  );

  const focus = useCallback((id: string) => {
    zTop.current += 1;
    const z = zTop.current;
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, z, minimized: false } : w)));
    setActiveId(id);
  }, []);

  const open = useCallback<OsApi['open']>(
    (appId, props) => {
      const app = appById(appId);
      if (!app) return;
      setStartOpen(false);
      playSound('open');
      setWins((ws) => {
        const existing = app.single ? ws.find((w) => w.appId === appId) : undefined;
        zTop.current += 1;
        if (existing) {
          setActiveId(existing.id);
          return ws.map((w) => (w.id === existing.id ? { ...w, z: zTop.current, minimized: false, props: props ?? w.props } : w));
        }
        const id = `${appId}-${++seq}`;
        const geo = fitWindow(app.size[0], app.size[1], ws.filter((w) => !w.closing).length % 6);
        setActiveId(id);
        return [...ws, { id, appId, title: app.title, ...geo, z: zTop.current, minimized: false, maximized: window.innerWidth < 700, props }];
      });
    },
    [],
  );

  const close = useCallback((id: string) => {
    playSound('click');
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, closing: true } : w)));
    setTimeout(() => setWins((ws) => ws.filter((w) => w.id !== id)), 130);
  }, []);

  const api = useMemo<OsApi>(
    () => ({
      open,
      close,
      setTitle: (id, title) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, title } : w))),
      shutdown: () => {
        setStartOpen(false);
        setWins([]);
        setPhase('off');
        send({ type: 'os:shutdown' });
      },
      sound: playSound,
    }),
    [open, close],
  );

  const booted = useRef(false);
  useEffect(() => {
    if (phase !== 'on' || booted.current) return;
    booted.current = true;
    send({ type: 'os:ready' });
    open('explorer');
    if (window.innerWidth >= 900) setTimeout(() => open('welcome'), 450);
  }, [phase, open]);

  const patch = (id: string, p: Partial<WinState>) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, ...p } : w)));

  const topVisible = wins.filter((w) => !w.minimized && !w.closing).sort((a, b) => b.z - a.z)[0];
  const effectiveActive = topVisible && topVisible.id === activeId ? activeId : topVisible?.id ?? null;

  if (phase === 'boot') return <Boot onDone={() => setPhase('on')} />;
  if (phase === 'off')
    return (
      <div className="shutdown">
        <div>
          It is now safe to turn off
          <br />
          your computer.
          <br />
          <button
            className="btn"
            onClick={() => {
              booted.current = false;
              setPhase('boot');
            }}
          >
            Restart
          </button>
        </div>
      </div>
    );

  return (
    <OsContext.Provider value={api}>
      <div
        className={`desktop ${crt && embedded ? 'crt' : 'no-crt'}`}
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) {
            setSelected(null);
            setStartOpen(false);
          }
        }}
      >
        <div className="wallpaper-mark">
          <img src={profile.logo} alt="" />
          <div className="big">NAMAN.OS</div>
          <div className="small">FULL STACK · v4.0</div>
        </div>

        <div className="icons" onPointerDown={(e) => e.target === e.currentTarget && setSelected(null)}>
          {apps
            .filter((a) => a.desktop)
            .map((a) => (
              <button
                key={a.id}
                className={`icon ${selected === a.id ? 'selected' : ''}`}
                onClick={(e) => {
                  setSelected(a.id);
                  // Single click opens on touch devices; double click elsewhere.
                  if (e.detail === 2 || window.matchMedia('(pointer: coarse)').matches) open(a.id);
                }}
                onKeyDown={(e) => e.key === 'Enter' && open(a.id)}
              >
                <a.Icon />
                <span>{a.label}</span>
              </button>
            ))}
        </div>

        {wins.map((w) => {
          const app = appById(w.appId)!;
          return (
            <Window
              key={w.id}
              win={w}
              Icon={app.Icon}
              active={effectiveActive === w.id}
              onFocus={() => effectiveActive !== w.id && focus(w.id)}
              onClose={() => close(w.id)}
              onMinimize={() => {
                patch(w.id, { minimized: true });
                setActiveId(null);
              }}
              onToggleMax={() => patch(w.id, { maximized: !w.maximized })}
              onMove={(x, y) => patch(w.id, { x, y })}
              onResize={(ww, hh) => patch(w.id, { w: ww, h: hh })}
            >
              <app.Component winId={w.id} props={w.props} />
            </Window>
          );
        })}

        {startOpen && (
          <div className="start-menu raised" role="menu">
            <div className="start-side">
              <b>Naman</b>OS
            </div>
            <div className="start-items">
              {apps.map((a) => (
                <button key={a.id} className="start-item" role="menuitem" onClick={() => open(a.id)}>
                  <a.Icon size={24} />
                  <span>{a.label}</span>
                </button>
              ))}
              <div className="start-sep" />
              {socials.slice(0, 2).map((s) => (
                <a key={s.id} className="start-item" style={{ color: 'inherit', textDecoration: 'none' }} href={s.url} target="_blank" rel="noreferrer">
                  <UserIcon size={24} />
                  <span>
                    {s.label}
                    <small>@{profile.handle}</small>
                  </span>
                </a>
              ))}
              <div className="start-sep" />
              <button className="start-item" onClick={() => setCrt((c) => !c)}>
                <span style={{ width: 24, textAlign: 'center' }}>▦</span>
                <span>Scanlines: {crt ? 'On' : 'Off'}</span>
              </button>
              <button className="start-item" onClick={api.shutdown}>
                <PowerIcon size={24} />
                <span>Shut Down...</span>
              </button>
            </div>
          </div>
        )}

        <div className="taskbar">
          <button className={`btn start-btn ${startOpen ? 'pressed' : ''}`} onClick={() => setStartOpen((s) => !s)} aria-expanded={startOpen}>
            <LogoMark /> Start
          </button>
          <div className="tasks">
            {wins
              .filter((w) => !w.closing)
              .map((w) => {
                const app = appById(w.appId)!;
                const isActive = effectiveActive === w.id;
                return (
                  <button
                    key={w.id}
                    className={`btn task ${isActive ? 'pressed' : ''}`}
                    onClick={() => {
                      if (isActive) {
                        patch(w.id, { minimized: true });
                        setActiveId(null);
                      } else focus(w.id);
                    }}
                    title={w.title}
                  >
                    <app.Icon size={16} />
                    <span>{w.title}</span>
                  </button>
                );
              })}
          </div>
          <div className="tray">
            <button
              aria-label={muted ? 'Unmute' : 'Mute'}
              title={muted ? 'Sound off' : 'Sound on'}
              onClick={() => {
                setMute(!muted);
                setMuted(!muted);
              }}
            >
              {muted ? '🔇' : '🔊'}
            </button>
            <span>{now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span>
          </div>
        </div>
      </div>
    </OsContext.Provider>
  );
}
