import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LINKS, waLink } from "../config.js";
import Icon from "./Icon.jsx";
import Magnetic from "./Magnetic.jsx";

const NAV = [["පන්ති", "#batches"], ["ක්‍රමය", "#how"], ["කථිකාචාර්යවරු", "#lecturers"], ["ප්‍රතිඵල", "#results"], ["සම්බන්ධ වන්න", "#contact"]];
export default function Navbar() {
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
          <a href="#top" className="logo"><b>RP</b><span>රුක්මන් පලිහපිටිය<small>Attorney-at-Law · Exam Classes</small></span></a>
          <nav className="links">{NAV.map(([t, h]) => <a key={t} href={h}>{t}</a>)}</nav>
          <div className="nav-actions">
            <a href={LINKS.login} className="btn btn-line hide-m">ඇතුළු වන්න</a>
            <Magnetic><a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa hide-m"><Icon name="wa" size={18} />WhatsApp</a></Magnetic>
            <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}><Icon name={open ? "x" : "menu"} size={20} /></button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {NAV.map(([t, h]) => <a key={t} href={h} onClick={() => setOpen(false)}>{t}</a>)}
            <a href={LINKS.login}>ඇතුළු වන්න (LMS)</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
