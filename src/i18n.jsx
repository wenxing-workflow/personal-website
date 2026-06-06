import { createContext, useContext, useState, useCallback } from "react";

// Tiny bilingual layer. Every piece of copy is stored as { en, zh }; `t(obj)`
// returns the string for the active language. Persists the choice in localStorage.
const LangContext = createContext({ lang: "en", setLang: () => {}, t: (o) => o });

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => localStorage.getItem("lang") || "en");

  const setLang = useCallback((l) => {
    setLangState(l);
    localStorage.setItem("lang", l);
    document.documentElement.lang = l === "zh" ? "zh-CN" : "en";
  }, []);

  const t = useCallback(
    (value) => {
      if (value == null) return "";
      if (typeof value === "string") return value;
      return value[lang] ?? value.en ?? "";
    },
    [lang]
  );

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

// Top-right EN | 中 toggle.
export function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-toggle">
      <button
        className={lang === "en" ? "active" : ""}
        onClick={() => setLang("en")}
        aria-label="English"
      >
        EN
      </button>
      <span className="lang-sep">｜</span>
      <button
        className={lang === "zh" ? "active" : ""}
        onClick={() => setLang("zh")}
        aria-label="中文"
      >
        中
      </button>
    </div>
  );
}
