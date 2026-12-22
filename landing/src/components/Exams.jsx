import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import { EXAMS } from "../data.js";
import { waLink } from "../config.js";
export default function Exams() {
  return (
    <section id="exams" style={{ paddingTop: 40 }}>
      <div className="container center">
        <Reveal><span className="badge"><i />අප උගන්වන විභාග</span></Reveal>
        <Reveal delay={.1}><h2 className="title">ඔබේ <span className="grad">විභාගය</span> තෝරන්න</h2></Reveal>
        <div className="cards c3" style={{ textAlign: "left" }}>
          {EXAMS.map((e, i) => (
            <Reveal key={e.code} delay={(i % 3) * .08}>
              <Tilt className="card exam" max={6}>
                <span className="ic">{e.code}</span>
                <div><h3>{e.si}</h3><span>{e.en}</span></div>
                <a className="st flag green" href={e.open ? "#batches" : waLink(e.code, e.whatsapp)} target={e.open ? undefined : "_blank"} rel="noopener">{e.open ? "විවෘතයි" : "විමසන්න"}</a>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
