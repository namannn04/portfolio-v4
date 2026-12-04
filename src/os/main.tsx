import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Desktop } from './Desktop';
import { installInputBridge } from './bridge';
import './os.css';

installInputBridge();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Desktop />
  </StrictMode>,
);
