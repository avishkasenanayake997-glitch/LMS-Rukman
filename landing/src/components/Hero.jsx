import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { waLink } from "../config.js";
import { RUKMAN } from "../data.js";
import Icon from "./Icon.jsx";
import Magnetic from "./Magnetic.jsx";
import { useLang } from "../i18n.jsx";

const container = { hidden: {}, show: { transition: { staggerChildren: .1, delayChildren: .25 } } };
const word = { hidden: { y: "120%" }, show: { y: 0, transition: { duration: .9, ease: [.22, 1, .36, 1] } } };
const fade = (d) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: .8, delay: d } });
const float = (d, dur = 5) => ({ animate: { y: [0, -12, 0] }, transition: { duration: dur, repeat: Infinity, ease: "easeInOut", delay: d } });

function Line({ text, grad }) {
  return (
    <motion.span className="line" variants={container} initial="hidden" animate="show">
      {text.split(" ").map((w, i) => (
        <span key={i} className="mask"><motion.span variants={word} className={"word" + (grad ? " grad" : "")}>{w}</motion.span></span>
      ))}
    </motion.span>
  );
}

export default function Hero() {
  const { lang, t, tx } = useLang();
  const name = tx(RUKMAN.name), title = tx(RUKMAN.title);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yVis = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 15 }), py = useSpring(my, { stiffness: 60, damping: 15 });
  const onMove = (e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - .5); my.set((e.clientY - r.top) / r.height - .5); };
  const ax = useTransform(px, (v) => v * 40), ay = useTransform(py, (v) => v * 40);
  const bx = useTransform(px, (v) => v * -50), by = useTransform(py, (v) => v * -30);

  return (
    <section id="top" className="hero" ref={ref} onMouseMove={onMove}>
      <motion.div style={{ y: yBg }} aria-hidden>
        <div className="grid-bg" />
        <motion.div className="blob" style={{ width: 520, height: 520, left: "-10%", top: "-8%", background: "#d7192f", opacity: .35 }} animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 9, repeat: Infinity }} />
        <motion.div className="blob" style={{ width: 440, height: 440, right: "-8%", top: "12%", background: "#ff7a00", opacity: .22 }} animate={{ scale: [1.1, 1, 1.1] }} transition={{ duration: 11, repeat: Infinity }} />
        <motion.div className="blob" style={{ width: 380, height: 380, left: "30%", bottom: "-20%", background: "#1d3fbb", opacity: .3 }} animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 13, repeat: Infinity }} />
      </motion.div>

      <div className="container">
        <div>
          <motion.span className="badge" {...fade(.1)}><i />{t("රජයේ තරග විභාග · Zoom සජීවී පන්ති", "Government competitive exams · Live Zoom classes")}</motion.span>
          <h1 key={lang}><Line text={t("රජයේ රැකියාවට", "Your success in")} /><Line text={t("ඔබේ ජයග්‍රහණය", "government service")} grad /></h1>
          <motion.p className="sub" {...fade(.8)}>
            {t(
              <>{title} {name} මහතා මෙහෙයවන SLAS, පොදු තරග විභාගය, දේශීය ආදායම් සේවය, උපාධිධාරී ගුරු ඇතුළු
              රජයේ තරග විභාග සඳහා සජීවී Zoom පන්ති. <b style={{ color: "#fff" }}>දිවයිනේ ප්‍රථමයින් බිහි කළ බුද්ධි පරීක්ෂණ පන්තිය.</b></>,
              <>Live Zoom classes led by {title} {name} for SLAS, the Combined Services Exam, Inland Revenue Service,
              Graduate Teachers and other government competitive exams. <b style={{ color: "#fff" }}>The IQ class that produced island-first rankers.</b></>
            )}
          </motion.p>
          <motion.div className="cta-row" {...fade(1)}>
            <Magnetic><a href={waLink(undefined, undefined, lang)} target="_blank" rel="noopener" className="btn btn-wa"><Icon name="wa" size={20} />{t("WhatsApp හරහා ලියාපදිංචි වන්න", "Register on WhatsApp")}</a></Magnetic>
            <a href="#batches" className="btn btn-line"><Icon name="cal" size={18} />{t("පන්ති බලන්න", "View classes")}</a>
          </motion.div>
          <motion.div className="proof" {...fade(1.2)}>
            <span className="pill"><Icon name="star" size={15} style={{ color: "#ffd60a" }} />{t("දිවයිනේ ප්‍රථමයින්", "Island-first rankers")} <b>4+</b></span>
            <span className="pill">{t("ඉහළම IQ ලකුණ", "Top IQ score")} <b>96%</b></span>
            <span className="pill"><Icon name="check" size={15} style={{ color: "#25d366" }} />{t(<>ආරම්භක සම්මන්ත්‍රණය <b>නොමිලේ</b></>, <>Introductory seminar <b>free</b></>)}</span>
          </motion.div>
        </div>

        <motion.div className="visual" style={{ y: yVis }} initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: .3, ease: [.22, 1, .36, 1] }}>
          {[0, 1].map((i) => (
            <motion.div key={i} className="ring" style={{ inset: `${i * 9}%` }} animate={{ rotate: i ? -360 : 360 }} transition={{ duration: 60 + i * 20, repeat: Infinity, ease: "linear" }} />
          ))}
          <div className="portrait"><img src={RUKMAN.photo} alt={`${title} ${name}`} width="395" height="545" fetchpriority="high" /></div>
          <motion.div className="namecard" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}>
            <small>{t(`${title} · ${RUKMAN.role}`, RUKMAN.role)}</small><strong>{name}</strong>
          </motion.div>

          <motion.div className="chip" style={{ left: "2%", top: "30%", x: ax, y: ay }}><motion.div {...float(0)}>IQ<br />96%</motion.div></motion.div>
          <motion.div className="chip" style={{ right: "4%", top: "44%", x: bx, y: by }}><motion.div {...float(.8, 6)}><Icon name="video" size={30} /><div style={{ fontSize: 10 }}>ZOOM</div></motion.div></motion.div>
          <motion.div className="burst" style={{ right: "0", top: "4%" }} animate={{ rotate: [0, 8, 0], scale: [1, 1.06, 1] }} transition={{ duration: 3, repeat: Infinity }}>{t(<>ආරම්භක<br />සම්මන්ත්‍රණය<br />නොමිලේ</>, <>Free<br />intro<br />seminar</>)}</motion.div>
          <motion.div className="glass" style={{ left: "0", bottom: "22%", x: bx, y: by }} {...float(.4, 6)}>
            <span>2017/2018</span><strong>🏆 {t("දිවයිනේ ප්‍රථමයා", "Island First")}</strong>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
