import PaketCena from '../components/PaketCena.jsx';
import StickyContact from '../components/StickyContact.jsx';
import { bonusi, cinjenice, koraci, paket, pitanja, poruka, sadrzaj, ukljuceno, usteda } from '../data/majstorstvo.js';
import Koraci from '../sections/Koraci.jsx';
import PaketHero from '../sections/PaketHero.jsx';
import PaketUkljuceno from '../sections/PaketUkljuceno.jsx';
import Pitanja from '../sections/Pitanja.jsx';
import Rezervacija from '../sections/Rezervacija.jsx';
import { evra } from '../utils/akcija.js';
import './paket.css';

// Stranica /majstorstvo-paket/ (sadržaj je u src/data/majstorstvo.js)
export default function Majstorstvo() {
  return (
    <>
      <main>
        <PaketHero
          putanjaNaziv="Majstorstvo paket"
          nadnaslov="Kurs manikira · Novi Sad"
          naslov={<>Majstorstvo paket <em>1-na-1</em></>}
          opis="Šest dana uživo, samo ti i instruktor. Bazna edukacija i napredne tehnike, od Gel-X tipsi do dual formi, u jednom paketu."
          cena={<PaketCena paket={paket} napomena={`Uštediš ${evra(usteda)} u odnosu na pojedinačne edukacije`} />}
          drugoDugme={{ href: '#program', tekst: 'Šta paket sadrži' }}
          napomena="Doživotna podrška i 15% popusta na materijal i svaku sledeću edukaciju."
          slika="majstorstvo/majstorstvo-paket-zavrsni-rad-nokti"
          slikaSirine={[500, 750, 1000]}
          slikaOpis="Završni rad sa Majstorstvo paketa: frenč, baby boomer sa šljokicama, dizajn sa linijama i crveni lak na jednoj ruci"
          cinjenice={cinjenice}
        />

        <section id="program" className="paket-program" aria-labelledby="program-naslov">
          <div className="kontejner paket-program__red">
            <div className="paket-program__uvod">
              <p className="nadnaslov">Sadržaj paketa</p>
              <h2 id="program-naslov">Sve što paket sadrži</h2>
              <p>
                Šest tehnika uživo 1-na-1, online edukacija i dva priručnika. Pojedinačno vrede {evra(paket.vrednost)}, a u
                paketu ih dobijaš za {evra(paket.cena)}.
              </p>
            </div>

            <div>
              <ol className="paket-program__lista">
                {sadrzaj.map((s, i) => (
                  <li key={s.naslov}>
                    <span className="paket-program__broj" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <div className="paket-sadrzaj__tekst">
                      <p className="paket-sadrzaj__vrsta">{s.vrsta}</p>
                      <h3>{s.naslov}</h3>
                      <p>{s.opis}</p>
                      {s.link && <a href={s.link.href} className="paket-sadrzaj__link">{s.link.tekst} →</a>}
                    </div>
                    <p className="paket-sadrzaj__vrednost">
                      <span className="sr-only">Vrednost: </span>
                      {evra(s.vrednost)}
                    </p>
                  </li>
                ))}
              </ol>

              <dl className="paket-sadrzaj__ukupno">
                <div>
                  <dt>Ukupna vrednost</dt>
                  <dd><s>{evra(paket.vrednost)}</s></dd>
                </div>
                <div className="paket-sadrzaj__cena">
                  <dt>Cena paketa</dt>
                  <dd>{evra(paket.cena)}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <PaketUkljuceno ukljuceno={ukljuceno} bonusNaslov="Popusti za polaznice paketa" bonusi={bonusi} />
        <Koraci koraci={koraci} />
        <Pitanja pitanja={pitanja} naslov="Pitanja o Majstorstvo paketu" />
        <Rezervacija poruka={poruka} />
      </main>
      <StickyContact cilj="rezervacija" />
    </>
  );
}
