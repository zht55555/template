import React from 'react';
import ReactDOM from 'react-dom/client';
import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper';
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

renderWithQiankun({
  mount(props) {
    render(props.container ?? null);
  },
  bootstrap() {},
  update() {},
  unmount() {
    root?.unmount();
    root = null;
  },
});

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render();
}
