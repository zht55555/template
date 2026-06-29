import { createApp } from 'vue';
import { registerMicroApps, start } from 'qiankun';
import App from './App.vue';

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

createApp(App).mount('#app');
