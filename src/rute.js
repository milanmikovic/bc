import BazniKurs from './pages/BazniKurs.jsx';
import Majstorstvo from './pages/Majstorstvo.jsx';
import NijePronadjeno from './pages/NijePronadjeno.jsx';
import Pocetna from './pages/Pocetna.jsx';

// Sve stranice sajta. Pri build-u se za svaku pravi poseban HTML fajl:
// "/" -> dist/index.html, "/bazni-kurs-manikira/" -> dist/bazni-kurs-manikira/index.html
// naslov i opis su ono što Google prikazuje u rezultatima pretrage.
// `fajl` menja ime fajla (404.html), `bezIndeksa` kaže Google-u da stranicu ne prikazuje u pretrazi.
export const rute = [
  {
    putanja: '/',
    Stranica: Pocetna,
    naslov: 'Kurs manikira Novi Sad – edukacije 1-na-1 | BC Akademija',
    opis: 'Kurs manikira u Novom Sadu: edukacije 1-na-1 uživo i online, sertifikat i doživotna podrška. Samo 5 novih polaznica mesečno.',
    prijava: '#kontakt',
  },
  {
    putanja: '/bazni-kurs-manikira/',
    Stranica: BazniKurs,
    naslov: 'Bazni kurs manikira 1-na-1 u Novom Sadu | BC Akademija',
    opis: 'Trodnevni kurs manikira uživo 1-na-1 u Novom Sadu: aparatni manikir, izlivanje badema i kocke, frenč. Sertifikat i doživotna podrška.',
    prijava: '#rezervacija',
  },
  {
    putanja: '/majstorstvo-paket/',
    Stranica: Majstorstvo,
    naslov: 'Majstorstvo paket – kurs manikira 1-na-1 | BC Akademija',
    opis: 'Šest dana uživo 1-na-1 u Novom Sadu: bazna edukacija, Gel-X tipse, dual forme, rubber baza, kombinovani manikir i nail art. Doživotna podrška.',
    prijava: '#rezervacija',
  },
  {
    putanja: '/404/',
    fajl: '404.html',
    bezIndeksa: true,
    Stranica: NijePronadjeno,
    naslov: 'Stranica nije pronađena | BC Akademija',
    opis: 'Ova stranica ne postoji. Pogledaj edukacije za manikir BC Akademije u Novom Sadu.',
    prijava: '/#kontakt',
  },
];

// "/bazni-kurs-manikira" i "/bazni-kurs-manikira/" su ista stranica
const sredi = (p) => (p.endsWith('/') ? p : `${p}/`);

// Nepoznata adresa (npr. u `npm run dev`) prikazuje stranicu 404
export function nadjiRutu(putanja) {
  return rute.find((r) => r.putanja === sredi(putanja)) ?? rute.find((r) => r.fajl === '404.html');
}
