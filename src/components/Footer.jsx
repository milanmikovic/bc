import { site } from '../data/site.js';
import Logo from './Logo.jsx';
import './Footer.css';

export default function Footer({ pocetna = true }) {
  return (
    <footer className="podnozje">
      <div className="kontejner podnozje__red">
        <a
          href={pocetna ? '#top' : '/'}
          className="podnozje__logo"
          aria-label={pocetna ? 'BC Akademija, na vrh stranice' : 'BC Akademija, početna strana'}
        >
          <Logo />
        </a>
        <a href={site.mapa} target="_blank" rel="noopener" className="podnozje__adresa">
          {site.adresa.ulica}, {site.adresa.grad}
        </a>
        <p className="podnozje__tekst">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> BC Akademija
        </p>
      </div>
    </footer>
  );
}
