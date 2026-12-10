import { instruktorke, site, viber, whatsapp } from '../data/site.js';
import './Kontakt.css';

export default function Kontakt() {
  return (
    <section id="kontakt" className="kontakt" aria-labelledby="kontakt-naslov">
      <div className="kontejner">
        <h2 id="kontakt-naslov" className="kontakt__naslov">Javi nam se</h2>
        <p className="kontakt__adresa">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          <a href={site.mapa} target="_blank" rel="noopener">
            {site.adresa.ulica}, {site.adresa.grad}
          </a>
        </p>
        <div className="kontakt__kartice">
          {instruktorke.map((o) => (
            <article key={o.ime} className="kontakt__kartica">
              <h3>{o.ime}</h3>
              <a href={`tel:${o.telefon}`} className="kontakt__telefon">{o.telefonPrikaz}</a>
              <div className="kontakt__kanali">
                <a href={whatsapp(o.telefon)} target="_blank" rel="noopener" className="kontakt__kanal">WhatsApp</a>
                <a href={viber(o.telefon)} className="kontakt__kanal">Viber</a>
                <a href={o.instagram} target="_blank" rel="noopener" className="kontakt__kanal">Instagram</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
