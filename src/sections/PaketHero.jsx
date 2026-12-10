import Button from '../components/Button.jsx';
import Kvacica from '../components/Kvacica.jsx';
import Slika from '../components/Slika.jsx';

// Vrh stranice paketa: putanja, naslov, cena, dugmad, napomena ispod dugmadi, slika i traka sa činjenicama.
// H1 nosi frazu po kojoj ljudi traže na Google-u (npr. "Bazni kurs manikira").
// slika: ime fajla u public/slike/ (npr. 'bazni-kurs/...'), bez nje se prikazuje prazna površina
// slikaSirine: veličine fajla koje postoje za tu sliku
export default function PaketHero({ putanjaNaziv, nadnaslov, naslov, opis, cena, drugoDugme, napomena, slika, slikaSirine = [500, 750, 1000, 1500], slikaOpis, cinjenice }) {
  return (
    <section id="top" className="paket-hero" aria-labelledby="paket-naslov">
      <div className="kontejner">
        <nav className="putanja" aria-label="Putanja">
          <ol>
            <li><a href="/">Početna</a></li>
            <li><a href="/#edukacije">Edukacije</a></li>
            <li aria-current="page">{putanjaNaziv}</li>
          </ol>
        </nav>

        <div className="paket-hero__red">
          <div className="paket-hero__tekst">
            <p className="nadnaslov paket-hero__nadnaslov">{nadnaslov}</p>
            <h1 id="paket-naslov" className="paket-hero__naslov">{naslov}</h1>
            <p className="paket-hero__opis">{opis}</p>
            {cena}
            <div className="paket-hero__dugmad">
              <Button href="#rezervacija">Rezerviši termin</Button>
              <Button href={drugoDugme.href} variant="sporedno">{drugoDugme.tekst}</Button>
            </div>
            {napomena && (
              <p className="paket-hero__garancija">
                <Kvacica />
                <span>{napomena}</span>
              </p>
            )}
          </div>

          <div className="paket-hero__medij">
            {slika ? (
              <Slika
                className="paket-hero__slika"
                putanja={`/slike/${slika}`}
                sirine={slikaSirine}
                sizes="(max-width: 760px) calc(100vw - 40px), 500px"
                alt={slikaOpis}
                width="1000"
                height="1250"
                prioritet
              />
            ) : (
              // Privremeno: površina dok ne stigne fotografija (4:5)
              <div className="paket-hero__slika" role="img" aria-label={slikaOpis} />
            )}
          </div>
        </div>
      </div>

      <div className="kontejner">
        <ul className="paket-cinjenice">
          {cinjenice.map((c) => (
            <li key={c.vrednost}>
              <span className="paket-cinjenice__vrednost">{c.vrednost}</span>
              <span className="paket-cinjenice__opis">{c.opis}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
