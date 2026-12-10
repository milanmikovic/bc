import { useEffect, useRef } from 'react';
import Button from '../components/Button.jsx';
import { site } from '../data/site.js';
import './Hero.css';

export default function Hero() {
  const video = useRef(null);

  // Snimak bez zvuka, vrti se u krug. Učitava se i kreće tek kad se približi ekranu
  // (na telefonu je ispod prvog ekrana, pa ne troši internet ako posetilac ne skroluje),
  // a kad nije na ekranu, pauzira se (štedi bateriju).
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    const pusti = () => v.play().catch(() => {});
    if (!('IntersectionObserver' in window)) return void pusti();
    const posmatrac = new IntersectionObserver(([u]) => (u.isIntersecting ? pusti() : v.pause()), {
      rootMargin: '300px 0px',
    });
    posmatrac.observe(v);
    return () => posmatrac.disconnect();
  }, []);

  return (
    <section id="top" className="hero">
      <div className="kontejner hero__red">
        <div className="hero__tekst">
          {/* H1 nosi frazu za Google; izgleda kao mali nadnaslov */}
          <h1 className="hero__h1 nadnaslov">Kurs manikira · Novi Sad</h1>
          <p className="hero__slogan">
            Tvoj početak.
            <br />
            <em>Tvoje znanje.</em>
            <br />
            Tvoj potpis.
          </p>
          <p className="hero__opis">
            Postani slobodna i nauči da radiš posao koji voliš, uz 1-na-1 edukacije sa instruktorkama koje svakog
            dana rade u salonu.
          </p>
          <div className="hero__dugmad">
            <Button href="#edukacije">Pogledaj edukacije</Button>
            <Button href={site.instagramPoruka} variant="sporedno">Pitaj nas na Instagramu</Button>
          </div>
        </div>

        <div className="hero__slika-okvir">
          {/* Snimak je u public/video/: hero.mp4 (4:5, bez zvuka) i hero-poster.webp (prvi kadar, vidi se dok se snimak učitava) */}
          <video
            ref={video}
            className="hero__slika"
            src="/video/hero.mp4"
            poster="/video/hero-poster.webp"
            width="576"
            height="720"
            muted
            loop
            playsInline
            preload="none"
            disablePictureInPicture
            disableRemotePlayback
            aria-label="Edukacija u BC Akademiji: učionica, rad 1-na-1 sa instruktorkom i sertifikat"
          />
          <p className="hero__bedz">
            <span className="hero__bedz-tacka" aria-hidden="true" />
            <span>
              <strong>5 mesta</strong> svakog meseca
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
