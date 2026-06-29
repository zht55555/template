import { createApp, type App as VueApp } from 'vue';
import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper';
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

renderWithQiankun({
  mount(props) {
    render(props.container ?? null);
  },
  bootstrap() {},
  update() {},
  unmount() {
    app?.unmount();
    app = null;
  },
});

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render();
}
