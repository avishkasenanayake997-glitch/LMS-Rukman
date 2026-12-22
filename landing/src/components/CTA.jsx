import { motion } from "framer-motion";
import Reveal from "./Reveal.jsx";
import Magnetic from "./Magnetic.jsx";
import Icon from "./Icon.jsx";
import { MAIN_WHATSAPP, waLink, telLink } from "../config.js";
import { useLang } from "../i18n.jsx";
export default function CTA() {
  const { lang, t } = useLang();
  return (
    <section id="contact" style={{ paddingTop: 40 }}>
      <div className="container">
        <Reveal>
          <div className="cta-box">
            {[300, 520, 740].map((s, i) => (
              <motion.span key={s} className="pulse" style={{ width: s, height: s, marginLeft: -s / 2, marginTop: -s / 2 }}
                animate={{ scale: [1, 1.12, 1], opacity: [.8, .2, .8] }} transition={{ duration: 5, repeat: Infinity, delay: i * .7 }} />
            ))}
            <span className="badge"><i />{t("ලියාපදිංචි වීම සඳහා", "To register")}</span>
            <h2 className="title" style={{ margin: "16px 0 6px" }}>{t("නම, ලිපිනය සහ පන්ති කේතය WhatsApp කරන්න", "WhatsApp your name, address and class code")}</h2>
            <a href={telLink(MAIN_WHATSAPP)} className="bignum">{MAIN_WHATSAPP}</a>
            <Magnetic><a href={waLink(undefined, undefined, lang)} target="_blank" rel="noopener" className="btn btn-wa" style={{ fontSize: 17, padding: "16px 30px" }}><Icon name="wa" size={22} />{t("දැන්ම WhatsApp කරන්න", "WhatsApp us now")}</a></Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
