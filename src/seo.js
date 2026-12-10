// SEO podaci za <head> svake stranice: Open Graph (izgled linka kad se podeli)
// i schema.org JSON-LD (Google tačno zna ko ste, šta nudite i po kojoj ceni).
// Cene se uzimaju iz edukacije.js u trenutku build-a, pa posle kraja akcije treba ponovo pokrenuti `npm run build`.
import { edukacije } from './data/edukacije.js';
import { instruktori } from './data/instruktori.js';
import { pitanja as pitanjaPocetna } from './data/pitanja.js';
import { pitanja as pitanjaBazni } from './data/bazniKurs.js';
import { pitanja as pitanjaMajstorstvo } from './data/majstorstvo.js';
import { instruktorke, site } from './data/site.js';
import { akcijaVazi } from './utils/akcija.js';

const D = site.domen;
const ORG = `${D}/#akademija`;

const akademija = {
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  '@id': ORG,
  name: 'BC Akademija',
  url: `${D}/`,
  logo: `${D}/logo-512.png`,
  image: `${D}/og-image.jpg`,
  description: 'Edukacije za manikir 1-na-1 u Novom Sadu: bazna obuka, Majstorstvo paket i online kurs.',
  telephone: instruktorke[0].telefon,
  address: { '@type': 'PostalAddress', streetAddress: site.adresa.ulica, addressLocality: site.adresa.grad, addressCountry: 'RS' },
  hasMap: site.mapa,
  areaServed: { '@type': 'City', name: 'Novi Sad' },
  sameAs: [site.instagram],
  employee: instruktori.map((o) => ({ '@type': 'Person', name: o.ime, jobTitle: 'Instruktorka manikira', description: o.opis })),
};

// Ponuda za kurs: aktivna akcija (sa datumom do kog važi) ili redovna cena
function ponuda(e, putanja) {
  const akcija = akcijaVazi(e.akcija);
  return {
    '@type': 'Offer',
    category: 'Paid',
    price: String(akcija ? e.akcija.cena : e.cena),
    priceCurrency: 'EUR',
    url: `${D}${putanja}`,
    availability: 'https://schema.org/InStock',
    ...(akcija && e.akcija.vaziDo ? { priceValidUntil: e.akcija.vaziDo } : {}),
  };
}

const kursevi = {
  bazna: {
    putanja: '/bazni-kurs-manikira/',
    name: 'Bazni kurs manikira 1-na-1',
    description: 'Trodnevni kurs manikira uživo 1-na-1 u Novom Sadu: aparatni manikir, izlivanje badema i kocke, šabloni, turpijanje i frenč. Sertifikat i doživotna podrška.',
    mode: 'Onsite',
    trajanje: 'P3D',
  },
  majstorstvo: {
    putanja: '/majstorstvo-paket/',
    name: 'Majstorstvo paket – kurs manikira 1-na-1',
    description: 'Šest dana uživo 1-na-1 u Novom Sadu: bazna edukacija, Gel-X tipse, dual forme, rubber baza, kombinovani manikir i salon mix, uz online edukaciju i dva priručnika.',
    mode: 'Onsite',
    trajanje: 'P6D',
  },
  online: {
    putanja: '/#edukacije',
    name: 'Online kurs: uradi svoje prve nokte sama',
    description: 'Online edukacija: kombinovani manikir, priprema nokatne ploče, rubber baza, boja pod kutikulu i ombre.',
    mode: 'Online',
  },
};

function kurs(id) {
  const e = edukacije.find((x) => x.id === id);
  const k = kursevi[id];
  return {
    '@type': 'Course',
    '@id': `${D}${k.putanja}#kurs`,
    name: k.name,
    description: k.description,
    url: `${D}${k.putanja}`,
    inLanguage: 'sr',
    provider: { '@id': ORG },
    offers: ponuda(e, k.putanja),
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: k.mode,
      ...(k.mode === 'Onsite' ? { location: { '@type': 'Place', name: 'BC Akademija', address: akademija.address } } : {}),
      ...(k.trajanje ? { courseWorkload: k.trajanje } : {}),
    },
  };
}

const faq = (lista) => ({
  '@type': 'FAQPage',
  mainEntity: lista.map((p) => ({
    '@type': 'Question',
    name: p.pitanje,
    acceptedAnswer: { '@type': 'Answer', text: p.odgovor.replaceAll(' ', ' ') },
  })),
});

const putanja = (ime, adresa) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Početna', item: `${D}/` },
    { '@type': 'ListItem', position: 2, name: 'Edukacije', item: `${D}/#edukacije` },
    { '@type': 'ListItem', position: 3, name: ime, item: `${D}${adresa}` },
  ],
});

function schema(ruta) {
  switch (ruta.putanja) {
    case '/':
      return [
        { '@type': 'WebSite', '@id': `${D}/#sajt`, name: 'BC Akademija', url: `${D}/`, inLanguage: 'sr', publisher: { '@id': ORG } },
        akademija,
        kurs('bazna'),
        kurs('majstorstvo'),
        kurs('online'),
        faq(pitanjaPocetna),
      ];
    case '/bazni-kurs-manikira/':
      return [akademija, kurs('bazna'), putanja('Bazna edukacija', ruta.putanja), faq(pitanjaBazni)];
    case '/majstorstvo-paket/':
      return [akademija, kurs('majstorstvo'), putanja('Majstorstvo paket', ruta.putanja), faq(pitanjaMajstorstvo)];
    default:
      return null;
  }
}

const atr = (tekst) => String(tekst).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

// Svi tagovi za <head> jedne stranice
export function headTagovi(ruta) {
  const adresa = `${D}${ruta.putanja}`;
  const tagovi = [
    `<title>${atr(ruta.naslov)}</title>`,
    `<meta name="description" content="${atr(ruta.opis)}">`,
    ruta.bezIndeksa ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${adresa}">`,
    '<meta name="theme-color" content="#f6f0e8">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="BC Akademija">',
    '<meta property="og:locale" content="sr_RS">',
    `<meta property="og:title" content="${atr(ruta.naslov)}">`,
    `<meta property="og:description" content="${atr(ruta.opis)}">`,
    `<meta property="og:url" content="${adresa}">`,
    `<meta property="og:image" content="${D}/og-image.jpg">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="BC Akademija, kurs manikira u Novom Sadu">',
    '<meta name="twitter:card" content="summary_large_image">',
  ];
  // Na početnoj je prvi kadar snimka najveći element na ekranu telefona (LCP): browser ga skida odmah
  if (ruta.putanja === '/') {
    tagovi.push('<link rel="preload" as="image" href="/video/hero-poster.webp" type="image/webp" fetchpriority="high">');
  }
  const s = schema(ruta);
  if (s) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': s }).replaceAll('<', '\\u003c');
    tagovi.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tagovi.join('\n');
}
