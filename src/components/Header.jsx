import { useEffect, useId, useRef, useState } from 'react';
import { meni, site } from '../data/site.js';
import { skrolujDo } from '../utils/skrolovanje.js';
import Button from './Button.jsx';
import Logo from './Logo.jsx';
import './Header.css';

const stavke = [...meni, { href: '#kontakt', tekst: 'Kontakt' }];

// pocetna: da li smo na početnoj (tada meni skroluje do sekcija, inače vodi na početnu)
// prijava: kuda vodi dugme "Prijavi se" (na početnoj kontakt, na stranici paketa rezervacija)
export default function Header({ pocetna = true, prijava = '#kontakt' }) {
  const naPocetnu = (href) => (pocetna ? href : `/${href}`);
  const logoHref = pocetna ? '#top' : '/';
  const logoOpis = pocetna ? 'BC Akademija, na vrh stranice' : 'BC Akademija, početna strana';
  const [otvoren, setOtvoren] = useState(false);
  const meniId = useId();
  const hamburgerRef = useRef(null);
  const zatvoriRef = useRef(null);

  // Dok je meni otvoren: stranica ispod se ne skroluje, Esc ga zatvara, fokus ide na dugme za zatvaranje
  useEffect(() => {
    if (!otvoren) return;
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    zatvoriRef.current?.focus();
    const naEsc = (e) => e.key === 'Escape' && zatvori();
    document.addEventListener('keydown', naEsc);
    return () => {
      html.style.overflow = '';
      document.removeEventListener('keydown', naEsc);
    };
  }, [otvoren]);

  function zatvori() {
    setOtvoren(false);
    hamburgerRef.current?.focus({ preventScroll: true });
  }

  // Klik na stavku: zatvori meni, pa glatko skroluj do sekcije.
  // Link ka drugoj stranici (npr. "/#radovi") browser otvara sam.
  function idiNa(e, href) {
    if (!href.startsWith('#')) {
      setOtvoren(false);
      return;
    }
    e.preventDefault();
    setOtvoren(false);
    requestAnimationFrame(() => skrolujDo(href));
  }

  return (
    <header className="zaglavlje">
      <div className="kontejner zaglavlje__red">
        <a href={logoHref} className="zaglavlje__logo" aria-label={logoOpis}>
          <Logo />
        </a>

        <nav className="zaglavlje__meni" aria-label="Glavni meni">
          {meni.map((s) => (
            <a key={s.href} href={naPocetnu(s.href)} className="zaglavlje__link">{s.tekst}</a>
          ))}
          <Button href={prijava} size="malo">Prijavi se</Button>
        </nav>

        <div className="zaglavlje__mobilno">
          <Button href={prijava} size="malo">Prijavi se</Button>
          <button
            ref={hamburgerRef}
            type="button"
            className="ikonica-dugme"
            aria-label="Otvori meni"
            aria-expanded={otvoren}
            aria-controls={meniId}
            onClick={() => setOtvoren(true)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </div>

      <div
        id={meniId}
        className={`mobilni-meni${otvoren ? ' mobilni-meni--otvoren' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Meni"
        inert={!otvoren}
      >
        <div className="kontejner mobilni-meni__vrh">
          <a href={logoHref} className="zaglavlje__logo" aria-label={logoOpis} onClick={(e) => idiNa(e, logoHref)}>
            <Logo />
          </a>
          <button ref={zatvoriRef} type="button" className="ikonica-dugme" aria-label="Zatvori meni" onClick={zatvori}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="kontejner mobilni-meni__stavke" aria-label="Meni">
          {stavke.map((s, i) => (
            <a
              key={s.href}
              href={naPocetnu(s.href)}
              className="mobilni-meni__link"
              style={{ '--i': i }}
              onClick={(e) => idiNa(e, naPocetnu(s.href))}
            >
              {s.tekst}
            </a>
          ))}
        </nav>

        <div className="kontejner mobilni-meni__dno">
          <Button href={prijava} full onClick={(e) => idiNa(e, prijava)}>Prijavi se na edukaciju</Button>
          <a href={site.instagram} target="_blank" rel="noopener" className="mobilni-meni__instagram">
            @bc.akademija.srbija
          </a>
        </div>
      </div>
    </header>
  );
}
