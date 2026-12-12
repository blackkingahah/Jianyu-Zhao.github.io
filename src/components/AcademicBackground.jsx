import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { education as baseEducation, awards as baseAwards, isSectionVisible } from "../siteConfig";
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Image as ImageIcon, Landmark, Trophy, X } from "lucide-react";
import { useModalDialog } from "../hooks/useModalDialog";
import { useLanguage } from "../i18n/LanguageContext";
import { getLocalizedAwards, getLocalizedEducation, zhUi } from "../i18n/zhContent";
import "../css/AcademicBackground.css";

function CertificateModal({ items, index, onChange, onClose, isZh }) {
  const dialog = useRef(null);
  useModalDialog(dialog);
  const current = items[index];
  if (!current) return null;

  const step = (offset) => onChange((index + offset + items.length) % items.length);

  return createPortal(
    <dialog
      ref={dialog}
      className="certificate-modal"
      aria-labelledby="certificate-modal-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => {
        if (items.length <= 1) return;
        if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
        if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
      }}
    >
      <div className="certificate-modal-shell">
        <div className="certificate-modal-toolbar">
          <div className="certificate-modal-heading">
            <h3 id="certificate-modal-title">{current.title}</h3>
            {(current.organization || current.year) && (
              <p>{[current.organization, current.year].filter(Boolean).join(" · ")}</p>
            )}
          </div>
          <div className="certificate-modal-controls">
            {items.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label={isZh ? zhUi.certPrev : "Previous certificate"}><ArrowLeft size={16} /></button>
                <span className="certificate-modal-count">{index + 1} / {items.length}</span>
                <button type="button" onClick={() => step(1)} aria-label={isZh ? zhUi.certNext : "Next certificate"}><ArrowRight size={16} /></button>
              </>
            )}
            <button type="button" onClick={onClose} aria-label={isZh ? zhUi.certClose : "Close certificate preview"}><X size={17} /></button>
          </div>
        </div>
        <div className="certificate-modal-stage">
          <img src={current.certificate} alt={current.title} />
        </div>
        {current.description && <p className="certificate-modal-caption">{current.description}</p>}
      </div>
    </dialog>,
    document.body,
  );
}

function copyText(text) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  const input = document.createElement("textarea");
  input.value = text;
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  input.remove();
  return Promise.resolve();
}

export default function AcademicBackground() {
  const { lang, isZh } = useLanguage();
  const education = getLocalizedEducation(baseEducation, lang);
  const awards = getLocalizedAwards(baseAwards, lang);
  const certifiedAwards = (awards.items || []).filter((item) => Boolean(item.certificate));
  const [activeIndex, setActiveIndex] = useState(null);
  const [copiedAwardIdx, setCopiedAwardIdx] = useState(null);

  const openCertificate = (item) => {
    const idx = certifiedAwards.indexOf(item);
    if (idx !== -1) setActiveIndex(idx);
  };

  const handleCopyCitation = (citation, index) => {
    copyText(citation).then(() => {
      setCopiedAwardIdx(index);
      window.setTimeout(() => setCopiedAwardIdx((cur) => (cur === index ? null : cur)), 1500);
    }).catch(() => {});
  };

  return <>
    {isSectionVisible(education) && <section className="academic-section" id="education" aria-labelledby="education-heading">
      <h2 className="card-title" id="education-heading">{isZh ? zhUi.educationTitle : "Education"}</h2>
      <ul className="academic-list education-path">
        {education.items.map((item, index) => <li className="academic-item" key={index}>
          <span className="school-emblem" aria-hidden={!item.logo}>
            {item.logo ? <img className="school-emblem-img" src={item.logo} alt={`${item.institution} emblem`} /> : <Landmark />}
          </span>
          <div className="academic-details">
            <div className="academic-item-heading"><h3>{item.institution}</h3></div>
            <div className="education-meta">{item.degree && <span className="education-degree">{item.degree}</span>}{item.period && <span className="education-period">{item.period}</span>}</div>
            {item.field && <p className="academic-subtitle">{item.field}</p>}
            {item.description && <p className="academic-description">{item.description}</p>}
          </div>
          {item.location && <span className="academic-location">{item.location}</span>}
        </li>)}
      </ul>
    </section>}
    {isSectionVisible(awards) && <section className="academic-section" id="awards" aria-labelledby="awards-heading">
      <h2 className="card-title" id="awards-heading">{isZh ? zhUi.awardsTitle : "Selected Awards & Certificates"}</h2>
      <ul className="academic-list awards-list">
        {awards.items.map((item, index) => <li className="academic-item" key={index}>
          <span className="honor-emblem" aria-hidden="true"><Trophy /></span>
          <div className="academic-details">
            <div className="academic-item-heading">
              <h3>{item.title}</h3>
              {item.certificate && (
                <button
                  type="button"
                  className="award-cert-btn"
                  aria-haspopup="dialog"
                  onClick={() => openCertificate(item)}
                >
                  <ImageIcon size={12} aria-hidden="true" />
                  <span>{isZh ? zhUi.certButton : "Certificate"}</span>
                </button>
              )}
              {item.paperLink && (
                <a
                  className="award-cert-btn"
                  href={item.paperLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={11} aria-hidden="true" />
                  <span>{isZh ? zhUi.awardPaperButton : "Related Paper (DOI)"}</span>
                </a>
              )}
              {item.citation && (
                <button
                  type="button"
                  className={`award-cert-btn${copiedAwardIdx === index ? " is-copied" : ""}`}
                  onClick={() => handleCopyCitation(item.citation, index)}
                >
                  {copiedAwardIdx === index ? <Check size={12} aria-hidden="true" /> : <Copy size={11} aria-hidden="true" />}
                  <span>{copiedAwardIdx === index ? (isZh ? zhUi.awardCopiedButton : "Copied") : (isZh ? zhUi.awardCiteButton : "Cite")}</span>
                </button>
              )}
            </div>
            {item.organization && <p className="academic-subtitle">{item.organization}</p>}
            {item.description && <p className="academic-description">{item.description}</p>}
            {item.citation && (
              <p className="award-citation-box">
                <strong>{isZh ? zhUi.awardCitationPrefix : "Ref. Paper: "}</strong>
                <span>{item.citation}</span>
              </p>
            )}
          </div>
          {item.year && <span className="award-year">{item.year}</span>}
        </li>)}
      </ul>
      {certifiedAwards.length > 0 && (
        <div className="certificate-gallery" aria-label={isZh ? zhUi.certGalleryAria : "Award and patent certificates"}>
          {certifiedAwards.map((item, idx) => (
            <button
              type="button"
              className="certificate-card"
              key={idx}
              aria-haspopup="dialog"
              onClick={() => setActiveIndex(idx)}
            >
              <div className="certificate-thumb-frame">
                <img src={item.certificate} alt={item.title} loading="lazy" decoding="async" />
              </div>
              <div className="certificate-card-meta">
                <span className="certificate-card-title">{item.title}</span>
                {item.year && <span className="certificate-card-year">{item.year}</span>}
              </div>
            </button>
          ))}
        </div>
      )}
      {activeIndex !== null && (
        <CertificateModal
          items={certifiedAwards}
          index={activeIndex}
          onChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
          isZh={isZh}
        />
      )}
    </section>}
  </>;
}
