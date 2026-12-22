import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import { LECTURERS } from "../data.js";
export default function Lecturers() {
  const L = Object.values(LECTURERS);
  return (
    <section id="lecturers">
      <div className="container center">
        <Reveal><span className="badge"><i />අපේ කථිකාචාර්ය මඩුල්ල</span></Reveal>
        <Reveal delay={.1}><h2 className="title">පළපුරුදු <span className="grad">කථිකාචාර්යවරු</span></h2></Reveal>
        <div className="cards c4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
          {L.map((l, i) => (
            <Reveal key={l.name} delay={i * .08}>
              <Tilt className="card lect" max={7}>
                <div className="photo">{l.photo ? <img src={l.photo} alt={l.name} loading="lazy" /> : <div className="ph">{l.name[0]}</div>}</div>
                <span className="subj">{l.subject}</span>
                <h3><small>{l.title}</small>{l.name}</h3>
                {l.quals.length > 0 && <ul>{l.quals.map((q) => <li key={q}>{q}</li>)}</ul>}
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
