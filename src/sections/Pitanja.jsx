import { pitanja as pitanjaPocetna } from '../data/pitanja.js';
import './Pitanja.css';

// Harmonika pomoću <details>: radi i bez JavaScripta, a ceo tekst je u HTML-u (dobro za Google).
// Bez propova prikazuje pitanja sa početne; stranica paketa šalje svoja.
export default function Pitanja({ pitanja = pitanjaPocetna, naslov = 'Najčešća pitanja' }) {
  return (
    <section id="pitanja" className="pitanja" aria-labelledby="pitanja-naslov">
      <div className="kontejner pitanja__okvir">
        <h2 id="pitanja-naslov" className="pitanja__naslov">{naslov}</h2>
        <div className="pitanja__lista">
          {pitanja.map((p, i) => (
            <details key={p.pitanje} className="pitanje" open={i === 0}>
              <summary className="pitanje__naslov">
                <span>{p.pitanje}</span>
                <svg className="pitanje__ikonica" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path className="pitanje__uspravna" d="M12 5v14" />
                </svg>
              </summary>
              <p className="pitanje__odgovor">{p.odgovor}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
