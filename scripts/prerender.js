// Poslednji korak `npm run build`:
// uzima dist/index.html koji je napravio Vite i za svaku stranicu sajta pravi gotov HTML,
// da Google i posetioci vide ceo sadržaj i pre nego što se učita JavaScript.
// CSS ugrađuje direktno u HTML (browser ne čeka poseban fajl pre prvog prikaza), a na kraju pravi i sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { napraviSitemap } from './sitemap.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, '.ssr');

const { render, stranice, domen } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

let template = await readFile(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-->') || !template.includes('<!--head-->')) {
  throw new Error('U dist/index.html nedostaje <!--app--> ili <!--head--> oznaka.');
}

const cssLink = template.match(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/);
if (cssLink) {
  const css = await readFile(path.join(dist, cssLink[1]), 'utf8');
  template = template.replace(cssLink[0], () => `<style>${css}</style>`);
}

for (const { putanja, fajl: ime } of stranice) {
  const { html, head } = render(putanja);
  const stranica = template
    .replace('<!--head-->', () => head)
    .replace('<div id="root">', `<div id="root" data-putanja="${putanja}">`)
    .replace('<!--app-->', () => html);
  const fajl = path.join(dist, ime);
  await mkdir(path.dirname(fajl), { recursive: true });
  await writeFile(fajl, stranica);
  console.log(`Prerender: ${path.relative(root, fajl)}`);
}

await writeFile(path.join(dist, 'sitemap.xml'), napraviSitemap(stranice, domen));
console.log('Sitemap: dist/sitemap.xml');

await rm(ssrDir, { recursive: true, force: true });
