import { useRef, type ReactNode, type PointerEvent as RPE } from 'react';
import type { AppIcon } from './icons';

export type WinState = {
  id: string;
  appId: string;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
  closing?: boolean;
  props?: Record<string, unknown>;
};

type Props = {
  win: WinState;
  active: boolean;
  Icon: AppIcon;
  status?: ReactNode;
  children: ReactNode;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMax: () => void;
  onMove: (x: number, y: number) => void;
  onResize: (w: number, h: number) => void;
};

export function Window({ win, active, Icon, status, children, onFocus, onClose, onMinimize, onToggleMax, onMove, onResize }: Props) {
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const size = useRef<{ sx: number; sy: number; w: number; h: number } | null>(null);

  const startDrag = (e: RPE<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button') || win.maximized) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
  };
  const moveDrag = (e: RPE<HTMLDivElement>) => {
    if (!drag.current) return;
    const maxX = window.innerWidth - 60;
    const maxY = window.innerHeight - 70;
    onMove(Math.min(maxX, Math.max(-win.w + 80, e.clientX - drag.current.dx)), Math.min(maxY, Math.max(0, e.clientY - drag.current.dy)));
  };
  const endDrag = () => (drag.current = null);

  const startResize = (e: RPE<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    size.current = { sx: e.clientX, sy: e.clientY, w: win.w, h: win.h };
  };
  const moveResize = (e: RPE<HTMLDivElement>) => {
    const s = size.current;
    if (!s) return;
    onResize(Math.max(280, s.w + e.clientX - s.sx), Math.max(160, s.h + e.clientY - s.sy));
  };

  const cls = ['window', 'raised', active && 'active', win.maximized && 'maximized', win.minimized && 'minimized', win.closing && 'closing']
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={cls}
      style={{ left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }}
      onPointerDownCapture={onFocus}
      role="dialog"
      aria-label={win.title}
    >
      <div className="titlebar" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onDoubleClick={onToggleMax}>
        <Icon size={16} />
        <span className="t">{win.title}</span>
        <button className="tb-btn raised" aria-label="Minimize" onClick={onMinimize}>
          _
        </button>
        <button className="tb-btn raised" aria-label={win.maximized ? 'Restore' : 'Maximize'} onClick={onToggleMax}>
          {win.maximized ? '❐' : '□'}
        </button>
        <button className="tb-btn raised" aria-label="Close" onClick={onClose} style={{ marginLeft: 2 }}>
          ✕
        </button>
      </div>
      <div className="win-body">{children}</div>
      {status !== undefined && <div className="statusbar">{status}</div>}
      {!win.maximized && (
        <div className="resize-handle" onPointerDown={startResize} onPointerMove={moveResize} onPointerUp={() => (size.current = null)} />
      )}
    </div>
  );
}
