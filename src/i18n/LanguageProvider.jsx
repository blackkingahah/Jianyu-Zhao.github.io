import React, { useCallback, useEffect, useMemo, useState } from "react";
import { site } from "../siteConfig";
import { LanguageContext } from "./LanguageContext";

const STORAGE_KEY = "site-language";

function readInitialLanguage() {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "zh" ? "zh" : "en";
  } catch {
    return "en";
  }
}

export default function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLanguage);

  const setLang = useCallback((nextLang) => {
    const normalized = nextLang === "zh" ? "zh" : "en";
    setLangState(normalized);
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch {
      // Ignore storage failures in restricted browser modes.
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "zh" ? "en" : "zh");
  }, [lang, setLang]);

  useEffect(() => {
    const isZh = lang === "zh";
    document.documentElement.lang = isZh ? "zh-CN" : (site.language || "en");
    document.documentElement.dataset.lang = lang;
    document.title = isZh ? "赵健宇 · 学术主页" : (site.title || "Jianyu Zhao · Academic");
  }, [lang]);

  const value = useMemo(() => ({
    lang,
    isZh: lang === "zh",
    setLang,
    toggleLang,
  }), [lang, setLang, toggleLang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
