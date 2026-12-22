import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Reveal from "./Reveal.jsx";
import { MAIN_WHATSAPP } from "../config.js";
const S = [
  ["ඔබේ විභාගය තෝරන්න", <>පහත ලැයිස්තුවෙන් ඔබ මුහුණ දෙන තරග විභාගය සොයාගන්න.</>],
  ["WhatsApp කරන්න", <><b>නම, ලිපිනය සහ පන්ති කේතය</b> (උදා: SLAS) <b>{MAIN_WHATSAPP}</b> අංකයට එවන්න.</>],
  ["නොමිලේ සම්මන්ත්‍රණය", <>ආරම්භක සම්මන්ත්‍රණයට Zoom හරහා නොමිලේ එක්වන්න.</>],
  ["සජීවී පන්ති", <>සියලු දෙනා එකට සජීවීව ඉගෙන ගන්න, ප්‍රශ්න පත්‍ර කරන්න, LMS හරහා පාඩම් නැවත බලන්න.</>],
];
export default function HowItWorks() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 50%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  return (
    <section id="how" style={{ background: "linear-gradient(180deg,transparent,rgba(122,12,30,.25),transparent)" }}>
      <div className="container center">
        <Reveal><span className="badge"><i />පන්තියට එක්වන ආකාරය</span></Reveal>
        <Reveal delay={.1}><h2 className="title">පියවර <span className="grad">4ක් පමණයි</span></h2></Reveal>
        <div className="steps" ref={ref}>
          <div className="rail"><motion.div className="rail-fill" style={{ scaleX }} /></div>
          {S.map(([t, d], i) => (
            <motion.div key={i} className="step" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .7, delay: i * .12 }}>
              <motion.span className="num" initial={{ scale: 0, rotate: -90 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 220, damping: 14, delay: i * .12 }}>{i + 1}</motion.span>
              <h3>{t}</h3><p>{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
