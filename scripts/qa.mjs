// Static QA of the production build (no browser needed):
//  - every expected page exists, with the right <title>, description, canonical, og:url and JSON-LD
//  - every internal link, image, script and stylesheet points to a file that exists
//  - no old /navitech-website/ prefix, no misspelt domain, no inline scripts other than JSON-LD
//  - business facts (GSTIN, Udyam, WhatsApp, email, address) are present where expected
//  - WhatsApp links use the right number, mailto/tel links are well-formed
//  - sitemap.xml, robots.txt, CNAME, .nojekyll, 404.html
// Usage: node scripts/qa.mjs [dist] [basePath=/]
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(process.argv[2] || 'dist');
const base = (process.argv[3] || '/').replace(/\/?$/, '/');
const origin = 'https://navitechteachnologies.in';
const errors = [];
const fail = (msg) => errors.push(msg);

const expected = [
  '/', '/about/', '/services/', '/services/software-erp/', '/services/web-development/', '/services/mobile-apps/',
  '/services/it-consulting/', '/services/saas-cloud/', '/services/government-it/', '/internships/', '/recruitment/',
  '/contact/', '/privacy-policy/', '/terms/', '/disclaimer/', '/guides/online-vs-offline-internship/',
  '/guides/final-semester-internship/', '/guides/genuine-internship-checklist/',
];
const fileFor = (p) => (p.endsWith('/') ? path.join(dist, p, 'index.html') : path.join(dist, p));

function resolveInternal(url, fromPage) {
  // React Router writes the home link of a sub-path build as "/base" (no slash); GitHub Pages redirects it to "/base/".
  if (base !== '/' && url === base.replace(/\/$/, '')) url = base;
  const u = new URL(url, `http://x${base}${fromPage.replace(/^\//, '')}`);
  if (!u.pathname.startsWith(base)) return { ok: false, why: `outside base path ${base}` };
  const rel = u.pathname.slice(base.length - 1);
  const f = path.join(dist, decodeURIComponent(rel));
  if (fs.existsSync(f) && fs.statSync(f).isFile()) return { ok: true, rel, hash: u.hash };
  if (fs.existsSync(path.join(f, 'index.html'))) return { ok: rel.endsWith('/'), why: 'directory link without trailing slash', rel, hash: u.hash };
  return { ok: false, why: 'missing file' };
}

let links = 0;
const pages = [...expected, '/404.html'];
for (const p of pages) {
  const file = fileFor(p);
  if (!fs.existsSync(file)) {
    fail(`${p}: page missing`);
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  const one = (re) => (html.match(re) || [])[1];

  if (!/<title>[^<]{10,}<\/title>/.test(html)) fail(`${p}: no <title>`);
  if ((html.match(/<title>/g) || []).length !== 1) fail(`${p}: expected exactly one <title>`);
  if (!one(/<meta name="description" content="([^"]{40,})"/)) fail(`${p}: no description`);
  if (!html.includes('<div id="root"><')) fail(`${p}: not pre-rendered (empty #root)`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) fail(`${p}: expected exactly one <h1>`);

  if (p === '/404.html') {
    if (!html.includes('<meta name="robots" content="noindex, follow">')) fail('404: missing noindex');
    if (html.includes('rel="canonical"')) fail('404: must not have a canonical URL');
  } else {
    const canonical = one(/<link rel="canonical" href="([^"]+)"/);
    if (canonical !== origin + p) fail(`${p}: canonical is ${canonical}, expected ${origin + p}`);
    if (one(/<meta property="og:url" content="([^"]+)"/) !== origin + p) fail(`${p}: og:url wrong`);
  }
  for (const tag of ['og:title', 'og:description', 'og:image']) if (!html.includes(`property="${tag}"`)) fail(`${p}: missing ${tag}`);
  for (const tag of ['twitter:card', 'twitter:title', 'twitter:image']) if (!html.includes(`name="${tag}"`)) fail(`${p}: missing ${tag}`);
  if (one(/<meta property="og:image" content="([^"]+)"/) !== `${origin}/assets/images/og-navitech.jpg`) fail(`${p}: og:image wrong`);

  // JSON-LD must parse and carry the business facts.
  const lds = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => m[1]);
  if (!lds.length) fail(`${p}: no JSON-LD`);
  for (const ld of lds) {
    try {
      const o = JSON.parse(ld);
      if (o['@type'] === 'ProfessionalService') {
        if (o.taxID !== '24AZVPJ3498H1ZQ' || o.address?.addressLocality !== 'Gandhinagar' || 'postalCode' in (o.address || {}) || 'streetAddress' in (o.address || {}) || o.email !== 'navitechinfo@navitechteachnologies.in')
          fail(`${p}: JSON-LD business facts wrong`);
      }
    } catch (e) {
      fail(`${p}: JSON-LD does not parse: ${e.message}`);
    }
  }
  // Internship page targets hybrid internships for final-year students, with Course + FAQPage data.
  // JobPosting is never allowed: the programme is unpaid training, not employment.
  const ldTypes = lds.map((ld) => { try { return JSON.parse(ld)['@type']; } catch { return null; } });
  if (ldTypes.includes('JobPosting')) fail(`${p}: JobPosting structured data is not allowed`);
  if (p === '/internships/') {
    if (!ldTypes.includes('Course') || !ldTypes.includes('FAQPage')) fail('/internships/: missing Course or FAQPage JSON-LD');
    if (!/<title>Hybrid Internship for Final-Year Students/.test(html)) fail('/internships/: title does not target hybrid internships');
    if (!html.includes('href="/guides/online-vs-offline-internship/"')) fail('/internships/: missing the link to the online vs offline vs hybrid guide');
    if (!html.includes('href="/guides/final-semester-internship/"')) fail('/internships/: missing the link to the final-semester guide');
    // The programme is hybrid: the page must not claim it is fully online or remote.
    if (/fully online|online only|online-only|anywhere in Gujarat|\bremote\b/i.test(html)) fail('/internships/: still describes the programme as online-only');
    const faq = lds.map((ld) => JSON.parse(ld)).find((o) => o['@type'] === 'FAQPage');
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/'/g, '&#x27;').replace(/"/g, '&quot;');
    for (const q of faq?.mainEntity ?? []) if (!html.includes(esc(q.name))) fail(`/internships/: FAQ "${q.name}" is not shown on the page`);
    // Course eligibility is published only when the "Who can apply" section is switched on (internship.showCourses).
    if (!html.includes('id="who-can-apply"') && /\b(BCA|MCA|B\.Tech|B\.E\.|B\.Sc|M\.Sc|Diploma)\b/.test(html))
      fail('/internships/: names eligible courses while course eligibility is unconfirmed (showCourses is false)');
  }
  // Guides: Article structured data matching the H1, og:type article, links to /internships/, and only confirmed facts.
  if (p.startsWith('/guides/')) {
    const article = lds.map((ld) => JSON.parse(ld)).find((o) => o['@type'] === 'Article');
    const h1 = (one(/<h1[^>]*>([\s\S]*?)<\/h1>/) || '').replace(/<[^>]+>/g, '').trim();
    if (!article) fail(`${p}: missing Article JSON-LD`);
    else {
      if (article.headline !== h1.replace(/&#x27;/g, "'")) fail(`${p}: Article headline "${article.headline}" does not match the H1 "${h1}"`);
      if (article.mainEntityOfPage !== origin + p) fail(`${p}: Article mainEntityOfPage wrong`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(article.datePublished || '') || !article.dateModified) fail(`${p}: Article dates missing`);
      if (article.author?.name !== 'NAVITECH TECHNOLOGIES') fail(`${p}: Article author wrong`);
    }
    if (!html.includes('<meta property="og:type" content="article">')) fail(`${p}: og:type is not article`);
    if (!html.toLowerCase().includes(`<time datetime="${article?.datePublished}"`)) fail(`${p}: visible publish date missing`);
    const toInternships = [...html.matchAll(/<main[\s\S]*?<\/main>/g)].join('').match(/href="\/internships\/(#[^"]*)?"/g) || [];
    if (toInternships.length < 3) fail(`${p}: only ${toInternships.length} in-content links to /internships/ (expected at least 3)`);
    const title = one(/<title>([^<]+)<\/title>/) || '';
    if (title.length > 65) fail(`${p}: title is ${title.length} characters (max 65)`);
    const desc = one(/<meta name="description" content="([^"]+)"/) || '';
    if (desc.length < 120 || desc.length > 160) fail(`${p}: description is ${desc.length} characters (120-160)`);
    // No unconfirmed or misleading claims: never "free", no guarantees, no stipend claim, no named venue or duration.
    const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
    if (/\bfree\b/i.test(text)) fail(`${p}: uses the word "free"`);
    if (/guarantee/i.test(text.replace(/no placement guarantees/gi, ''))) fail(`${p}: mentions a guarantee`);
    if (/receive a stipend(?! or salary)/i.test(text) || /\bpaid internship\b/i.test(text)) fail(`${p}: suggests a stipend`);
    if (!text.includes('do not receive a stipend or salary')) fail(`${p}: missing the "no stipend" statement`);
    if (!text.includes('communicated in writing before enrolment')) fail(`${p}: missing the written-fee-terms statement`);
    if (/\b\d+\s*(weeks?|months?)\b/i.test(text)) fail(`${p}: states a duration`);
    if (/\b(BCA|MCA|B\.Tech|B\.E\.|B\.Sc|M\.Sc)\b/.test(text)) fail(`${p}: names eligible courses (unconfirmed)`);
    if (p === '/guides/online-vs-offline-internship/' && !html.includes('href="/guides/final-semester-internship/"')) fail(`${p}: missing the link to the final-semester guide`);
    if (p === '/guides/genuine-internship-checklist/') {
      for (const g of ['/guides/online-vs-offline-internship/', '/guides/final-semester-internship/'])
        if (!new RegExp(`href="${g.replace(/\//g, '\\/')}(#[^"]*)?"`).test(html)) fail(`${p}: missing the link to ${g}`);
      if ((html.match(/type="checkbox"/g) || []).length < 10) fail(`${p}: checklist is missing`);
    }
    if (p === '/guides/final-semester-internship/' && !/href="\/guides\/online-vs-offline-internship\/(#[^"]*)?"/.test(html)) fail(`${p}: missing the link to the online vs offline vs hybrid guide`);
  }
  // Pages that must link to the genuine-internship checklist (Guide 3).
  if (['/internships/', '/guides/online-vs-offline-internship/', '/guides/final-semester-internship/'].includes(p) && !html.includes('href="/guides/genuine-internship-checklist/"'))
    fail(`${p}: missing the link to the genuine-internship checklist`);
  // Only JSON-LD may be inline; executable scripts must be external files (CSP script-src 'self').
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>/g)) if (!m[1].includes('application/ld+json')) fail(`${p}: inline script found`);
  if (/\sstyle="/.test(html)) fail(`${p}: inline style attribute (blocked by the CSP)`);

  // Forbidden leftovers.
  if (base === '/' && html.includes('/navitech-website/')) fail(`${p}: contains the old /navitech-website/ prefix`);
  if (html.includes('navitechtechnologies.in')) fail(`${p}: contains the misspelt domain navitechtechnologies.in`);
  if (/Bharuch|392011|Meghdoot|Zadeshwar|C-140/i.test(html)) fail(`${p}: still shows the old Bharuch address`);
  if (/careernest/i.test(html)) fail(`${p}: mentions careernest`);
  if (/4500|4,500/.test(html)) fail(`${p}: shows the unconfirmed fee`);

  // Every footer carries the business facts.
  for (const fact of ['24AZVPJ3498H1ZQ', 'UDYAM-GJ-06-0082017', '+91 96244 82618', 'navitechinfo@navitechteachnologies.in', 'Gandhinagar, Gujarat, India', 'Anita Rajeshkumar Jaiswal', 'navitech-logo-mark.png'])
    if (!html.includes(fact)) fail(`${p}: missing "${fact}"`);

  // Links and resources.
  for (const m of html.matchAll(/\s(href|src|srcset)="([^"]+)"/g)) {
    const [, attr, raw] = m;
    const url = raw.replace(/&amp;/g, '&');
    links++;
    if (/^https:\/\/wa\.me\//.test(url)) {
      if (!url.startsWith('https://wa.me/919624482618?text=')) fail(`${p}: WhatsApp link with wrong number: ${url}`);
      continue;
    }
    if (url.startsWith('mailto:')) {
      if (url !== 'mailto:navitechinfo@navitechteachnologies.in') fail(`${p}: unexpected mailto ${url}`);
      continue;
    }
    if (url.startsWith('tel:')) {
      if (url !== 'tel:+919624482618') fail(`${p}: unexpected tel ${url}`);
      continue;
    }
    if (/^https?:\/\//.test(url)) {
      if (!url.startsWith(origin) && !url.startsWith('https://schema.org')) fail(`${p}: unexpected external URL ${url}`);
      continue;
    }
    if (url.startsWith('#')) {
      if (url.length > 1 && !html.includes(`id="${url.slice(1)}"`)) fail(`${p}: anchor ${url} has no target`);
      continue;
    }
    const target = attr === 'srcset' ? url.split(/\s+/)[0] : url;
    const r = resolveInternal(target.split('#')[0].split('?')[0] || './', p);
    if (!r.ok) fail(`${p}: ${attr}="${url}" -> ${r.why}`);
    else if (target.includes('#')) {
      const id = target.split('#')[1];
      const tf = fileFor(r.rel);
      if (id && !r.rel.endsWith('.svg') && fs.existsSync(tf) && !fs.readFileSync(tf, 'utf8').includes(`id="${id}"`)) fail(`${p}: ${url} -> no #${id} on target page`);
      if (id && r.rel.endsWith('.svg') && !fs.readFileSync(path.join(dist, r.rel), 'utf8').includes(`id="${id}"`)) fail(`${p}: icon #${id} not in sprite`);
    }
  }
}

// Site files.
const sitemap = fs.existsSync(path.join(dist, 'sitemap.xml')) ? fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8') : '';
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length !== expected.length) fail(`sitemap.xml has ${locs.length} URLs, expected ${expected.length}`);
for (const p of expected) if (!locs.includes(origin + p)) fail(`sitemap.xml is missing ${origin + p}`);
const robots = fs.existsSync(path.join(dist, 'robots.txt')) ? fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8') : '';
if (!robots.includes(`Sitemap: ${origin}/sitemap.xml`)) fail('robots.txt has no correct Sitemap line');
if (!fs.existsSync(path.join(dist, '.nojekyll'))) fail('.nojekyll missing');
const cname = path.join(dist, 'CNAME');
if (base === '/') {
  if (!fs.existsSync(cname) || fs.readFileSync(cname, 'utf8').trim() !== 'navitechteachnologies.in') fail('CNAME missing or wrong');
} else if (fs.existsSync(cname)) fail('CNAME must not exist in a project-site build');
// IndexNow key file: exactly one <32 hex>.txt at the site root whose content is its own name.
const keyFiles = fs.readdirSync(dist).filter((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (keyFiles.length !== 1) fail(`expected one IndexNow key file at the site root, found ${keyFiles.length}`);
for (const f of keyFiles) if (fs.readFileSync(path.join(dist, f), 'utf8').trim() !== f.slice(0, -4)) fail(`${f}: content does not match its key`);
if (sitemap.includes('.txt<')) fail('sitemap.xml must not list the IndexNow key file');
for (const f of ['assets/brand/favicon-32.png', 'assets/brand/favicon-48.png', 'assets/brand/apple-touch-icon.png', 'assets/brand/icon-512.png', 'site.webmanifest', 'assets/images/og-navitech.jpg'])
  if (!fs.existsSync(path.join(dist, f))) fail(`${f} missing`);

console.log(`Checked ${pages.length} pages and ${links} links/resources in ${dist} (base ${base}).`);
if (errors.length) {
  console.error(`\n${errors.length} problem(s):`);
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
console.log('OK: no problems found.');
