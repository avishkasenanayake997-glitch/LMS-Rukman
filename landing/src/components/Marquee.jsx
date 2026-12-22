import { EXAMS } from "../data.js";
import { useLang } from "../i18n.jsx";
export default function Marquee() {
  const { t } = useLang();
  const T = [...EXAMS, ...EXAMS];
  return (
    <div className="marquee" aria-hidden>
      <div className="track">{T.map((e, i) => <span className="tag" key={i}><b>{e.code}</b>{t(e.si, e.en)}</span>)}</div>
    </div>
  );
}
