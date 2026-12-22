import { EXAMS } from "../data.js";
export default function Marquee() {
  const T = [...EXAMS, ...EXAMS];
  return (
    <div className="marquee" aria-hidden>
      <div className="track">{T.map((e, i) => <span className="tag" key={i}><b>{e.code}</b>{e.si}</span>)}</div>
    </div>
  );
}
