import './public-path';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';

let root: ReactDOM.Root | null = null;

function render(container?: Element | null) {
  const mountPoint = container
    ? (container.querySelector('#root') as HTMLElement | null)
    : document.getElementById('root');
  if (!mountPoint) {
    return;
  }
  root = ReactDOM.createRoot(mountPoint);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}

export async function bootstrap() {}

export async function mount(props: { container?: Element }) {
  render(props.container ?? null);
}

export async function unmount() {
  root?.unmount();
  root = null;
}

if (!window.__POWERED_BY_QIANKUN__) {
  render();
}
