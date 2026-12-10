import StickyContact from '../components/StickyContact.jsx';
import Brojke from '../sections/Brojke.jsx';
import Edukacije from '../sections/Edukacije.jsx';
import Hero from '../sections/Hero.jsx';
import Instruktori from '../sections/Instruktori.jsx';
import Kontakt from '../sections/Kontakt.jsx';
import Pitanja from '../sections/Pitanja.jsx';
import Poziv from '../sections/Poziv.jsx';
import Radovi from '../sections/Radovi.jsx';
import Utisci from '../sections/Utisci.jsx';

// Početna strana. Redosled sekcija = redosled redova ovde.
export default function Pocetna() {
  return (
    <>
      <main>
        <Hero />
        <Brojke />
        <Radovi />
        <Instruktori />
        <Edukacije />
        <Utisci />
        <Poziv />
        <Pitanja />
        <Kontakt />
      </main>
      <StickyContact cilj="kontakt" />
    </>
  );
}
