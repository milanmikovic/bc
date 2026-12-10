import { useEffect, useState } from 'react';

// Zajedničko za cene: koristi se na kartici edukacije i na stranici paketa.
export const evra = (iznos) => `€${iznos}`;

// Akcija važi ako nema datuma ili ako taj dan još nije prošao
export function akcijaVazi(akcija, danas = new Date()) {
  if (!akcija) return false;
  if (!akcija.vaziDo) return true;
  return danas <= new Date(`${akcija.vaziDo}T23:59:59`);
}

const meseci = ['januara', 'februara', 'marta', 'aprila', 'maja', 'juna', 'jula', 'avgusta', 'septembra', 'oktobra', 'novembra', 'decembra'];

// "2026-12-15" -> "15. decembra"
export function datumSrpski(iso) {
  const [, m, d] = iso.split('-');
  return `${Number(d)}. ${meseci[Number(m) - 1]}`;
}

// Pri build-u računamo na osnovu datuma build-a, a u browseru proveravamo ponovo
export function useAkcija(akcija) {
  const [aktivna, setAktivna] = useState(() => akcijaVazi(akcija));
  useEffect(() => setAktivna(akcijaVazi(akcija)), [akcija]);
  return aktivna;
}
