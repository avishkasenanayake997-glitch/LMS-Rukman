import { motion } from "framer-motion";
import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import { RESULTS } from "../data.js";
function Ring({ v }) {
  const r = 50, c = 2 * Math.PI * r;
  return (
    <div className="iq">
      <svg viewBox="0 0 110 110"><circle cx="55" cy="55" r={r} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="7" />
        <motion.circle cx="55" cy="55" r={r} fill="none" stroke="url(#rg)" strokeWidth="7" strokeLinecap="round" strokeDasharray={c}
          initial={{ strokeDashoffset: c }} whileInView={{ strokeDashoffset: c * (1 - v / 100) }} viewport={{ once: true }} transition={{ duration: 1.8, ease: "easeOut" }} />
        <defs><linearGradient id="rg"><stop stopColor="#ffd60a" /><stop offset="1" stopColor="#ff7a00" /></linearGradient></defs></svg>
      <div><b className="grad">{v}%</b><small>බුද්ධි පරීක්ෂණය</small></div>
    </div>
  );
}
export default function Results() {
  return (
    <section id="results">
      <div className="container center">
        <Reveal><span className="badge"><i />ප්‍රතිඵල සහතික කළ පන්තිය</span></Reveal>
        <Reveal delay={.1}><h2 className="title">අපේ සිසුන්ගේ <span className="grad">ජයග්‍රහණ</span></h2></Reveal>
        <div className="cards c4">
          {RESULTS.filter((r) => r.ok).map((r, i) => (
            <Reveal key={r.name} delay={i * .1}>
              <Tilt className="card result" max={8}>
                <span className="yr">{r.year}</span>
                <div className="ex">{r.exam}</div>
                <div className="rank">🏆 {r.rank}</div>
                <div className="nm">{r.name}</div>
                <Ring v={r.iq} />
                {r.note && <div className="note">{r.note}</div>}
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
