import { site } from '../data/site.js';
import { utisci } from '../data/utisci.js';
import './Utisci.css';

export default function Utisci() {
  return (
    <section id="utisci" className="utisci" aria-labelledby="utisci-naslov">
      <div className="kontejner">
        <div className="utisci__zaglavlje">
          <div>
            <p className="nadnaslov utisci__nadnaslov">Utisci polaznica</p>
            <h2 id="utisci-naslov">Šta kažu naše <em>polaznice</em></h2>
            <p className="utisci__uvod">
              Prave poruke koje su nam polaznice poslale posle edukacije.
              <span className="utisci__savet"> Prevuci za još.</span>
            </p>
          </div>
          <a href={site.instagram} target="_blank" rel="noopener" className="utisci__link">
            Još utisaka na Instagramu
          </a>
        </div>
      </div>

      {/* Na telefonu: traka koja se prevlači levo-desno. tabIndex omogućava skrolovanje tastaturom. */}
      <div className="utisci__traka" role="region" aria-label="Utisci polaznica" tabIndex={0}>
        <div className="utisci__kolone">
          {utisci.map((u) => (
            <figure key={u.izdvojeno} className={`utisak${u.istaknuto ? ' utisak--istaknut' : ''}`}>
              <svg className="utisak__navodnik" width="28" height="22" viewBox="0 0 28 22" aria-hidden="true">
                <path d="M2 21V12.5C2 6.4 5.2 2.6 11 1l1 2.6C8.6 5 7 7.2 6.8 10.4H11V21H2zm15 0V12.5C17 6.4 20.2 2.6 26 1l1 2.6C23.6 5 22 7.2 21.8 10.4H26V21h-9z" />
              </svg>
              <p className="utisak__izdvojeno">{u.izdvojeno}</p>
              <blockquote className="utisak__poruka">{u.poruka}</blockquote>
              <figcaption className="utisak__potpis">Polaznica BC Akademije</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
