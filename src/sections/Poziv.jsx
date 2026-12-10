import { useEffect, useRef, useState } from 'react';
import Button from '../components/Button.jsx';
import Slika from '../components/Slika.jsx';
import './Poziv.css';

const stavke = ['želiš posao kojim ćeš se ponositi', 'želiš vremenom da razviješ svoj prepoznatljiv stil'];

// Slike polaznica sa sertifikatom, po jedna sa svakom instruktorkom (public/slike/sertifikat/, 3:4).
// Redosled ovde = redosled u klizaču. sirine: veličine fajla koje postoje za tu sliku.
const slike = [
  {
    ime: 'sertifikat-kurs-manikira-snezana-saranac',
    sirine: [300, 600],
    alt: 'Polaznica sa sertifikatom bazne obuke i instruktorka Snežana Šaranac',
  },
  {
    ime: 'sertifikat-kurs-manikira-danijela-mikovic',
    sirine: [300, 600, 900],
    alt: 'Polaznica sa sertifikatima BC Akademije i instruktorka Danijela Miković',
  },
];

const PAUZA = 5000; // koliko dugo svaka slika stoji (ms)

// Klizač bez dugmadi: slike glatko klize ulevo, u krug.
// Iza poslednje stoji kopija prve; kad stigne do nje, klizač se neprimetno vrati na početak.
// Kad sekcija nije na ekranu ili je kartica u pozadini, klizač stoji.
function Klizac() {
  const okvir = useRef(null);
  const [indeks, setIndeks] = useState(0);
  const [glatko, setGlatko] = useState(true);

  useEffect(() => {
    const el = okvir.current;
    if (!el || slike.length < 2) return;
    let tajmer = null;
    let vidljivo = false;
    const azuriraj = () => {
      const treba = vidljivo && !document.hidden;
      if (treba && !tajmer) tajmer = setInterval(() => setIndeks((i) => i + 1), PAUZA);
      if (!treba && tajmer) { clearInterval(tajmer); tajmer = null; }
    };
    const posmatrac = new IntersectionObserver(([u]) => { vidljivo = u.isIntersecting; azuriraj(); });
    posmatrac.observe(el);
    document.addEventListener('visibilitychange', azuriraj);
    return () => {
      posmatrac.disconnect();
      document.removeEventListener('visibilitychange', azuriraj);
      clearInterval(tajmer);
    };
  }, []);

  // Posle skoka na početak bez animacije, sledeće klizanje opet ide glatko
  useEffect(() => {
    if (glatko) return;
    const f = requestAnimationFrame(() => requestAnimationFrame(() => setGlatko(true)));
    return () => cancelAnimationFrame(f);
  }, [glatko]);

  const krajKlizanja = () => {
    if (indeks >= slike.length) {
      setGlatko(false);
      setIndeks(0);
    }
  };

  const kadrovi = [...slike, slike[0]];
  return (
    <div ref={okvir} className="poziv__klizac">
      <div
        className={`poziv__traka${glatko ? ' poziv__traka--glatko' : ''}`}
        style={{ transform: `translateX(${-indeks * 100}%)` }}
        onTransitionEnd={krajKlizanja}
      >
        {kadrovi.map((sl, i) => {
          const kopija = i === slike.length;
          return (
            <div key={i} className="poziv__kadar" aria-hidden={kopija || undefined}>
              <Slika
                className="poziv__slika"
                putanja={`/slike/sertifikat/${sl.ime}`}
                sirine={sl.sirine}
                sizes="(max-width: 760px) calc(100vw - 40px), 460px"
                alt={kopija ? '' : sl.alt}
                width="600"
                height="800"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Poziv() {
  return (
    <section id="prijava" className="poziv" aria-labelledby="poziv-naslov">
      <div className="kontejner poziv__red">
        <div className="poziv__tekst">
          <h2 id="poziv-naslov">Ovo je tvoj znak da <em>počneš</em>.</h2>
          <p className="poziv__uvod">
            Svakoj polaznici posvećujemo punu pažnju, zato radimo sa samo pet novih polaznica mesečno. Mesto je za
            tebe ako:
          </p>
          <ul className="poziv__stavke">
            {stavke.map((s) => (
              <li key={s}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12l5 5L20 7" />
                </svg>
                <span>{s}</span>
              </li>
            ))}
          </ul>
          <Button href="#edukacije">Rezerviši svoje mesto</Button>
        </div>

        <Klizac />
      </div>
    </section>
  );
}
