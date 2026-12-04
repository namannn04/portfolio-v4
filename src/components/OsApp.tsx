'use client';

import { useEffect } from 'react';
import { Desktop } from '@/os/Desktop';
import { installInputBridge } from '@/os/bridge';
import '@/os/os.css';

export function OsApp() {
  useEffect(() => installInputBridge(), []);
  return (
    <div id="root">
      <Desktop />
    </div>
  );
}
