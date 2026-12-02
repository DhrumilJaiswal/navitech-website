// Builds the site for another base path, e.g. the GitHub project site:
//   npm run build:project-site     ->  dist-project-site/ for https://dhrumiljaiswal.github.io/navitech-website/
//   node scripts/build-variant.mjs /some-path/ [outDir]
// Canonical URLs, og:url, JSON-LD and the sitemap still name the production domain, and no CNAME is written,
// so a preview never competes with https://navitechteachnologies.in/ in search results.
import { execSync } from 'node:child_process';

const base = (process.argv[2] || '/navitech-website/').replace(/^\/?/, '/').replace(/\/?$/, '/');
const out = process.argv[3] || 'dist-project-site';
const env = { ...process.env, NAVITECH_BASE: base, NAVITECH_OUT: out };
const run = (cmd) => execSync(cmd, { stdio: 'inherit', env });

run('npx tsc -b');
run('npx vite build');
run('npx vite build --ssr src/entry-server.tsx --outDir dist-ssr');
run('node scripts/prerender.mjs');
run(`node scripts/qa.mjs ${out} ${base}`);
console.log(`\nBuilt ${out}/ for base path ${base}. Test it with: node scripts/serve.mjs ${out} 4174 ${base}`);
