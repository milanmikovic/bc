// Linkovi ka sekcijama na istoj stranici (href="#program", "#rezervacija"...):
// glatko skrolovanje do sekcije, a adresa u browseru ostaje čista, bez "#...".
// Deo posle "#" nikad ne stiže do servera, pa se ovo rešava ovde, a ne u .htaccess.
//
// Animaciju radimo sami (malo pomeranje u svakom frejmu), jer Chrome i Edge na Windowsu
// gase ugrađeno glatko skrolovanje kad su u sistemu isključeni "Animation effects".

const nadji = (href) => (href.length > 1 ? document.getElementById(decodeURIComponent(href.slice(1))) : null);

// Sporo na početku i kraju, brže u sredini
const ublazi = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

let prekiniTrenutno = null;

function animirajDo(y) {
  prekiniTrenutno?.();
  const start = window.scrollY;
  const razlika = y - start;
  if (Math.abs(razlika) < 2) return;
  // Duže putovanje traje malo duže, ali najviše 1,1 s
  const trajanje = Math.min(1100, Math.max(500, 350 + Math.abs(razlika) * 0.15));
  let pocetak = null;
  let frejm;

  // Ako posetilac sam skroluje (točkić, prst, tastatura), animacija se odmah prekida
  const prekini = () => {
    cancelAnimationFrame(frejm);
    ['wheel', 'touchstart', 'keydown'].forEach((d) => window.removeEventListener(d, prekini));
    prekiniTrenutno = null;
  };
  ['wheel', 'touchstart', 'keydown'].forEach((d) => window.addEventListener(d, prekini, { passive: true }));
  prekiniTrenutno = prekini;

  const korak = (vreme) => {
    pocetak ??= vreme;
    const t = Math.min(1, (vreme - pocetak) / trajanje);
    window.scrollTo({ top: start + razlika * ublazi(t), behavior: 'instant' });
    if (t < 1) frejm = requestAnimationFrame(korak);
    else prekini();
  };
  frejm = requestAnimationFrame(korak);
}

export function skrolujDo(href) {
  const cilj = nadji(href);
  if (!cilj) return false;
  const razmak = parseFloat(getComputedStyle(cilj).scrollMarginTop) || 0;
  const najvise = document.documentElement.scrollHeight - window.innerHeight;
  const y = Math.min(najvise, cilj.getBoundingClientRect().top + window.scrollY - razmak);
  animirajDo(Math.max(0, y));
  return true;
}

export function ukljuciGlatkoSkrolovanje() {
  document.addEventListener('click', (e) => {
    // Ctrl/Cmd/Shift klik (nova kartica i sl.) i linkovi koje je neko već obradio idu po starom
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    if (skrolujDo(link.getAttribute('href'))) e.preventDefault();
  });

  // Dolazak sa druge stranice na npr. "/#edukacije": skočimo do sekcije (bez animacije)
  // i uklonimo "#edukacije" iz adrese.
  const hash = window.location.hash;
  if (!hash) return;
  history.replaceState(null, '', window.location.pathname + window.location.search);
  const skoci = () => {
    const cilj = nadji(hash);
    if (cilj) cilj.scrollIntoView({ behavior: 'instant', block: 'start' });
    return Boolean(cilj);
  };
  // U `npm run dev` sekcija se pojavi tek kad React iscrta stranicu, pa pokušavamo dok je ne nađemo
  let pokusaji = 0;
  const probaj = () => skoci() || (pokusaji++ < 30 && requestAnimationFrame(probaj));
  probaj();
  // Kad se učitaju fontovi i slike, sekcija se malo pomeri, pa ponovimo
  window.addEventListener('load', skoci, { once: true });
}
