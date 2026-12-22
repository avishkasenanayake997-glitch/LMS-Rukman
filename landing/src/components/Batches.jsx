import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import Icon from "./Icon.jsx";
import { EXAMS, LECTURERS, siDate } from "../data.js";
import { LINKS, waLink, MAIN_WHATSAPP } from "../config.js";

function When({ label, s }) {
  const d = siDate(s);
  return (
    <div className="when">
      <div className="datebox">{d ? <><small>{d.month}</small><b>{d.day}</b></> : <><small>දිනය</small><b>…</b></>}</div>
      <div><span>{label}</span><strong>{d ? `${d.weekday} · ${d.time}` : "ළඟදීම දැනුම් දෙනු ලැබේ"}</strong></div>
    </div>
  );
}

export default function Batches() {
  const open = EXAMS.filter((e) => e.open);
  return (
    <section id="batches">
      <div className="container center">
        <Reveal><span className="badge"><i />ලියාපදිංචිය විවෘතයි</span></Reveal>
        <Reveal delay={.1}><h2 className="title">ඉදිරියට එන <span className="grad">පන්ති</span></h2></Reveal>
        <Reveal delay={.2}><p className="sub">ඔබේ විභාගය තෝරා, WhatsApp හරහා නම, ලිපිනය සහ පන්ති කේතය එවන්න. හැම පන්තියක්ම නොමිලේ ආරම්භක සම්මන්ත්‍රණයකින් ආරම්භ වේ.</p></Reveal>
        <div className="cards c2" style={{ textAlign: "left" }}>
          {open.map((e, i) => (
            <Reveal key={e.code} delay={(i % 2) * .12}>
              <Tilt className="card batch" max={4}>
                <div className="bhead">
                  <span className="code">{e.code}</span>
                  <small>{e.en}</small>
                  <h3>{e.si}</h3>
                  <span className="yr">{e.sub} · {e.year}</span>
                </div>
                <div className="bbody">
                  <When label="නොමිලේ ආරම්භක සම්මන්ත්‍රණය" s={e.seminar} />
                  <div className="flags">
                    <span className="flag green">✓ සම්මන්ත්‍රණය නොමිලේ</span>
                    {e.firstMonthFree && <span className="flag">පළමු මාසය නොමිලේ</span>}
                    <span className="flag blue">Zoom ඔන්ලයින්</span>
                  </div>
                  <div className="who">
                    {e.lecturers.map(([k, subj]) => { const l = LECTURERS[k]; return (
                      <div key={k}>{l.photo ? <img src={l.photo} alt="" loading="lazy" width="36" height="36" /> : <span className="ph">{l.name[0]}</span>}
                        <div><b>{l.title} {l.name}</b><span>{subj}</span></div></div>); })}
                  </div>
                  {e.extra && <div className="extra">{e.extra}</div>}
                  <div className="bbtns">
                    <a className="btn btn-wa" href={waLink(e.code, e.whatsapp || MAIN_WHATSAPP)} target="_blank" rel="noopener"><Icon name="wa" size={18} />WhatsApp ලියාපදිංචිය</a>
                    <a className="btn btn-line" href={LINKS.batches}>Enroll</a>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
