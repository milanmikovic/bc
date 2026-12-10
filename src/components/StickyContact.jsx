import { useEffect, useState } from 'react';
import './StickyContact.css';

// Plutajuće dugme "Javi nam se" (samo na telefonu): glatko skroluje do kontakta,
// gde su obe instruktorke, pa posetilac bira kome piše.
// cilj: id sekcije sa kontaktom. Dugme se ne prikazuje dok je na ekranu vrh stranice ili cilj.
export default function StickyContact({ cilj }) {
  const sakrijKod = ['top', cilj];
  const [vidljivo, setVidljivo] = useState(false);

  useEffect(() => {
    const sekcije = sakrijKod.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sekcije.length || !('IntersectionObserver' in window)) return;

    // Na početku je vrh stranice na ekranu, pa dugme ne prikazujemo
    const naEkranu = new Set([sekcije[0]]);
    const posmatrac = new IntersectionObserver((unosi) => {
      for (const u of unosi) {
        if (u.isIntersecting) naEkranu.add(u.target);
        else naEkranu.delete(u.target);
      }
      setVidljivo(naEkranu.size === 0);
    });
    sekcije.forEach((s) => posmatrac.observe(s));
    return () => posmatrac.disconnect();
  }, [cilj]);

  return (
    <a
      href={`#${cilj}`}
      className={`plutajuce${vidljivo ? ' plutajuce--vidljivo' : ''}`}
      tabIndex={vidljivo ? 0 : -1}
      aria-hidden={!vidljivo}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12z" />
      </svg>
      Javi nam se
    </a>
  );
}
