import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import Reveal from "./Reveal.jsx";
import { EXAMS, LECTURERS, RESULTS } from "../data.js";
import { useLang } from "../i18n.jsx";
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
  const { t } = useLang();
  const S = [
    [RESULTS.length, "+", t("දිවයිනේ ප්‍රථමයින්", "Island-first rankers")],
    [Math.max(...RESULTS.map((r) => r.iq)), "%", t("ඉහළම IQ ලකුණ", "Top IQ score")],
    [EXAMS.length, "", t("තරග විභාග වර්ග", "Exams covered")],
    [Object.keys(LECTURERS).length, "", t("කථිකාචාර්යවරු", "Lecturers")],
  ];
  return (
    <div className="stats">
      <div className="container row">
        {S.map(([n, s, l], i) => <Reveal key={i} delay={i * .1} className="stat"><Count to={n} suffix={s} /><span>{l}</span></Reveal>)}
      </div>
    </div>
  );
}
