import { datumSrpski, evra, useAkcija } from '../utils/akcija.js';

// Velika cena na vrhu stranice paketa.
// Akcija: nova cena + precrtana stara. Paket sa vrednošću: cena + precrtana ukupna vrednost.
export default function PaketCena({ paket, napomena }) {
  const { cena, akcija, vrednost } = paket;
  const aktivna = useAkcija(akcija);
  const precrtano = aktivna ? cena : vrednost;
  return (
    <div className="paket-cena">
      <p className="paket-cena__iznos">
        {evra(aktivna ? akcija.cena : cena)}
        {precrtano && (
          <s className="paket-cena__stara">
            <span className="sr-only">{aktivna ? 'umesto ' : 'vrednost '}</span>
            {evra(precrtano)}
          </s>
        )}
      </p>
      <p className="paket-cena__napomena">
        {aktivna && akcija.vaziDo ? `Akcijska cena važi do ${datumSrpski(akcija.vaziDo)}` : napomena}
      </p>
    </div>
  );
}
