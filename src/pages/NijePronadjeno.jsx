import Button from '../components/Button.jsx';
import './NijePronadjeno.css';

const predlozi = [
  { href: '/bazni-kurs-manikira/', naslov: 'Bazni kurs manikira', opis: '3 dana uživo 1-na-1, za početnike' },
  { href: '/majstorstvo-paket/', naslov: 'Majstorstvo paket', opis: '6 dana uživo 1-na-1, sve tehnike' },
  { href: '/#kontakt', naslov: 'Kontakt', opis: 'Piši nam ili nas pozovi' },
];

// Stranica 404: prikazuje se kad adresa ne postoji (stari link, greška u kucanju).
// Build je zapisuje kao dist/404.html, a server je prikazuje preko .htaccess (ErrorDocument 404).
export default function NijePronadjeno() {
  return (
    <main>
      <section id="top" className="nije-pronadjeno" aria-labelledby="nije-pronadjeno-naslov">
        <div className="kontejner nije-pronadjeno__okvir">
          <p className="nije-pronadjeno__broj" aria-hidden="true">404</p>
          <h1 id="nije-pronadjeno-naslov">Ova stranica ne postoji</h1>
          <p className="nije-pronadjeno__opis">
            Možda je link star ili je adresa pogrešno ukucana. Sve edukacije su i dalje tu, samo na novom mestu.
          </p>
          <div className="nije-pronadjeno__dugmad">
            <Button href="/">Na početnu</Button>
            <Button href="/#edukacije" variant="sporedno">Pogledaj edukacije</Button>
          </div>

          <nav className="nije-pronadjeno__predlozi" aria-label="Možda tražiš">
            <p className="nadnaslov">Možda tražiš</p>
            <ul>
              {predlozi.map((p) => (
                <li key={p.href}>
                  <a href={p.href}>
                    <span className="nije-pronadjeno__predlog-naslov">{p.naslov}</span>
                    <span className="nije-pronadjeno__predlog-opis">{p.opis}</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </main>
  );
}
