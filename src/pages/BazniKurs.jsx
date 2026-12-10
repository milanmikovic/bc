import PaketCena from '../components/PaketCena.jsx';
import StickyContact from '../components/StickyContact.jsx';
import { bonusi, cinjenice, garancija, koraci, paket, pitanja, poruka, program, ukljuceno } from '../data/bazniKurs.js';
import Koraci from '../sections/Koraci.jsx';
import PaketHero from '../sections/PaketHero.jsx';
import PaketUkljuceno from '../sections/PaketUkljuceno.jsx';
import Pitanja from '../sections/Pitanja.jsx';
import Rezervacija from '../sections/Rezervacija.jsx';
import './paket.css';

// Stranica /bazni-kurs-manikira/ (sadržaj je u src/data/bazniKurs.js)
export default function BazniKurs() {
  return (
    <>
      <main>
        <PaketHero
          putanjaNaziv="Bazna edukacija"
          nadnaslov="Bazna edukacija · Novi Sad"
          naslov={<>Bazni kurs manikira <em>1-na-1</em></>}
          opis="Tri dana uživo, samo ti i instruktor. Naučiš sve što ti treba da počneš da radiš nokte profesionalno, od aparatnog manikira do frenča."
          cena={<PaketCena paket={paket} napomena="Cena za celu edukaciju, sva tri dana" />}
          drugoDugme={{ href: '#program', tekst: 'Pogledaj program' }}
          napomena={paket.garancija}
          slika="bazni-kurs/bazni-kurs-manikira-polaznica-i-instruktorka"
          slikaOpis="Polaznica bazne edukacije radi manikir za stolom, a instruktorka je prati"
          cinjenice={cinjenice}
        />

        <section id="program" className="paket-program" aria-labelledby="program-naslov">
          <div className="kontejner paket-program__red">
            <div className="paket-program__uvod">
              <p className="nadnaslov">Program</p>
              <h2 id="program-naslov">Šta ćeš naučiti za tri dana</h2>
              <p>Sve što radiš, radiš sama, uz instruktora pored sebe. Tempo se prilagođava tebi.</p>
            </div>
            <ol className="paket-program__lista">
              {program.map((p, i) => (
                <li key={p.naslov}>
                  <span className="paket-program__broj" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{p.naslov}</h3>
                    <p>{p.opis}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <PaketUkljuceno ukljuceno={ukljuceno} bonusNaslov="Pokloni uz baznu edukaciju" bonusi={bonusi} />
        <Koraci koraci={koraci} garancija={garancija} />
        <Pitanja pitanja={pitanja} naslov="Pitanja o baznoj edukaciji" />
        <Rezervacija poruka={poruka} />
      </main>
      <StickyContact cilj="rezervacija" />
    </>
  );
}
