import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import { LECTURERS } from "../data.js";
import { useLang } from "../i18n.jsx";
export default function Lecturers() {
  const { t, tx } = useLang();
  const L = Object.values(LECTURERS);
  return (
    <section id="lecturers">
      <div className="container center">
        <Reveal><span className="badge"><i />{t("අපේ කථිකාචාර්ය මඩුල්ල", "Our teaching panel")}</span></Reveal>
        <Reveal delay={.1}><h2 className="title">{t(<>පළපුරුදු <span className="grad">කථිකාචාර්යවරු</span></>, <>Experienced <span className="grad">lecturers</span></>)}</h2></Reveal>
        <div className="cards c4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
          {L.map((l, i) => (
            <Reveal key={l.name.si} delay={i * .08}>
              <Tilt className="card lect" max={7}>
                <div className="photo">{l.photo ? <img src={l.photo} alt={tx(l.name)} loading="lazy" /> : <div className="ph">{tx(l.name)[0]}</div>}</div>
                <span className="subj">{tx(l.subject)}</span>
                <h3><small>{tx(l.title)}</small>{tx(l.name)}</h3>
                {l.quals.length > 0 && <ul>{l.quals.map((q) => <li key={q}>{q}</li>)}</ul>}
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
