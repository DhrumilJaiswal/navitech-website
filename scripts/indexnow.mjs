// IndexNow: tell Bing, Yandex, Seznam, Naver and other IndexNow search engines that pages changed.
// (Google does not use IndexNow; it reads sitemap.xml through Search Console.)
//
// The key is the name and content of public/<key>.txt, which Vite copies to the site root, so it is
// served at https://navitechteachnologies.in/<key>.txt. The key is public by design: it only proves
// that whoever submits URLs controls the site. It is not a secret.
//
// Usage (run only after the site, including the key file, is deployed):
//   node scripts/indexnow.mjs                      dry run for / and /internships/
//   node scripts/indexnow.mjs --submit             submit / and /internships/
//   node scripts/indexnow.mjs --submit /about/ …   submit other pages (paths or full URLs)
import fs from 'node:fs';
import path from 'node:path';

const origin = 'https://navitechteachnologies.in';
const host = new URL(origin).host;
const endpoint = 'https://api.indexnow.org/indexnow';
const defaultPaths = ['/', '/internships/'];

const keyFiles = fs.readdirSync(path.resolve('public')).filter((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (keyFiles.length !== 1) {
  console.error(`Expected exactly one IndexNow key file (public/<32 hex>.txt), found ${keyFiles.length}.`);
  process.exit(1);
}
const key = keyFiles[0].slice(0, -4);
const keyLocation = `${origin}/${key}.txt`;

const args = process.argv.slice(2);
const submit = args.includes('--submit');
const inputs = args.filter((a) => a !== '--submit');
const urlList = (inputs.length ? inputs : defaultPaths).map((p) => new URL(p, origin).href);
for (const u of urlList) {
  if (new URL(u).host !== host) {
    console.error(`Refusing ${u}: every URL must be on ${host}.`);
    process.exit(1);
  }
}

// IndexNow engines fetch keyLocation to verify the key, so check that it is live first.
const live = await fetch(keyLocation, { cache: 'no-store' }).catch((e) => ({ ok: false, status: e.message }));
const liveText = live.ok ? (await live.text()).trim() : '';
if (liveText !== key) {
  console.error(`Key file is not live yet: ${keyLocation} -> ${live.status}${live.ok ? ' (wrong content)' : ''}.`);
  console.error('Deploy the site first (GitHub Pages can take a few minutes, plus up to 10 minutes of CDN caching).');
  process.exit(1);
}
console.log(`Key file is live: ${keyLocation}`);

const payload = { host, key, keyLocation, urlList };
if (!submit) {
  console.log('Dry run. Would POST to', endpoint);
  console.log(JSON.stringify(payload, null, 2));
  console.log('Add --submit to send it.');
  process.exit(0);
}

const res = await fetch(endpoint, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
const meaning = {
  200: 'OK: URLs submitted successfully.',
  202: 'Accepted: URLs received; key validation is still pending.',
  400: 'Bad request: invalid format.',
  403: 'Forbidden: key not valid (key file missing or content does not match).',
  422: 'Unprocessable: URLs do not belong to the host, or key does not match the schema.',
  429: 'Too many requests: possible spam; try again later.',
};
console.log(`${res.status} ${meaning[res.status] || res.statusText}`);
for (const u of urlList) console.log('  ' + u);
process.exit(res.status === 200 || res.status === 202 ? 0 : 1);
