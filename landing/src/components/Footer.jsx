import { LINKS, PHONES, telLink } from "../config.js";
import { RUKMAN } from "../data.js";
import Icon from "./Icon.jsx";
export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="fgrid">
          <div>
            <a href="#top" className="logo" style={{ color: "#fff", marginBottom: 14 }}><b>RP</b><span>{RUKMAN.title} {RUKMAN.name}<small>{RUKMAN.role}</small></span></a>
            <ul style={{ marginTop: 14 }}>{RUKMAN.quals.map((q) => <li key={q}>{q}</li>)}</ul>
          </div>
          <div><h4>විමසීම්</h4><ul>{PHONES.map((p) => <li key={p}><a href={telLink(p)}><Icon name="phone" size={14} style={{ verticalAlign: -2, marginRight: 6 }} />{p}</a></li>)}</ul></div>
          <div><h4>පන්ති</h4><ul><li><a href="#batches">ඉදිරියට එන පන්ති</a></li><li><a href="#exams">විභාග වර්ග</a></li><li><a href={LINKS.login}>LMS වෙත ඇතුළු වන්න</a></li></ul></div>
        </div>
        <div className="copy"><span>© {new Date().getFullYear()} {RUKMAN.title} {RUKMAN.name}. සියලු හිමිකම් ඇවිරිණි.</span><span>Zoom සජීවී ඔන්ලයින් පන්ති</span></div>
      </div>
    </footer>
  );
}
