import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerMicroApps, start } from 'qiankun';
import { App } from './App';

const entry = process.env.MICRO_ENTRY || 'http://localhost:7200';

registerMicroApps([
  {
    name: 'micro-app',
    entry,
    container: '#subapp-container',
    activeRule: (location) => location.pathname.startsWith('/micro'),
  },
]);

start();

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
