# BC Akademija – sajt

Sajt u Reactu (Vite): početna i stranice paketa. Pri build-u se stranica pretvara u gotov HTML (prerender), pa je ceo sadržaj vidljiv Googleu.

## Komande

| Komanda | Šta radi |
| --- | --- |
| `npm install` | instalira pakete (jednom, na početku) |
| `npm run dev` | lokalni razvoj na http://localhost:5173, osvežava se sam |
| `npm run build` | pravi gotov sajt u folderu `dist/` |
| `npm run preview` | pokreće gotov build lokalno, za proveru pre postavljanja |

## Postavljanje na hosting

1. `npm run build` napravi folder `dist/`.
2. Ceo **sadržaj** foldera `dist/` (ne sam folder) prebaciti u `public_html` preko cPanel File Managera ili FTP-a.
   Uključujući skriveni fajl `.htaccess` (preusmerenja, stranica 404, keširanje).
3. Posle svake promene teksta, cene ili slike: ponovo `npm run build` i ponovo prebaciti sadržaj `dist/`.

**Akcija:** kada istekne datum akcije, sajt sam prikazuje punu cenu, ali podaci za Google (schema) se menjaju tek
posle novog `npm run build` i postavljanja.

## SEO

| Šta | Gde |
| --- | --- |
| Naslov i opis stranice u Google-u | `src/rute.js` |
| Schema za Google, Open Graph (izgled linka kad se podeli) | `src/seo.js` |
| Slika kad se link podeli | `public/og-image.jpg` (1200×630) |
| Ikonice sajta | `public/favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` |
| Sitemap | pravi se sam pri build-u (`scripts/sitemap.js`) |
| Preusmerenja starih adresa, keširanje | `public/.htaccess` |
| robots.txt | `public/robots.txt` |

## Gde se šta menja

| Šta | Fajl |
| --- | --- |
| Telefoni, linkovi, meni | `src/data/site.js` |
| Cene i akcija | `src/data/edukacije.js` |
| Boje, fontovi, razmaci | `src/styles/tokens.css` |
| Stranice, naslovi i opisi za Google | `src/rute.js` |
| Redosled sekcija na početnoj | `src/pages/Pocetna.jsx` |
| Tekst stranice Bazni kurs | `src/data/bazniKurs.js` |
| Tekst stranice Majstorstvo | `src/data/majstorstvo.js` |
| Logo | `src/components/logoPaths.js` (iz `public/logo.svg`) |
| Slike | `public/slike/...` (AVIF, WebP i JPG u više veličina), originali su u folderu `materijal/` |
| Snimak na početnoj | `public/video/hero.mp4` i `hero-poster.jpg` |
