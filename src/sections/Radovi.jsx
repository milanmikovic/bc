import Slika from '../components/Slika.jsx';
import { radovi } from '../data/radovi.js';
import { site } from '../data/site.js';
import './Radovi.css';

export default function Radovi() {
  return (
    <section id="radovi" className="radovi">
      <div className="kontejner">
        <div className="radovi__zaglavlje">
          <h2>Radovi naših učenica</h2>
          <a href={site.instagram} target="_blank" rel="noopener" className="radovi__link">
            Još radova na Instagramu
          </a>
        </div>

        <ul className="radovi__mreza">
          {radovi.map((rad, i) => (
            <li key={rad.ime ?? i} className="radovi__stavka">
              {rad.ime ? (
                <Slika
                  putanja={`/slike/radovi/${rad.ime}`}
                  sizes="(max-width: 760px) 50vw, (max-width: 1000px) 33vw, 300px"
                  alt={rad.alt}
                  width="800"
                  height="800"
                />
              ) : (
                // Privremeno: prazna površina dok ne stignu fotografije
                <div className="radovi__prazno" role="img" aria-label={rad.alt} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
