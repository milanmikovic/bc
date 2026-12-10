import Kvacica from '../components/Kvacica.jsx';

// "Šta dobijaš": bela kartica sa onim što je uključeno + tamna kartica sa bonusima
export default function PaketUkljuceno({ ukljuceno, bonusNaslov, bonusi }) {
  return (
    <section id="ukljuceno" className="paket-ukljuceno" aria-labelledby="ukljuceno-naslov">
      <div className="kontejner">
        <p className="nadnaslov paket-ukljuceno__nadnaslov">Uz edukaciju</p>
        <h2 id="ukljuceno-naslov">Šta dobijaš</h2>
        <div className="paket-ukljuceno__red">
          <ul className="paket-ukljuceno__lista">
            {ukljuceno.map((u) => (
              <li key={u.naslov}>
                <Kvacica />
                <div>
                  <h3>{u.naslov}</h3>
                  <p>{u.opis}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="paket-bonusi">
            <p className="nadnaslov paket-bonusi__nadnaslov">Bonus</p>
            <h3>{bonusNaslov}</h3>
            <ul>
              {bonusi.map((b) => (
                <li key={b}>
                  <Kvacica />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
