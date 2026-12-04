// Messages between the OS (inside the monitor iframe) and the 3D scene around it.

export type OsToScene =
  | { type: 'os:key'; key: string; down: boolean }
  | { type: 'os:mouse'; down: boolean }
  | { type: 'os:pointer'; x: number; y: number }
  | { type: 'os:ready' }
  | { type: 'os:shutdown' };

export type SceneToOs = { type: 'scene:focus'; focused: boolean } | { type: 'scene:mute'; muted: boolean };

export const embedded = window.parent !== window;

export function send(msg: OsToScene) {
  if (embedded) window.parent.postMessage(msg, window.location.origin);
}

export function onSceneMessage(cb: (msg: SceneToOs) => void) {
  const handler = (e: MessageEvent) => {
    if (e.origin !== window.location.origin) return;
    if (e.data && typeof e.data.type === 'string' && e.data.type.startsWith('scene:')) cb(e.data as SceneToOs);
  };
  window.addEventListener('message', handler);
  return () => window.removeEventListener('message', handler);
}

// Forward raw input so the 3D keyboard and mouse can move in sync with the user.
export function installInputBridge(): (() => void) | undefined {
  if (!embedded) return;
  const abort = new AbortController();
  const opts = { signal: abort.signal, capture: true };
  const held = new Set<string>();
  window.addEventListener('keydown', (e) => {
    if (held.has(e.code)) return;
    held.add(e.code);
    send({ type: 'os:key', key: e.code, down: true });
  }, opts);
  window.addEventListener('keyup', (e) => {
    held.delete(e.code);
    send({ type: 'os:key', key: e.code, down: false });
  }, opts);
  window.addEventListener('pointerdown', () => send({ type: 'os:mouse', down: true }), opts);
  window.addEventListener('pointerup', () => send({ type: 'os:mouse', down: false }), opts);
  // Pointer position (0..1) so the 3D mouse can glide across the mouse pad.
  let queued: { x: number; y: number } | null = null;
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!queued) requestAnimationFrame(() => {
        if (queued) send({ type: 'os:pointer', ...queued });
        queued = null;
      });
      queued = { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight };
    },
    opts,
  );
  return () => abort.abort();
}
