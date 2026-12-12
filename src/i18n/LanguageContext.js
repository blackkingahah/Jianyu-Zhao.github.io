import { createContext, useContext } from "react";

export const LanguageContext = createContext({
  lang: "en",
  isZh: false,
  setLang: () => {},
  toggleLang: () => {},
});

export function useLanguage() {
  return useContext(LanguageContext);
}
