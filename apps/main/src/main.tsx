import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerMicroApps, start } from 'qiankun';
import { App } from './App';

const entry = import.meta.env.VITE_MICRO_ENTRY ?? 'http://localhost:7200';

registerMicroApps([
  {
    name: 'micro-app',
    entry,
    container: '#subapp-container',
    activeRule: (location) => location.pathname.startsWith('/micro'),
  },
]);

start({
  sandbox: {
    strictStyleIsolation: false,
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
