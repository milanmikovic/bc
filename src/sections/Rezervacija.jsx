import { instruktorke, viber, whatsapp } from '../data/site.js';
import './Rezervacija.css';

// Završni poziv na stranici paketa: WhatsApp sa spremnom porukom, pa Viber i poziv.
export default function Rezervacija({ poruka }) {
  return (
    <section id="rezervacija" className="rezervacija" aria-labelledby="rezervacija-naslov">
      <div className="kontejner">
        <div className="rezervacija__zaglavlje">
          <p className="nadnaslov rezervacija__nadnaslov">Rezervacija</p>
          <h2 id="rezervacija-naslov">Rezerviši svoj termin</h2>
          <p className="rezervacija__uvod">
            Piši nam na WhatsApp, poruka je već spremna. Ako ti je lakše, javi se na Viber ili nas pozovi.
          </p>
        </div>

        <div className="rezervacija__kartice">
          {instruktorke.map((o) => (
            <article key={o.ime} className="rezervacija__kartica">
              <h3>{o.ime}</h3>
              <p className="rezervacija__telefon">{o.telefonPrikaz}</p>
              <a href={whatsapp(o.telefon, poruka)} target="_blank" rel="noopener" className="dugme dugme--glavno dugme--puna-sirina">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12z" />
                </svg>
                Piši na WhatsApp
              </a>
              <div className="rezervacija__ostalo">
                <a href={viber(o.telefon)} className="dugme dugme--sporedno dugme--malo">Viber</a>
                <a href={`tel:${o.telefon}`} className="dugme dugme--sporedno dugme--malo">Pozovi</a>
              </div>
            </article>
          ))}
        </div>

        <p className="rezervacija__ostale">
          Tražiš nešto drugo? <a href="/#edukacije">Pogledaj sve edukacije</a>
        </p>
      </div>
    </section>
  );
}
