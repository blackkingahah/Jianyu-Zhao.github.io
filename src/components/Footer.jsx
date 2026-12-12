import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import "../css/Footer.css";
import { site } from "../siteConfig";
import { useLanguage } from "../i18n/LanguageContext";
import { zhUi } from "../i18n/zhContent";

export default function Footer() {
  const { isZh } = useLanguage();
  const year = new Date().getFullYear();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateBackToTopVisibility = () => setShowBackToTop(window.scrollY > 200);

    updateBackToTopVisibility();
    window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateBackToTopVisibility);
  }, []);

  return (
    <footer className="site-footer">
      <div className="site-footer-content">
        <p>{isZh ? zhUi.footerCopyright(year) : `© ${year} ${site.copyrightName}.`}</p>
        <button
          className={`back-to-top${showBackToTop ? " is-visible" : ""}`}
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={isZh ? zhUi.backToTop : "Back to top"}
          aria-hidden={!showBackToTop}
          tabIndex={showBackToTop ? 0 : -1}
          title={isZh ? zhUi.backToTop : "Back to top"}
        >
          <ArrowUp size={19} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
