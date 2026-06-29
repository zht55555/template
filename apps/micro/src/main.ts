import './public-path';
import { createApp, type App as VueApp } from 'vue';
import App from './App.vue';

let app: VueApp<Element> | null = null;

function render(container?: Element | null) {
  const mountPoint = container
    ? (container.querySelector('#app') as HTMLElement | null)
    : document.getElementById('app');
  if (!mountPoint) {
    return;
  }
  app = createApp(App);
  app.mount(mountPoint);
}

export async function bootstrap() {}

export async function mount(props: { container?: Element }) {
  render(props.container ?? null);
}

export async function unmount() {
  app?.unmount();
  app = null;
}

if (!window.__POWERED_BY_QIANKUN__) {
  render();
}
