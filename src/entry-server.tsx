// Build-time renderer used by scripts/prerender.mjs. Never shipped to the browser.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';
import { allPages } from './config/pages';
import { site } from './config/site';
import { headHtml } from './services/seo';

export { allPages, site };

export interface RenderedPage {
  html: string;
  head: string;
  bodyClass: string;
}

/** Renders one page path (without base path) to HTML. */
export function render(path: string): RenderedPage {
  const meta = allPages.find((p) => p.path === path);
  if (!meta) throw new Error(`No page metadata for ${path}`);
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;
  const location = `${basename ?? ''}${path === '/404.html' ? '/404.html' : path}`;
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={location} basename={basename}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return { html, head: headHtml(meta), bodyClass: meta.bodyClass ?? '' };
}
