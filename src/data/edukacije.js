import { site } from './site.js';

// Edukacije, redom kako stoje na računaru. Na telefonu i tabletu istaknuta (bazna) ide prva.
// Akcija: `akcija.cena` važi do `akcija.vaziDo` (YYYY-MM-DD). Posle tog dana kartica sama
// prikazuje samo punu cenu. Ako je `vaziDo` null, akcija se prikazuje bez datuma.
export const edukacije = [
  {
    id: 'online',
    oznaka: 'Online',
    naziv: 'Uradi svoje prve nokte sama',
    cena: 19,
    stavke: [
      'Kombinovani manikir',
      'Priprema nokatne ploče',
      'Tehnika rubber baze',
      'Nanošenje boje pod kutikulu',
      'Ombre blendanje četkicom',
    ],
    dugme: { tekst: 'Poruči na Instagramu', href: site.instagramPoruka },
  },
  {
    id: 'bazna',
    istaknuto: true,
    oznaka: 'Uživo 1-na-1 · 3 dana',
    bedz: 'Najtraženije',
    naziv: 'Bazna edukacija',
    cena: 700,
    akcija: { cena: 400, vaziDo: '2026-12-15' },
    stavke: [
      'Aparatni manikir i priprema ploče',
      'Izlivanje badema i kocke',
      'Postavka šablona i šema turpijanja',
      'Boja pod kutikulu i frenč',
      'Sertifikat i doživotna podrška',
      'Bonus: rubber baza uživo, online dual forme, e-book o sterilizaciji, 10% popusta',
    ],
    garancija: 'Ako posle prvog dana ne budeš sigurna u sebe, vraćamo ti ceo iznos.',
    dugme: { tekst: 'Postani nail tehničar', href: '/bazni-kurs-manikira/' },
  },
  {
    id: 'majstorstvo',
    oznaka: 'Uživo 1-na-1 · 6 dana',
    naziv: 'Majstorstvo paket',
    cena: 999,
    vrednost: 1550,
    stavke: [
      'Bazna edukacija',
      'Gel-X tipse i dual forme',
      'Rubber baza i kombinovani manikir',
      'Salon mix po izboru',
      'Dva e-booka i online rubber baza',
      'Doživotna podrška, 15% popusta',
    ],
    dugme: { tekst: 'Saznaj više o paketu', href: '/majstorstvo-paket/' },
  },
];
