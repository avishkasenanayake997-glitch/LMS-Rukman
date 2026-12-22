import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import Icon from "./Icon.jsx";
import { EXAMS, LECTURERS, formatDate } from "../data.js";
import { useLang } from "../i18n.jsx";
import { LINKS, waLink, MAIN_WHATSAPP } from "../config.js";

function When({ label, s }) {
  const { lang, t } = useLang();
  const d = formatDate(s, lang);
  return (
    <div className="when">
      <div className="datebox">{d ? <><small>{d.month}</small><b>{d.day}</b></> : <><small>{t("දිනය", "Date")}</small><b>…</b></>}</div>
      <div><span>{label}</span><strong>{d ? `${d.weekday} · ${d.time}` : t("ළඟදීම දැනුම් දෙනු ලැබේ", "To be announced soon")}</strong></div>
    </div>
  );
}

export default function Batches() {
  const { lang, t, tx } = useLang();
  const open = EXAMS.filter((e) => e.open);
  return (
    <section id="batches">
      <div className="container center">
        <Reveal><span className="badge"><i />{t("ලියාපදිංචිය විවෘතයි", "Registration open")}</span></Reveal>
        <Reveal delay={.1}><h2 className="title">{t(<>ඉදිරියට එන <span className="grad">පන්ති</span></>, <>Upcoming <span className="grad">classes</span></>)}</h2></Reveal>
        <Reveal delay={.2}><p className="sub">{t("ඔබේ විභාගය තෝරා, WhatsApp හරහා නම, ලිපිනය සහ පන්ති කේතය එවන්න. හැම පන්තියක්ම නොමිලේ ආරම්භක සම්මන්ත්‍රණයකින් ආරම්භ වේ.", "Choose your exam and send your name, address and class code on WhatsApp. Every class starts with a free introductory seminar.")}</p></Reveal>
        <div className="cards c2" style={{ textAlign: "left" }}>
          {open.map((e, i) => (
            <Reveal key={e.code} delay={(i % 2) * .12}>
              <Tilt className="card batch" max={4}>
                <div className="bhead">
                  <span className="code">{e.code}</span>
                  {lang === "si" && <small>{e.en}</small>}
                  <h3>{t(e.si, e.en)}</h3>
                  <span className="yr">{tx(e.sub)} · {e.year}</span>
                </div>
                <div className="bbody">
                  <When label={t("නොමිලේ ආරම්භක සම්මන්ත්‍රණය", "Free introductory seminar")} s={e.seminar} />
                  <div className="flags">
                    <span className="flag green">✓ {t("සම්මන්ත්‍රණය නොමිලේ", "Free seminar")}</span>
                    {e.firstMonthFree && <span className="flag">{t("පළමු මාසය නොමිලේ", "First month free")}</span>}
                    <span className="flag blue">{t("Zoom ඔන්ලයින්", "Online on Zoom")}</span>
                  </div>
                  <div className="who">
                    {e.lecturers.map(([k, subj]) => { const l = LECTURERS[k]; return (
                      <div key={k}>{l.photo ? <img src={l.photo} alt="" loading="lazy" width="36" height="36" /> : <span className="ph">{tx(l.name)[0]}</span>}
                        <div><b>{tx(l.title)} {tx(l.name)}</b><span>{tx(subj)}</span></div></div>); })}
                  </div>
                  {e.extra && <div className="extra">{tx(e.extra)}</div>}
                  <div className="bbtns">
                    <a className="btn btn-wa" href={waLink(e.code, e.whatsapp || MAIN_WHATSAPP, lang)} target="_blank" rel="noopener"><Icon name="wa" size={18} />{t("WhatsApp ලියාපදිංචිය", "Register on WhatsApp")}</a>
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
