// Tiny static server that behaves like GitHub Pages, for testing the production build locally:
//   /about/  -> about/index.html        /about -> 301 to /about/
//   unknown  -> 404.html with status 404 (no SPA fallback)
// Usage: node scripts/serve.mjs [folder=dist] [port=4173] [basePath=/]
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const dir = path.resolve(process.argv[2] || 'dist');
const port = Number(process.argv[3] || 4173);
const base = (process.argv[4] || '/').replace(/\/?$/, '/');

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
};

function send(res, status, file, extraHeaders = {}) {
  res.writeHead(status, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache', ...extraHeaders });
  fs.createReadStream(file).pipe(res);
}

http
  .createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    let p = decodeURIComponent(url.pathname);
    if (!p.startsWith(base)) {
      if (p === base.replace(/\/$/, '')) return res.writeHead(301, { Location: base }).end();
      return send(res, 404, path.join(dir, '404.html'));
    }
    p = p.slice(base.length - 1);
    const file = path.join(dir, p);
    if (!file.startsWith(dir)) return res.writeHead(400).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      if (!p.endsWith('/')) return res.writeHead(301, { Location: `${url.pathname}/${url.search}` }).end();
      const index = path.join(file, 'index.html');
      if (fs.existsSync(index)) return send(res, 200, index);
    } else if (fs.existsSync(file)) {
      return send(res, 200, file);
    }
    send(res, 404, path.join(dir, '404.html'));
  })
  .listen(port, '127.0.0.1', () => console.log(`Serving ${dir} at http://127.0.0.1:${port}${base}`));
