import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const APPS_DIR = path.join(ROOT, 'apps');
const VALID = ['react-vite', 'react-webpack', 'vue-vite', 'vue-webpack'];

function parseArg(name, fallback) {
  const direct = process.argv.find((arg) => arg.startsWith(`--${name}=`));
  if (direct) {
    return direct.split('=')[1];
  }
  const idx = process.argv.indexOf(`--${name}`);
  if (idx >= 0 && process.argv[idx + 1]) {
    return process.argv[idx + 1];
  }
  return fallback;
}

function ensureValid(kind, role) {
  if (!VALID.includes(kind)) {
    throw new Error(`${role} must be one of: ${VALID.join(', ')}`);
  }
}

function writeFile(relPath, content) {
  const abs = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, 'utf8');
}

function writeJson(relPath, value) {
  writeFile(relPath, `${JSON.stringify(value, null, 2)}\n`);
}

function cleanAppsDir() {
  fs.rmSync(APPS_DIR, { recursive: true, force: true });
  fs.mkdirSync(APPS_DIR, { recursive: true });
}

function mainReactVite() {
  return {
    pkg: {
      name: 'main-app',
      version: '1.0.0',
      private: true,
      type: 'module',
      scripts: {
        dev: 'vite --port 7100',
        build: 'tsc -b && vite build',
        preview: 'vite preview --port 7100',
        typecheck: 'tsc --noEmit',
      },
      dependencies: {
        qiankun: '^2.10.16',
        react: '^18.3.1',
        'react-dom': '^18.3.1',
      },
      devDependencies: {
        '@types/react': '^18.3.12',
        '@types/react-dom': '^18.3.1',
        '@vitejs/plugin-react': '^4.3.4',
        typescript: '^5.8.3',
        vite: '^5.4.10',
      },
    },
    files: {
      'apps/main/index.html': `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Main React Vite</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`,
      'apps/main/vite.config.ts': `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 7100,
  },
});
`,
      'apps/main/tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "jsx": "react-jsx",
    "skipLibCheck": true,
    "types": ["vite/client"]
  },
  "include": ["src"]
}
`,
      'apps/main/src/App.tsx': `import { useEffect, useState } from 'react';

function goto(path: string) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function App() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return (
    <main style={{ fontFamily: 'Segoe UI, sans-serif', padding: 24 }}>
      <h1>Main App: React + Vite</h1>
      <p>Current path: {pathname}</p>
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <button onClick={() => goto('/')}>Home</button>
        <button onClick={() => goto('/micro')}>Open Micro App</button>
      </div>
      <div id="subapp-container" style={{ minHeight: 240, border: '1px solid #ccc', padding: 16 }} />
    </main>
  );
}
`,
      'apps/main/src/main.tsx': `import React from 'react';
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
`,
    },
  };
}

function mainVueVite() {
  return {
    pkg: {
      name: 'main-app',
      version: '1.0.0',
      private: true,
      type: 'module',
      scripts: {
        dev: 'vite --port 7100',
        build: 'tsc -b && vite build',
        preview: 'vite preview --port 7100',
        typecheck: 'tsc --noEmit',
      },
      dependencies: {
        qiankun: '^2.10.16',
        vue: '^3.5.13',
      },
      devDependencies: {
        '@vitejs/plugin-vue': '^5.1.4',
        typescript: '^5.8.3',
        vite: '^5.4.10',
      },
    },
    files: {
      'apps/main/index.html': `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Main Vue Vite</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
`,
      'apps/main/vite.config.ts': `import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 7100,
  },
});
`,
      'apps/main/tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "skipLibCheck": true,
    "types": ["vite/client"]
  },
  "include": ["src", "src/**/*.vue"]
}
`,
      'apps/main/src/App.vue': `<template>
  <main style="font-family: 'Segoe UI', sans-serif; padding: 24px;">
    <h1>Main App: Vue + Vite</h1>
    <p>Current path: {{ pathname }}</p>
    <div style="display: flex; gap: 12px; margin-bottom: 20px;">
      <button @click="goto('/')">Home</button>
      <button @click="goto('/micro')">Open Micro App</button>
    </div>
    <div id="subapp-container" style="min-height: 240px; border: 1px solid #ccc; padding: 16px;"></div>
  </main>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const pathname = ref(window.location.pathname);

function syncPath() {
  pathname.value = window.location.pathname;
}

function goto(path: string) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

onMounted(() => window.addEventListener('popstate', syncPath));
onUnmounted(() => window.removeEventListener('popstate', syncPath));
</script>
`,
      'apps/main/src/main.ts': `import { createApp } from 'vue';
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
`,
    },
  };
}

function mainReactWebpack() {
  return {
    pkg: {
      name: 'main-app',
      version: '1.0.0',
      private: true,
      scripts: {
        dev: 'webpack serve --mode development --port 7100',
        build: 'webpack --mode production',
        typecheck: 'tsc --noEmit',
      },
      dependencies: {
        qiankun: '^2.10.16',
        react: '^18.3.1',
        'react-dom': '^18.3.1',
      },
      devDependencies: {
        '@types/react': '^18.3.12',
        '@types/react-dom': '^18.3.1',
        'html-webpack-plugin': '^5.6.3',
        'style-loader': '^4.0.0',
        'css-loader': '^7.1.2',
        'ts-loader': '^9.5.2',
        typescript: '^5.8.3',
        webpack: '^5.98.0',
        'webpack-cli': '^5.1.4',
        'webpack-dev-server': '^5.2.0',
      },
    },
    files: {
      'apps/main/tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "Node",
    "strict": true,
    "jsx": "react-jsx",
    "skipLibCheck": true
  },
  "include": ["src"]
}
`,
      'apps/main/webpack.config.js': `const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/index.tsx',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'main.js',
    publicPath: 'auto',
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js'],
  },
  module: {
    rules: [
      { test: /\\.tsx?$/, loader: 'ts-loader', exclude: /node_modules/ },
      { test: /\\.css$/, use: ['style-loader', 'css-loader'] },
    ],
  },
  devServer: {
    historyApiFallback: true,
    hot: true,
  },
  plugins: [
    new HtmlWebpackPlugin({
      templateContent: '<!doctype html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Main React Webpack</title></head><body><div id="root"></div></body></html>',
    }),
  ],
};
`,
      'apps/main/src/App.tsx': `import { useEffect, useState } from 'react';

function goto(path: string) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function App() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return (
    <main style={{ fontFamily: 'Segoe UI, sans-serif', padding: 24 }}>
      <h1>Main App: React + Webpack</h1>
      <p>Current path: {pathname}</p>
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <button onClick={() => goto('/')}>Home</button>
        <button onClick={() => goto('/micro')}>Open Micro App</button>
      </div>
      <div id="subapp-container" style={{ minHeight: 240, border: '1px solid #ccc', padding: 16 }} />
    </main>
  );
}
`,
      'apps/main/src/index.tsx': `import React from 'react';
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
`,
    },
  };
}

function mainVueWebpack() {
  return {
    pkg: {
      name: 'main-app',
      version: '1.0.0',
      private: true,
      scripts: {
        dev: 'webpack serve --mode development --port 7100',
        build: 'webpack --mode production',
        typecheck: 'tsc --noEmit',
      },
      dependencies: {
        qiankun: '^2.10.16',
        vue: '^3.5.13',
      },
      devDependencies: {
        '@vue/compiler-sfc': '^3.5.13',
        'css-loader': '^7.1.2',
        'html-webpack-plugin': '^5.6.3',
        'style-loader': '^4.0.0',
        'ts-loader': '^9.5.2',
        typescript: '^5.8.3',
        'vue-loader': '^17.4.2',
        webpack: '^5.98.0',
        'webpack-cli': '^5.1.4',
        'webpack-dev-server': '^5.2.0',
      },
    },
    files: {
      'apps/main/tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "Node",
    "strict": true,
    "skipLibCheck": true
  },
  "include": ["src", "src/**/*.vue"]
}
`,
      'apps/main/webpack.config.js': `const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { VueLoaderPlugin } = require('vue-loader');

module.exports = {
  entry: './src/main.ts',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'main.js',
    publicPath: 'auto',
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.js', '.vue'],
  },
  module: {
    rules: [
      { test: /\\.vue$/, loader: 'vue-loader' },
      { test: /\\.tsx?$/, loader: 'ts-loader', exclude: /node_modules/, options: { appendTsSuffixTo: [/\\.vue$/] } },
      { test: /\\.css$/, use: ['style-loader', 'css-loader'] },
    ],
  },
  devServer: {
    historyApiFallback: true,
    hot: true,
  },
  plugins: [
    new VueLoaderPlugin(),
    new HtmlWebpackPlugin({
      templateContent: '<!doctype html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Main Vue Webpack</title></head><body><div id="app"></div></body></html>',
    }),
  ],
};
`,
      'apps/main/src/App.vue': `<template>
  <main style="font-family: 'Segoe UI', sans-serif; padding: 24px;">
    <h1>Main App: Vue + Webpack</h1>
    <p>Current path: {{ pathname }}</p>
    <div style="display: flex; gap: 12px; margin-bottom: 20px;">
      <button @click="goto('/')">Home</button>
      <button @click="goto('/micro')">Open Micro App</button>
    </div>
    <div id="subapp-container" style="min-height: 240px; border: 1px solid #ccc; padding: 16px;"></div>
  </main>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const pathname = ref(window.location.pathname);

function syncPath() {
  pathname.value = window.location.pathname;
}

function goto(path: string) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

onMounted(() => window.addEventListener('popstate', syncPath));
onUnmounted(() => window.removeEventListener('popstate', syncPath));
</script>
`,
      'apps/main/src/main.ts': `import { createApp } from 'vue';
import { registerMicroApps, start } from 'qiankun';
import App from './App.vue';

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

createApp(App).mount('#app');
`,
    },
  };
}

function microReactVite() {
  return {
    pkg: {
      name: 'micro-app',
      version: '1.0.0',
      private: true,
      type: 'module',
      scripts: {
        dev: 'vite --port 7200',
        build: 'tsc -b && vite build',
        preview: 'vite preview --port 7200',
        typecheck: 'tsc --noEmit',
      },
      dependencies: {
        react: '^18.3.1',
        'react-dom': '^18.3.1',
        'vite-plugin-qiankun': '^1.0.15',
      },
      devDependencies: {
        '@types/react': '^18.3.12',
        '@types/react-dom': '^18.3.1',
        '@vitejs/plugin-react': '^4.3.4',
        typescript: '^5.8.3',
        vite: '^5.4.10',
      },
    },
    files: {
      'apps/micro/index.html': `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Micro React Vite</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`,
      'apps/micro/vite.config.ts': `import { defineConfig } from 'vite';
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
`,
      'apps/micro/tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "jsx": "react-jsx",
    "skipLibCheck": true,
    "types": ["vite/client"]
  },
  "include": ["src"]
}
`,
      'apps/micro/src/App.tsx': `export function App() {
  return (
    <section style={{ border: '1px dashed #6b7280', padding: 16 }}>
      <h2>Micro App: React + Vite</h2>
      <p>Mounted by qiankun.</p>
    </section>
  );
}
`,
      'apps/micro/src/main.tsx': `import React from 'react';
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
  unmount() {
    root?.unmount();
    root = null;
  },
});

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render();
}
`,
    },
  };
}

function microVueVite() {
  return {
    pkg: {
      name: 'micro-app',
      version: '1.0.0',
      private: true,
      type: 'module',
      scripts: {
        dev: 'vite --port 7200',
        build: 'tsc -b && vite build',
        preview: 'vite preview --port 7200',
        typecheck: 'tsc --noEmit',
      },
      dependencies: {
        'vite-plugin-qiankun': '^1.0.15',
        vue: '^3.5.13',
      },
      devDependencies: {
        '@vitejs/plugin-vue': '^5.1.4',
        typescript: '^5.8.3',
        vite: '^5.4.10',
      },
    },
    files: {
      'apps/micro/index.html': `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Micro Vue Vite</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
`,
      'apps/micro/vite.config.ts': `import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import qiankun from 'vite-plugin-qiankun';

export default defineConfig({
  plugins: [vue(), qiankun('micro-app', { useDevMode: true })],
  server: {
    port: 7200,
    cors: true,
    origin: 'http://localhost:7200',
  },
});
`,
      'apps/micro/tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "skipLibCheck": true,
    "types": ["vite/client"]
  },
  "include": ["src", "src/**/*.vue"]
}
`,
      'apps/micro/src/App.vue': `<template>
  <section style="border: 1px dashed #6b7280; padding: 16px;">
    <h2>Micro App: Vue + Vite</h2>
    <p>Mounted by qiankun.</p>
  </section>
</template>
`,
      'apps/micro/src/main.ts': `import { createApp, type App as VueApp } from 'vue';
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
  unmount() {
    app?.unmount();
    app = null;
  },
});

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render();
}
`,
    },
  };
}

function microReactWebpack() {
  return {
    pkg: {
      name: 'micro-app',
      version: '1.0.0',
      private: true,
      scripts: {
        dev: 'webpack serve --mode development --port 7200',
        build: 'webpack --mode production',
        typecheck: 'tsc --noEmit',
      },
      dependencies: {
        react: '^18.3.1',
        'react-dom': '^18.3.1',
      },
      devDependencies: {
        '@types/react': '^18.3.12',
        '@types/react-dom': '^18.3.1',
        'html-webpack-plugin': '^5.6.3',
        'ts-loader': '^9.5.2',
        typescript: '^5.8.3',
        webpack: '^5.98.0',
        'webpack-cli': '^5.1.4',
        'webpack-dev-server': '^5.2.0',
      },
    },
    files: {
      'apps/micro/tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "Node",
    "strict": true,
    "jsx": "react-jsx",
    "skipLibCheck": true
  },
  "include": ["src"]
}
`,
      'apps/micro/webpack.config.js': `const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/index.tsx',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'micro.js',
    library: 'microApp',
    libraryTarget: 'umd',
    globalObject: 'window',
    publicPath: 'auto',
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js'],
  },
  module: {
    rules: [{ test: /\\.tsx?$/, loader: 'ts-loader', exclude: /node_modules/ }],
  },
  devServer: {
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    hot: true,
  },
  plugins: [
    new HtmlWebpackPlugin({
      templateContent: '<!doctype html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Micro React Webpack</title></head><body><div id="root"></div></body></html>',
    }),
  ],
};
`,
      'apps/micro/src/App.tsx': `export function App() {
  return (
    <section style={{ border: '1px dashed #6b7280', padding: 16 }}>
      <h2>Micro App: React + Webpack</h2>
      <p>Mounted by qiankun.</p>
    </section>
  );
}
`,
      'apps/micro/src/public-path.ts': `declare let __webpack_public_path__: string;

declare global {
  interface Window {
    __POWERED_BY_QIANKUN__?: boolean;
    __INJECTED_PUBLIC_PATH_BY_QIANKUN__?: string;
  }
}

if (window.__POWERED_BY_QIANKUN__) {
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__ || '/';
}

void __webpack_public_path__;
`,
      'apps/micro/src/index.tsx': `import './public-path';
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
`,
    },
  };
}

function microVueWebpack() {
  return {
    pkg: {
      name: 'micro-app',
      version: '1.0.0',
      private: true,
      scripts: {
        dev: 'webpack serve --mode development --port 7200',
        build: 'webpack --mode production',
        typecheck: 'tsc --noEmit',
      },
      dependencies: {
        vue: '^3.5.13',
      },
      devDependencies: {
        '@vue/compiler-sfc': '^3.5.13',
        'html-webpack-plugin': '^5.6.3',
        'ts-loader': '^9.5.2',
        typescript: '^5.8.3',
        'vue-loader': '^17.4.2',
        webpack: '^5.98.0',
        'webpack-cli': '^5.1.4',
        'webpack-dev-server': '^5.2.0',
      },
    },
    files: {
      'apps/micro/tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "Node",
    "strict": true,
    "skipLibCheck": true
  },
  "include": ["src", "src/**/*.vue"]
}
`,
      'apps/micro/webpack.config.js': `const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { VueLoaderPlugin } = require('vue-loader');

module.exports = {
  entry: './src/main.ts',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'micro.js',
    library: 'microApp',
    libraryTarget: 'umd',
    globalObject: 'window',
    publicPath: 'auto',
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.js', '.vue'],
  },
  module: {
    rules: [
      { test: /\\.vue$/, loader: 'vue-loader' },
      { test: /\\.tsx?$/, loader: 'ts-loader', exclude: /node_modules/, options: { appendTsSuffixTo: [/\\.vue$/] } },
    ],
  },
  devServer: {
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    hot: true,
  },
  plugins: [
    new VueLoaderPlugin(),
    new HtmlWebpackPlugin({
      templateContent: '<!doctype html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Micro Vue Webpack</title></head><body><div id="app"></div></body></html>',
    }),
  ],
};
`,
      'apps/micro/src/public-path.ts': `declare let __webpack_public_path__: string;

declare global {
  interface Window {
    __POWERED_BY_QIANKUN__?: boolean;
    __INJECTED_PUBLIC_PATH_BY_QIANKUN__?: string;
  }
}

if (window.__POWERED_BY_QIANKUN__) {
  __webpack_public_path__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__ || '/';
}

void __webpack_public_path__;
`,
      'apps/micro/src/App.vue': `<template>
  <section style="border: 1px dashed #6b7280; padding: 16px;">
    <h2>Micro App: Vue + Webpack</h2>
    <p>Mounted by qiankun.</p>
  </section>
</template>
`,
      'apps/micro/src/main.ts': `import './public-path';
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
`,
    },
  };
}

function getMain(kind) {
  if (kind === 'react-vite') return mainReactVite();
  if (kind === 'react-webpack') return mainReactWebpack();
  if (kind === 'vue-vite') return mainVueVite();
  return mainVueWebpack();
}

function getMicro(kind) {
  if (kind === 'react-vite') return microReactVite();
  if (kind === 'react-webpack') return microReactWebpack();
  if (kind === 'vue-vite') return microVueVite();
  return microVueWebpack();
}

function scaffold(mainKind, microKind) {
  cleanAppsDir();

  const main = getMain(mainKind);
  const micro = getMicro(microKind);

  writeJson('apps/main/package.json', main.pkg);
  writeJson('apps/micro/package.json', micro.pkg);

  for (const [filePath, content] of Object.entries(main.files)) {
    writeFile(filePath, content);
  }

  for (const [filePath, content] of Object.entries(micro.files)) {
    writeFile(filePath, content);
  }

  writeJson('.combo.json', {
    main: mainKind,
    micro: microKind,
    generatedAt: new Date().toISOString(),
  });

  console.log(`Scaffolded combo: main=${mainKind}, micro=${microKind}`);
}

const mainKind = parseArg('main', 'react-vite');
const microKind = parseArg('child', parseArg('micro', 'react-vite'));

ensureValid(mainKind, 'main');
ensureValid(microKind, 'child');
scaffold(mainKind, microKind);
