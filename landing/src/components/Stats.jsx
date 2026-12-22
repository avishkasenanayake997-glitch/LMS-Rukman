import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import Reveal from "./Reveal.jsx";
import { EXAMS, LECTURERS, RESULTS } from "../data.js";
function Count({ to, suffix = "" }) {
  const ref = useRef(null), inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease: "easeOut", onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; } });
    return () => c.stop();
  }, [inView]);
  return <b ref={ref} className="grad">0{suffix}</b>;
}
export default function Stats() {
  const S = [[RESULTS.length, "+", "දිවයිනේ ප්‍රථමයින්"], [Math.max(...RESULTS.map((r) => r.iq)), "%", "ඉහළම IQ ලකුණ"], [EXAMS.length, "", "තරග විභාග වර්ග"], [Object.keys(LECTURERS).length, "", "කථිකාචාර්යවරු"]];
  return (
    <div className="stats">
      <div className="container row">
        {S.map(([n, s, l], i) => <Reveal key={l} delay={i * .1} className="stat"><Count to={n} suffix={s} /><span>{l}</span></Reveal>)}
      </div>
    </div>
  );
}
