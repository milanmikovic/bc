import { edukacije } from './edukacije.js';

// Sadržaj stranice /bazni-kurs-manikira/.
// Cena, akcija i garancija se uzimaju sa kartice na početnoj (edukacije.js), da budu uvek iste.
export const paket = edukacije.find((e) => e.id === 'bazna');

// Poruka koja se automatski upiše kad posetilac otvori WhatsApp
export const poruka = 'Zdravo, zanima me Bazna edukacija 1-na-1. Kada imate slobodan termin?';

export const cinjenice = [
  { vrednost: '3 dana', opis: 'uživo, u Novom Sadu' },
  { vrednost: '1-na-1', opis: 'samo ti i instruktor' },
  { vrednost: 'Sertifikat', opis: 'BC Akademije' },
  { vrednost: 'Podrška', opis: 'doživotno, i posle edukacije' },
];

export const program = [
  { naslov: 'Aparatni manikir', opis: 'Rad frezom: čišćenje kutikule i bočnih zidova, precizno i bezbedno.' },
  { naslov: 'Priprema nokatne ploče', opis: 'Pravilna priprema, da materijal dobro prione i dugo traje.' },
  { naslov: 'Izlivanje badema i kocke', opis: 'Dva najtraženija oblika, korak po korak.' },
  { naslov: 'Postavka šablona', opis: 'Ukrajanje šablona za kocku i badem i kako da ih postaviš.' },
  { naslov: 'Šeme turpijanja', opis: 'Redosled turpijanja za čist i ujednačen oblik svakog nokta.' },
  { naslov: 'Boja pod kutikulu', opis: 'Nanošenje boje do same kutikule, bez razlivanja.' },
  { naslov: 'Frenč i dizajn', opis: 'Crtani frenč po šemi za kocku i badem, i dizajn.' },
];

export const ukljuceno = [
  { naslov: 'Sertifikat akademije', opis: 'Na kraju edukacije dobijaš sertifikat BC Akademije.' },
  { naslov: 'Doživotna podrška', opis: 'I posle edukacije možeš da nam se javiš sa svakim pitanjem.' },
  { naslov: 'Rad 1-na-1', opis: 'Edukacija se prilagođava tebi i tvom tempu, bez grupe.' },
];

export const bonusi = [
  'Uživo 1-na-1 tehnika rubber baze',
  'Online edukacija dual forme',
  'Online edukacija salon mix',
  'E-book o sterilizaciji i dezinfekciji',
  '10% popusta na materijal i na sledeću edukaciju',
];

// Garancija u odeljku "Kako izgleda prijava" (kraća verzija je na kartici i na vrhu stranice)
export const garancija = 'Ako posle prvog dana ne budeš sigurna u sebe, vraćamo ti ceo iznos, bez pitanja.';

export const koraci = [
  {
    naslov: 'Javi nam se',
    opis: 'Pošalji poruku na WhatsApp ili Viber, ili nas pozovi. Poruka na WhatsApp-u je već napisana.',
  },
  {
    naslov: 'Dogovorimo termin',
    opis: 'Biramo termin koji ti odgovara. Mesto možeš rezervisati do mesec dana unapred, uz uplatu od 50\u00a0€.',
  },
  {
    naslov: 'Dolaziš na edukaciju',
    opis: 'Tri dana radiš uz instruktora, a na kraju dobijaš sertifikat akademije.',
  },
];

export const pitanja = [
  {
    pitanje: 'Treba li mi predznanje?',
    odgovor: 'Ne. Bazna edukacija je napravljena za početnike i vodi te od nule do profesionalnog rada.',
  },
  {
    pitanje: 'Mogu li da rezervišem mesto za kasnije?',
    odgovor: 'Da, uz uplatu od 50\u00a0€ unapred, najviše mesec dana ranije.',
  },
  {
    pitanje: 'Šta ako posle prvog dana shvatim da nije za mene?',
    odgovor: 'Vraćamo ti ceo iznos, bez pitanja. Želimo da kod nas budeš samo ako si sigurna u svoju odluku.',
  },
];
