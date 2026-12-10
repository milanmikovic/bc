import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import { nadjiRutu } from './rute.js';
import './styles/fonts.js';
import './styles/tokens.css';
import './styles/global.css';

// Zajednički okvir svih stranica: zaglavlje, sadržaj stranice, podnožje.
// Spisak stranica je u src/rute.js.
export default function App({ putanja }) {
  const ruta = nadjiRutu(putanja);
  const pocetna = ruta.putanja === '/';
  return (
    <>
      <Header pocetna={pocetna} prijava={ruta.prijava} />
      <ruta.Stranica />
      <Footer pocetna={pocetna} />
    </>
  );
}
