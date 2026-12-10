import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { site } from './data/site.js';
import { nadjiRutu, rute } from './rute.js';
import { headTagovi } from './seo.js';

// Koristi ga scripts/prerender.js: za svaku stranicu vraća gotov HTML i tagove za <head>.
// Za svaku stranicu: putanja, fajl u koji se upisuje (npr. "bazni-kurs-manikira/index.html", "404.html")
// i da li ide u sitemap.xml (stranica 404 ne ide).
export const stranice = rute.map((r) => ({
  putanja: r.putanja,
  fajl: r.fajl ?? `${r.putanja.slice(1)}index.html`,
  uSitemapu: !r.bezIndeksa,
}));
export const domen = site.domen;

export function render(putanja) {
  const ruta = nadjiRutu(putanja);
  const html = renderToString(<App putanja={ruta.putanja} />);
  return { html, head: headTagovi(ruta) };
}
