import './Koraci.css';

// "Kako izgleda prijava": tri koraka i garancija, na tamnoj pozadini.
export default function Koraci({ koraci, garancija }) {
  return (
    <section id="koraci" className="koraci" aria-labelledby="koraci-naslov">
      <div className="kontejner">
        <p className="nadnaslov koraci__nadnaslov">Prijava</p>
        <h2 id="koraci-naslov">Kako izgleda prijava</h2>
        <ol className="koraci__lista">
          {koraci.map((k, i) => (
            <li key={k.naslov} className="korak">
              <span className="korak__broj" aria-hidden="true">{i + 1}</span>
              <h3 className="korak__naslov">{k.naslov}</h3>
              <p className="korak__opis">{k.opis}</p>
            </li>
          ))}
        </ol>
        {garancija && (
          <div className="garancija">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <div>
              <p className="garancija__naslov">Garancija prvog dana</p>
              <p className="garancija__tekst">{garancija}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
