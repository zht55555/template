import { useEffect, useState } from 'react';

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
      <div
        id="subapp-container"
        style={{ minHeight: 240, border: '1px solid #ccc', padding: 16 }}
      />
    </main>
  );
}
