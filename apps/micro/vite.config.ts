import { defineConfig } from 'vite';
import qiankun from 'vite-plugin-qiankun';

export default defineConfig({
  plugins: [qiankun('micro-app', { useDevMode: true })],
  server: {
    port: 7200,
    cors: true,
    origin: 'http://localhost:7200',
  },
});
