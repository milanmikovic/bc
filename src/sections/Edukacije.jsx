import Button from '../components/Button.jsx';
import { edukacije } from '../data/edukacije.js';
import { datumSrpski, evra, useAkcija } from '../utils/akcija.js';
import './Edukacije.css';

function Cena({ edukacija }) {
  const { cena, akcija, vrednost } = edukacija;
  const aktivna = useAkcija(akcija);

  if (aktivna) {
    return (
      <>
        <p className="kartica__cena">
          {evra(akcija.cena)} <s className="kartica__stara-cena"><span className="sr-only">umesto </span>{evra(cena)}</s>
        </p>
        {akcija.vaziDo && <p className="kartica__napomena">Akcijska cena važi do {datumSrpski(akcija.vaziDo)}</p>}
      </>
    );
  }
  return (
    <p className="kartica__cena">
      {evra(cena)}
      {vrednost && <s className="kartica__stara-cena"><span className="sr-only">vrednost </span>{evra(vrednost)}</s>}
    </p>
  );
}

export default function Edukacije() {
  return (
    <section id="edukacije" className="edukacije" aria-labelledby="edukacije-naslov">
      <div className="kontejner">
        <p className="nadnaslov edukacije__nadnaslov">Edukacije</p>
        <h2 id="edukacije-naslov">Izaberi svoj početak</h2>
        <p className="edukacije__uvod">Edukacije za manikir 1-na-1 u Novom Sadu, od prvih noktiju do kompletnog salonskog znanja.</p>

        <div className="edukacije__kartice">
          {edukacije.map((e) => (
            <article key={e.id} className={`kartica kartica--${e.id}${e.istaknuto ? ' kartica--istaknuta' : ''}`}>
              <div className="kartica__vrh">
                <p className="kartica__oznaka">{e.oznaka}</p>
                {e.bedz && <span className="kartica__bedz">{e.bedz}</span>}
              </div>
              <h3>{e.naziv}</h3>
              <Cena edukacija={e} />
              <ul className="kartica__stavke">
                {e.stavke.map((s) => <li key={s}>{s}</li>)}
              </ul>
              {e.garancija && <p className="kartica__garancija">{e.garancija}</p>}
              <Button href={e.dugme.href} variant={e.istaknuto ? 'glavno' : 'sporedno'} full>
                {e.dugme.tekst}
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
