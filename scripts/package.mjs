// Builds the GitHub Pages deployment package from dist/:
//   deploy/github-pages/      upload the CONTENTS of this folder to the root of the Pages branch
//   deploy/navitech-react-github-pages.zip   the same files, zipped
// Runs the QA checks first and refuses to package a build that fails them.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const outDir = path.join(root, 'deploy', 'github-pages');
const zip = path.join(root, 'deploy', 'navitech-react-github-pages.zip');

if (!fs.existsSync(path.join(dist, 'index.html'))) throw new Error('dist/ is empty. Run "npm run build" first.');
execSync(`node "${path.join(root, 'scripts', 'qa.mjs')}" "${dist}" /`, { stdio: 'inherit' });

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
fs.cpSync(dist, outDir, { recursive: true });
fs.rmSync(zip, { force: true });

// Zip with the platform's own tool (PowerShell on Windows, zip elsewhere).
if (process.platform === 'win32') {
  execSync(`powershell -NoProfile -Command "Add-Type -AssemblyName System.IO.Compression.FileSystem; [IO.Compression.ZipFile]::CreateFromDirectory('${outDir}', '${zip}')"`, { stdio: 'inherit' });
} else {
  execSync(`cd "${outDir}" && zip -qr "${zip}" .`, { stdio: 'inherit' });
}

const files = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : files.push(path.join(d, e.name))));
walk(outDir);
const kb = files.reduce((n, f) => n + fs.statSync(f).size, 0) / 1024;
console.log(`\nPackaged ${files.length} files (${kb.toFixed(0)} KB) into ${path.relative(root, outDir)} and ${path.relative(root, zip)}.`);
console.log('Includes CNAME (navitechteachnologies.in) and .nojekyll. See README.md "Deploy" before uploading.');
