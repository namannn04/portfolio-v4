'use client';

import dynamic from 'next/dynamic';

// Three.js and the CSS3D layer need the browser, so the room renders on the client only.
export const RoomLoader = dynamic(() => import('./Room').then((m) => m.Room), {
  ssr: false,
  loading: () => <div style={{ position: 'fixed', inset: 0, background: '#050507' }} />,
});
