'use client';

import dynamic from 'next/dynamic';

// The OS reads window size, URL and the parent frame on load, so it renders on the client only.
export const OsLoader = dynamic(() => import('./OsApp').then((m) => m.OsApp), {
  ssr: false,
  loading: () => <div style={{ position: 'fixed', inset: 0, background: '#000' }} />,
});
