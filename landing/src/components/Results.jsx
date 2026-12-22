import { motion } from "framer-motion";
import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import { RESULTS } from "../data.js";
import { useLang } from "../i18n.jsx";
function Ring({ v }) {
  const { t } = useLang();
  const r = 50, c = 2 * Math.PI * r;
  return (
    <div className="iq">
      <svg viewBox="0 0 110 110"><circle cx="55" cy="55" r={r} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="7" />
        <motion.circle cx="55" cy="55" r={r} fill="none" stroke="url(#rg)" strokeWidth="7" strokeLinecap="round" strokeDasharray={c}
          initial={{ strokeDashoffset: c }} whileInView={{ strokeDashoffset: c * (1 - v / 100) }} viewport={{ once: true }} transition={{ duration: 1.8, ease: "easeOut" }} />
        <defs><linearGradient id="rg"><stop stopColor="#ffd60a" /><stop offset="1" stopColor="#ff7a00" /></linearGradient></defs></svg>
      <div><b className="grad">{v}%</b><small>{t("බුද්ධි පරීක්ෂණය", "IQ test")}</small></div>
    </div>
  );
}
export default function Results() {
  const { t, tx } = useLang();
  return (
    <section id="results">
      <div className="container center">
        <Reveal><span className="badge"><i />{t("ප්‍රතිඵල සහතික කළ පන්තිය", "Proven results")}</span></Reveal>
        <Reveal delay={.1}><h2 className="title">{t(<>අපේ සිසුන්ගේ <span className="grad">ජයග්‍රහණ</span></>, <>Our students' <span className="grad">achievements</span></>)}</h2></Reveal>
        <div className="cards c4">
          {RESULTS.filter((r) => r.ok).map((r, i) => (
            <Reveal key={r.name.si} delay={i * .1}>
              <Tilt className="card result" max={8}>
                <span className="yr">{r.year}</span>
                <div className="ex">{tx(r.exam)}</div>
                <div className="rank">🏆 {tx(r.rank)}</div>
                <div className="nm">{tx(r.name)}</div>
                <Ring v={r.iq} />
                {r.note && <div className="note">{tx(r.note)}</div>}
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
