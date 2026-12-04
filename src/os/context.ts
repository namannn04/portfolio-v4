import { createContext, useContext } from 'react';

export type OsApi = {
  open: (appId: string, props?: Record<string, unknown>) => void;
  close: (winId: string) => void;
  setTitle: (winId: string, title: string) => void;
  shutdown: () => void;
  sound: (name: 'click' | 'error' | 'ding' | 'open') => void;
};

export const OsContext = createContext<OsApi | null>(null);

export function useOs() {
  const ctx = useContext(OsContext);
  if (!ctx) throw new Error('useOs must be used inside the desktop');
  return ctx;
}

export type AppProps = { winId: string; props?: Record<string, unknown> };
