import { createRoot, hydrateRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import App from './App.tsx';
import './index.css';

const rootEl = document.getElementById('root')!;

// Prerendered pages ship real content inside #root: hydrate it instead of
// discarding it. Dev / non-prerendered shells fall back to a fresh render.
if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, <App />);
} else {
  createRoot(rootEl).render(<App />);
}

// Analytics lives outside the prerendered tree so it cannot cause a
// hydration mismatch.
const analyticsEl = document.createElement('div');
document.body.appendChild(analyticsEl);
createRoot(analyticsEl).render(<Analytics />);
