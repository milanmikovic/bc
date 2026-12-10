// Radovi učenica. Slike su u public/slike/radovi/ (pripremljene u AVIF, WebP i JPG, 400 i 800 px).
// ime: početak imena fajla (bez "-400.avif"), alt: opis slike za Google i čitače ekrana.
// Stavka bez imena (ime: null) prikazuje praznu površinu dok ne stigne fotografija.
const ucenica = 'rad učenice BC Akademije';

export const radovi = [
  { ime: 'manikir-nokti-badem-ljubicasti', alt: `Ljubičasti nokti u obliku badema, ${ucenica}` },
  { ime: 'manikir-nokti-badem-mlecno-beli', alt: `Mlečno beli nokti u obliku badema, ${ucenica}` },
  { ime: 'manikir-nokti-badem-narandzasti', alt: `Narandžasti nokti u obliku badema, ${ucenica}` },
  { ime: 'manikir-nokti-kocka-frenc-dizajn', alt: `Nokti u obliku kocke, bordo frenč sa dizajnom pahulja, ${ucenica}` },
  { ime: 'manikir-nokti-badem-baby-boomer', alt: `Baby boomer nokti u obliku badema, prelaz iz nude u belu, ${ucenica}` },
  { ime: 'manikir-nokti-badem-bordo', alt: `Bordo nokti u obliku badema, ${ucenica}` },
  { ime: 'manikir-kratki-nokti-bordo-nude', alt: `Kratki nokti u bordo i nude boji, ${ucenica}` },
  { ime: 'manikir-nokti-badem-crveni', alt: `Crveni nokti u obliku badema, ${ucenica}` },
];
