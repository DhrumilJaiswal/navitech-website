// Pre-renders every page to static HTML after `vite build` (client) and `vite build --ssr` (renderer).
// Output in dist/: <path>/index.html for each page, 404.html, sitemap.xml, robots.txt and, for the
// production domain build, CNAME. Every URL works on direct open and refresh, without a SPA fallback.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, process.env.NAVITECH_OUT || 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');
const base = process.env.NAVITECH_BASE || '/';

const { render, allPages, site } = await import(pathToFileURL(ssrEntry).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
for (const marker of ['<!--app-head-->', '<!--app-html-->', '<!--app-body-class-->']) {
  if (!template.includes(marker)) throw new Error(`dist/index.html is missing ${marker}`);
}

let count = 0;
for (const page of allPages) {
  const { html, head, bodyClass } = render(page.path);
  const out = template
    .replace('<!--app-head-->', head)
    .replace('<!--app-body-class-->', bodyClass)
    .replace('<!--app-html-->', html)
    .replace(' class=""', '');
  const file = page.path.endsWith('/')
    ? path.join(dist, ...page.path.split('/').filter(Boolean), 'index.html')
    : path.join(dist, page.path.replace(/^\//, ''));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
  count++;
  console.log(`  ${path.relative(root, file)}`);
}

// sitemap.xml and robots.txt always name the production domain.
const today = new Date().toISOString().slice(0, 10);
const urls = allPages
  .filter((p) => p.indexable !== false)
  .map((p) => `  <url>\n    <loc>${site.origin}${p.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`);

// GitHub Pages custom domain. Only for the root build: a project-site preview must not carry a CNAME.
const cname = path.join(dist, 'CNAME');
if (base === '/') fs.writeFileSync(cname, `${site.domain}\n`);
else fs.rmSync(cname, { force: true });

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Pre-rendered ${count} pages (base path ${base}); wrote sitemap.xml, robots.txt${base === '/' ? ', CNAME' : ''}.`);
