import { edukacije } from './edukacije.js';

// Sadržaj stranice /majstorstvo-paket/.
// Cena i ukupna vrednost se uzimaju sa kartice na početnoj (edukacije.js), da budu uvek iste.
export const paket = edukacije.find((e) => e.id === 'majstorstvo');
export const usteda = paket.vrednost - paket.cena;

// Poruka koja se automatski upiše kad posetilac otvori WhatsApp
export const poruka = 'Zdravo, zanima me Majstorstvo paket. Kada imate slobodne termine?';

export const cinjenice = [
  { vrednost: '6 dana', opis: 'uživo 1-na-1' },
  { vrednost: '6 tehnika', opis: 'od osnova do nadogradnje' },
  { vrednost: `€${usteda}`, opis: 'ušteda u paketu' },
  { vrednost: 'Podrška', opis: 'doživotno, i posle edukacije' },
];

// Šta paket sadrži, sa vrednošću svake stavke kad se kupuje posebno (zbir = paket.vrednost)
export const sadrzaj = [
  {
    vrsta: 'Uživo 1-na-1 · 3 dana',
    naslov: 'Bazna edukacija',
    opis: 'Teorija, aparatni manikir, priprema nokatne ploče, bademi i kocke, šabloni, turpijanje, boja pod kutikulu, frenč i dizajn po izboru.',
    link: { href: '/bazni-kurs-manikira/', tekst: 'Ceo program bazne edukacije' },
    vrednost: 700,
  },
  { vrsta: 'Uživo 1-na-1', naslov: 'Gel-X tipse', opis: 'Rad sa fleksibilnim gel tipsama, pravilno lepljenje i dorada krajeva.', vrednost: 200 },
  { vrsta: 'Uživo 1-na-1', naslov: 'Dual forme', opis: 'Rad sa gornjim i donjim kalupima za izlivanje gela.', vrednost: 200 },
  { vrsta: 'Uživo 1-na-1', naslov: 'Rubber baza', opis: 'Nanošenje i nivelacija rubber baze i njena upotreba uz nadogradnje.', vrednost: 150 },
  { vrsta: 'Uživo 1-na-1', naslov: 'Kombinovani manikir', opis: 'Kombinacija ručne i električne pripreme nokta.', vrednost: 100 },
  { vrsta: 'Uživo 1-na-1', naslov: 'Salon mix po izboru', opis: 'Nail art tehnika koju sama izabereš.', vrednost: 50 },
  { vrsta: 'Online', naslov: 'Online edukacija rubber baza', opis: 'Pristup online edukaciji, za ponavljanje tehnike kod kuće.', vrednost: 50 },
  { vrsta: 'E-book', naslov: 'Sterilizacija i dezinfekcija', opis: 'Sve što treba da znate o sterilizaciji i dezinfekciji, priručnik za beauty profesionalce.', vrednost: 50 },
  { vrsta: 'E-book', naslov: 'Zaštita na radu bez tajni', opis: 'Priručnik o zaštiti na radu za nail tehničare.', vrednost: 50 },
];

export const ukljuceno = [
  { naslov: 'Sertifikat akademije', opis: 'Na kraju edukacije dobijaš sertifikat BC Akademije.' },
  { naslov: 'Doživotna podrška', opis: 'Nema šta, tu smo! Javi nam se sa svakim pitanjem, i posle edukacije.' },
  { naslov: 'Rad 1-na-1', opis: 'Svih šest dana radiš sama sa instruktorom, svojim tempom.' },
];

export const bonusi = ['15% popusta na materijal koji koristiš u radu', '15% popusta na svaku sledeću edukaciju'];

export const koraci = [
  {
    naslov: 'Javi nam se',
    opis: 'Pošalji poruku na WhatsApp ili Viber, ili nas pozovi. Poruka na WhatsApp-u je već napisana.',
  },
  {
    naslov: 'Dogovorimo termine',
    opis: 'Zajedno biramo termine za svih šest dana. Mesto možeš rezervisati do mesec dana unapred, uz uplatu od 50\u00a0€.',
  },
  {
    naslov: 'Dolaziš na edukaciju',
    opis: 'Radiš uz instruktora, tehniku po tehniku, a posle edukacije smo i dalje tu za tebe.',
  },
];

export const pitanja = [
  {
    pitanje: 'Da li je Majstorstvo paket za početnike?',
    odgovor: 'Da. Paket počinje baznom edukacijom, koja te vodi od nule do profesionalnog rada, a zatim učiš napredne tehnike.',
  },
  {
    pitanje: 'Koja je razlika između bazne edukacije i Majstorstvo paketa?',
    odgovor:
      'Bazna edukacija traje tri dana i uči te osnovnom radu. Majstorstvo paket uključuje baznu edukaciju i dodaje Gel-X tipse, dual forme, rubber bazu, kombinovani manikir, salon mix, online edukaciju i dva e-booka, uz 15% popusta na materijal i edukacije.',
  },
  {
    pitanje: 'Koliko traje paket?',
    odgovor: 'Šest dana uživo 1-na-1, od toga tri dana bazne edukacije.',
  },
  {
    pitanje: 'Mogu li da rezervišem mesto za kasnije?',
    odgovor: 'Da, uz uplatu od 50\u00a0€ unapred, najviše mesec dana ranije.',
  },
];
