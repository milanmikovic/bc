// Pravi sitemap.xml: spisak stranica koje Google treba da pretraži (bez stranice 404).
export function napraviSitemap(stranice, domen, datum = new Date().toISOString().slice(0, 10)) {
  const stavke = stranice
    .filter((s) => s.uSitemapu)
    .map((s) => `  <url>\n    <loc>${domen}${s.putanja}</loc>\n    <lastmod>${datum}</lastmod>\n  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${stavke}\n</urlset>\n`;
}
