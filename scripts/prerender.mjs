// Injects the prerendered markup (built by `vite build --ssr src/prerender.ts`) into dist/index.html.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { parts } = await import(pathToFileURL(join(root, '.ssr', 'prerender.js')).href);
const file = join(root, 'dist', 'index.html');
let html = readFileSync(file, 'utf8');
const slots = [
  ['<header class="nav" id="nav"></header>', `<header class="nav" id="nav">${parts.nav}</header>`],
  ['<main id="app"></main>', `<main id="app">${parts.app}</main>`],
  ['<footer class="footer" id="footer"></footer>', `<footer class="footer" id="footer">${parts.footer}</footer>`],
  ['<div id="palette"></div>', `<div id="palette">${parts.palette}</div>`],
];
for (const [empty, full] of slots) {
  if (!html.includes(empty)) throw new Error(`slot not found: ${empty}`);
  html = html.replace(empty, () => full);
}
writeFileSync(file, html);
rmSync(join(root, '.ssr'), { recursive: true, force: true });
console.log(`prerendered ${Math.round(html.length / 1024)} KB`);
