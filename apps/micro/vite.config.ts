import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import qiankun from 'vite-plugin-qiankun';

export default defineConfig({
  plugins: [react(), qiankun('micro-app', { useDevMode: true })],
  server: {
    port: 7200,
    cors: true,
    origin: 'http://localhost:7200',
  },
});
