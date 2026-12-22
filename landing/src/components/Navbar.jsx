import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LINKS, waLink } from "../config.js";
import Icon from "./Icon.jsx";
import Magnetic from "./Magnetic.jsx";
import { useLang, LangSwitch } from "../i18n.jsx";

const NAV = [
  [{ si: "පන්ති", en: "Classes" }, "#batches"],
  [{ si: "ක්‍රමය", en: "How it works" }, "#how"],
  [{ si: "කථිකාචාර්යවරු", en: "Lecturers" }, "#lecturers"],
  [{ si: "ප්‍රතිඵල", en: "Results" }, "#results"],
  [{ si: "සම්බන්ධ වන්න", en: "Contact" }, "#contact"],
];
export default function Navbar() {
  const { lang, t, tx } = useLang();
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 30);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <motion.header className={"nav" + (solid ? " solid" : "")} initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .8, ease: [.22, 1, .36, 1] }}>
        <div className="container">
          <a href="#top" className="logo"><b>RP</b><span>{t("රුක්මන් පලිහපිටිය", "Rukman Palihapitiya")}<small>Attorney-at-Law · Exam Classes</small></span></a>
          <nav className="links">{NAV.map(([l, h]) => <a key={h} href={h}>{tx(l)}</a>)}</nav>
          <div className="nav-actions">
            <LangSwitch />
            <a href={LINKS.login} className="btn btn-line hide-m">{t("ඇතුළු වන්න", "Sign in")}</a>
            <Magnetic><a href={waLink(undefined, undefined, lang)} target="_blank" rel="noopener" className="btn btn-wa hide-m"><Icon name="wa" size={18} />WhatsApp</a></Magnetic>
            <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}><Icon name={open ? "x" : "menu"} size={20} /></button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {NAV.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{tx(l)}</a>)}
            <a href={LINKS.login}>{t("ඇතුළු වන්න (LMS)", "Sign in (LMS)")}</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
