import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { nadjiRutu } from './rute.js';
import { ukljuciGlatkoSkrolovanje } from './utils/skrolovanje.js';

const root = document.getElementById('root');
// Posle build-a stranica sama kaže koja je (data-putanja), u `npm run dev` gledamo adresu
const putanja = root.dataset.putanja || window.location.pathname;
document.title = nadjiRutu(putanja).naslov;

// Posle build-a stranica već sadrži gotov HTML, pa ga React samo "oživi" (hidratacija).
// U `npm run dev` HTML-a još nema, pa React iscrta stranicu od nule.
if (root.firstElementChild) {
  hydrateRoot(root, <App putanja={putanja} />);
} else {
  createRoot(root).render(<App putanja={putanja} />);
}

ukljuciGlatkoSkrolovanje();
