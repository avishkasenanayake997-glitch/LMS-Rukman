import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import { EXAMS } from "../data.js";
import { waLink } from "../config.js";
import { useLang } from "../i18n.jsx";
export default function Exams() {
  const { lang, t } = useLang();
  return (
    <section id="exams" style={{ paddingTop: 40 }}>
      <div className="container center">
        <Reveal><span className="badge"><i />{t("අප උගන්වන විභාග", "Exams we teach")}</span></Reveal>
        <Reveal delay={.1}><h2 className="title">{t(<>ඔබේ <span className="grad">විභාගය</span> තෝරන්න</>, <>Choose your <span className="grad">exam</span></>)}</h2></Reveal>
        <div className="cards c3" style={{ textAlign: "left" }}>
          {EXAMS.map((e, i) => (
            <Reveal key={e.code} delay={(i % 3) * .08}>
              <Tilt className="card exam" max={6}>
                <span className="ic">{e.code}</span>
                <div><h3>{t(e.si, e.en)}</h3>{lang === "si" && <span>{e.en}</span>}</div>
                <a className="st flag green" href={e.open ? "#batches" : waLink(e.code, e.whatsapp, lang)} target={e.open ? undefined : "_blank"} rel="noopener">{e.open ? t("විවෘතයි", "Open") : t("විමසන්න", "Enquire")}</a>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
