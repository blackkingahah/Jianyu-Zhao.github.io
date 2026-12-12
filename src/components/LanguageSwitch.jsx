import React from "react";
import { Globe } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { zhUi } from "../i18n/zhContent";
import "../css/LanguageSwitch.css";

const OPTIONS = [
  { id: "en", label: "EN" },
  { id: "zh", label: "中文" },
];

export default function LanguageSwitch({ variant = "header" }) {
  const { lang, isZh, setLang } = useLanguage();
  const activeIdx = lang === "zh" ? 1 : 0;

  return (
    <div
      className={`lang-switch lang-switch--${variant}`}
      role="radiogroup"
      aria-label={isZh ? zhUi.langSwitcherAria : "Language switch"}
    >
      <span className="lang-switch-icon" aria-hidden="true">
        <Globe size={variant === "intro" ? 13 : 12} strokeWidth={2} />
      </span>
      <div className="lang-switch-track">
        <span
          className="lang-switch-thumb"
          style={{ transform: `translateX(${activeIdx * 100}%)` }}
          aria-hidden="true"
        />
        {OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={lang === option.id}
            className={`lang-switch-option${lang === option.id ? " is-active" : ""}`}
            onClick={() => setLang(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
