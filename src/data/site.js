// Osnovni podaci sajta. Ovde se menjaju telefoni, linkovi i datum akcije.
export const site = {
  ime: 'BC Akademija',
  domen: 'https://bcakademija.com',
  instagram: 'https://www.instagram.com/bc.akademija.srbija/',
  instagramPoruka: 'https://ig.me/m/bc.akademija.srbija',
  adresa: { ulica: 'Kraljevića Marka 28', grad: 'Novi Sad' },
  mapa: 'https://www.google.com/maps/search/?api=1&query=Kraljevi%C4%87a+Marka+28%2C+Novi+Sad',
};

export const instruktorke = [
  {
    ime: 'Snežana Šaranac',
    telefonPrikaz: '+381 69 4070 112',
    telefon: '+381694070112',
    instagram: 'https://www.instagram.com/bc.akademija.srbija/',
  },
  {
    ime: 'Danijela Miković',
    telefonPrikaz: '+381 63 7048 840',
    telefon: '+381637048840',
    instagram: 'https://www.instagram.com/beauty.codens/',
  },
];

export const whatsapp = (telefon, poruka) =>
  `https://wa.me/${telefon.replace('+', '')}${poruka ? `?text=${encodeURIComponent(poruka)}` : ''}`;
export const viber = (telefon) => `viber://chat?number=${encodeURIComponent(telefon)}`;

// Stavke menija, redom kao sekcije na stranici
export const meni = [
  { href: '#radovi', tekst: 'Radovi' },
  { href: '#o-nama', tekst: 'O nama' },
  { href: '#edukacije', tekst: 'Edukacije' },
  { href: '#pitanja', tekst: 'Pitanja' },
];
