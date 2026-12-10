import Slika from '../components/Slika.jsx';
import { instruktori } from '../data/instruktori.js';
import './Instruktori.css';

export default function Instruktori() {
  return (
    <section id="o-nama" className="instruktori" aria-labelledby="instruktori-naslov">
      <div className="kontejner">
        <p className="nadnaslov instruktori__nadnaslov">O nama</p>
        <h2 id="instruktori-naslov" className="instruktori__naslov">
          Naši <em>instruktori</em>
        </h2>

        <div className="instruktori__lista">
          {instruktori.map((osoba) => (
            <article key={osoba.ime} className="instruktor">
              {osoba.slika ? (
                <Slika
                  className="instruktor__slika"
                  putanja={`/slike/instruktorke/${osoba.slika}`}
                  sirine={[360, 720]}
                  sizes="180px"
                  mobilno={{
                    media: '(max-width: 760px)',
                    putanja: `/slike/instruktorke/${osoba.slika}-siroko`,
                    sirine: [600, 1080],
                    sizes: 'calc(100vw - 40px)',
                  }}
                  alt={osoba.alt}
                  width="720"
                  height="960"
                />
              ) : (
                // Privremeno: prazna površina dok ne stigne portret
                <div className="instruktor__slika" role="img" aria-label={osoba.alt} />
              )}
              <div className="instruktor__tekst">
                <h3>{osoba.ime}</h3>
                <p className="instruktor__podnaslov">{osoba.podnaslov}</p>
                <p className="instruktor__opis">{osoba.opis}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
