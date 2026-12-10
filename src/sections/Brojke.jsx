import { brojke } from '../data/brojke.js';
import './Brojke.css';

export default function Brojke() {
  return (
    <section id="brojke" className="brojke" aria-label="BC Akademija u brojkama">
      <ul className="kontejner brojke__lista">
        {brojke.map(({ broj, tekst }) => (
          <li key={tekst} className="brojke__stavka">
            <span className="brojke__broj">{broj}</span>
            <span className="brojke__tekst">{tekst}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
