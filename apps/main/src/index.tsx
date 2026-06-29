import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerMicroApps, start } from 'qiankun';
import { App } from './App';

const entry = 'http://localhost:7200';

registerMicroApps([
  {
    name: 'micro-app',
    entry,
    container: '#subapp-container',
    activeRule: (location) => location.pathname.startsWith('/micro'),
  },
]);

start();

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
