import { LINKS, PHONES, telLink } from "../config.js";
import { RUKMAN } from "../data.js";
import Icon from "./Icon.jsx";
import { useLang } from "../i18n.jsx";
export default function Footer() {
  const { t, tx } = useLang();
  const name = `${tx(RUKMAN.title)} ${tx(RUKMAN.name)}`;
  return (
    <footer>
      <div className="container">
        <div className="fgrid">
          <div>
            <a href="#top" className="logo" style={{ color: "#fff", marginBottom: 14 }}><b>RP</b><span>{tx(RUKMAN.name)}<small>{RUKMAN.role}</small></span></a>
            <ul style={{ marginTop: 14 }}>{RUKMAN.quals.map((q) => <li key={q}>{q}</li>)}</ul>
          </div>
          <div><h4>{t("විමසීම්", "Enquiries")}</h4><ul>{PHONES.map((p) => <li key={p}><a href={telLink(p)}><Icon name="phone" size={14} style={{ verticalAlign: -2, marginRight: 6 }} />{p}</a></li>)}</ul></div>
          <div><h4>{t("පන්ති", "Classes")}</h4><ul><li><a href="#batches">{t("ඉදිරියට එන පන්ති", "Upcoming classes")}</a></li><li><a href="#exams">{t("විභාග වර්ග", "Exams")}</a></li><li><a href={LINKS.login}>{t("LMS වෙත ඇතුළු වන්න", "Sign in to the LMS")}</a></li></ul></div>
        </div>
        <div className="copy"><span>© {new Date().getFullYear()} {name}. {t("සියලු හිමිකම් ඇවිරිණි.", "All rights reserved.")}</span><span>{t("Zoom සජීවී ඔන්ලයින් පන්ති", "Live online classes on Zoom")}</span></div>
      </div>
    </footer>
  );
}
