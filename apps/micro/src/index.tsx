import './public-path';
import { StrictMode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { App } from './App';

let root: Root | null = null;

function render(container?: Element | null) {
  const mountPoint = container
    ? (container.querySelector('#root') as HTMLElement | null)
    : document.getElementById('root');
  if (!mountPoint) {
    return;
  }
  root = createRoot(mountPoint);
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

export async function bootstrap() {}

export async function mount(props: { container?: Element }) {
  render(props.container ?? null);
}

export async function update() {}

export async function unmount() {
  root?.unmount();
  root = null;
}

if (!window.__POWERED_BY_QIANKUN__) {
  render();
}
