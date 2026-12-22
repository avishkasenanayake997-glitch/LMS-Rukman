// Sinhala / English for the landing page.
// The choice is kept in the `preferred_language` cookie, the same cookie the LMS reads,
// so the language carries over to /login and /lms (same host, cookies ignore the port).
import { createContext, useContext, useEffect, useState } from "react";

const COOKIE = "preferred_language";
const LANGS = ["si", "en"];
const DEFAULT_LANG = "si";

function readCookie() {
  const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]*)`));
  return m && LANGS.includes(m[1]) ? m[1] : DEFAULT_LANG;
}

const LangContext = createContext({ lang: DEFAULT_LANG, setLang: () => {} });

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(readCookie);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === "en"
      ? "Attorney-at-Law Rukman Palihapitiya | Government Exam Classes"
      : "නීතිඥ රුක්මන් පලිහපිටිය | රජයේ තරග විභාග පන්ති";
  }, [lang]);
  const setLang = (next) => {
    if (!LANGS.includes(next)) return;
    document.cookie = `${COOKIE}=${next}; path=/; max-age=${365 * 24 * 60 * 60}; samesite=lax`;
    setLangState(next);
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

// t("සිංහල", "English") picks by language; tx({ si, en }) does the same for data fields
// (a plain string is the same in both languages).
export function useLang() {
  const { lang, setLang } = useContext(LangContext);
  const en = lang === "en";
  const t = (si, english) => (en ? english : si);
  const tx = (v) => (v && typeof v === "object" && "si" in v ? (en ? v.en : v.si) : v);
  return { lang, setLang, t, tx };
}

export function LangSwitch({ className = "" }) {
  const { lang, setLang } = useLang();
  return (
    <div className={"lang-switch " + className} role="group" aria-label="Language">
      <button type="button" lang="si" className={lang === "si" ? "active" : ""} aria-pressed={lang === "si"} onClick={() => setLang("si")}>සිං</button>
      <button type="button" lang="en" className={lang === "en" ? "active" : ""} aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
    </div>
  );
}
