import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import './styles/site.css';
import './styles/additions.css';

// Same hook the original site used: CSS distinguishes "JavaScript running" from "no JavaScript".
document.documentElement.classList.replace('no-js', 'js');

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;
const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const container = document.getElementById('root')!;
// Production pages are pre-rendered, so React attaches to the existing HTML. The dev server starts empty.
if (container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
