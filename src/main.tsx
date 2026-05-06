import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './styles/tokens.css';
import './styles/base.css';
import './styles/animations.css';
import './styles/cosmic-effects.css';

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('App crashed:', error, info);
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{
          padding: 24, color: 'white', fontFamily: 'monospace',
          background: '#200', minHeight: '100vh', whiteSpace: 'pre-wrap',
          fontSize: 12, lineHeight: 1.5,
        }}>
          <h2 style={{ fontSize: 16, marginBottom: 12 }}>Runtime error</h2>
          <div style={{ color: '#ff8888' }}>{String(this.state.error)}</div>
          <pre style={{ marginTop: 12, color: '#fcc' }}>{this.state.error.stack}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

window.addEventListener('error', (e) => {
  console.error('Global error:', e.error);
  const root = document.getElementById('root');
  if (root && !root.hasChildNodes()) {
    root.innerHTML = `<pre style="color:white;background:#200;padding:24px;font-family:monospace;font-size:12px;white-space:pre-wrap;min-height:100vh">Module load error:\n\n${e.error?.stack || e.message}</pre>`;
  }
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
