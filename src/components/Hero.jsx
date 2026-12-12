import React, { lazy, Suspense, useState } from "react";
import "../css/Hero.css";
import { FaGithub, FaLinkedin, FaWeixin } from "react-icons/fa";
import { FaGoogleScholar } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { RiInstagramFill } from "react-icons/ri";
import { TbBrandOpenai } from "react-icons/tb";
import { BookOpen, Camera, Check, Copy, GraduationCap, Sparkles } from "lucide-react";
import { hero as baseHero } from "../siteConfig";
import { useLanguage } from "../i18n/LanguageContext";
import { getLocalizedHero, zhHero } from "../i18n/zhContent";
const loadResumePreview = () => import("./ResumePreview");
const ResumePreview = lazy(loadResumePreview);

const descriptionIcons = {
  openai: TbBrandOpenai,
  sparkles: Sparkles,
  camera: Camera,
  graduation: GraduationCap,
};

const socialIcons = {
  email: MdEmail,
  github: FaGithub,
  scholar: FaGoogleScholar,
  openreview: BookOpen,
  linkedin: FaLinkedin,
  instagram: RiInstagramFill,
};

const contactIcons = {
  email: MdEmail,
  wechat: FaWeixin,
};

function copyValue(text) {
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

export default function Hero() {
  const { lang, isZh } = useLanguage();
  const hero = getLocalizedHero(baseHero, lang);
  const [preview, setPreview] = useState(null);
  const [copiedContact, setCopiedContact] = useState("");

  const handleCopy = (value) => {
    copyValue(value).then(() => {
      setCopiedContact(value);
      window.setTimeout(() => setCopiedContact((cur) => (cur === value ? "" : cur)), 1500);
    }).catch(() => {});
  };

  return (
    <div className="hero-grid"><div className="hero-left">
      <img src={hero.profileImage} alt={hero.name} className="profile-pic" draggable={false} fetchPriority="high" />
      <div className="hero-meta">
        <div className="meta-name">{hero.name}</div><div>{hero.title}</div>
        <div className="meta-description">
          {hero.descriptions.map((item) => {
            const Icon = descriptionIcons[item.icon];
            return <div className="meta-description-row" key={item.text}>{Icon && <Icon aria-hidden="true" />}<span>{item.text}</span></div>;
          })}
        </div>
        <div className="meta-link">
          {hero.primaryLinks.map((link) => <a className="meta-linkitem" href={link.url} target="_blank" rel="noreferrer" key={link.label}
            aria-haspopup={link.preview === "pdf" ? "dialog" : undefined}
            onPointerEnter={() => { if (link.preview === "pdf") void loadResumePreview(); }}
            onFocus={() => { if (link.preview === "pdf") void loadResumePreview(); }}
            onClick={event => { if (link.preview === "pdf" && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) { event.preventDefault(); setPreview(link); } }}>{link.label}</a>)}
        </div>
        {Array.isArray(hero.contacts) && hero.contacts.length > 0 && (
          <div className="hero-contacts" aria-label={isZh ? zhHero.directContactAria : "Direct contact information"}>
            {hero.contacts.map((item) => {
              const Icon = contactIcons[item.icon];
              const isCopied = copiedContact === item.value;
              return (
                <div className="hero-contact-row" key={`${item.icon}-${item.value}`}>
                  {Icon && <Icon className="hero-contact-icon" aria-hidden="true" />}
                  <div className="hero-contact-text">
                    <span className="hero-contact-label">{item.label}</span>
                    {item.href ? (
                      <a className="hero-contact-value" href={item.href}>{item.value}</a>
                    ) : (
                      <span className="hero-contact-value">{item.value}</span>
                    )}
                  </div>
                  <button
                    type="button"
                    className={`hero-contact-copy${isCopied ? " is-copied" : ""}`}
                    onClick={() => handleCopy(item.value)}
                    title={isCopied ? (isZh ? zhHero.copied : "Copied") : (isZh ? `${zhHero.copyPrefix}${item.label}` : `Copy ${item.label}`)}
                    aria-label={isCopied ? (isZh ? `已复制${item.label}` : `${item.label} copied`) : (isZh ? `复制${item.label}：${item.value}` : `Copy ${item.label}: ${item.value}`)}
                  >
                    {isCopied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  </button>
                </div>
              );
            })}
          </div>
        )}
        <div className="contact-small">{hero.socialLinks.map((item) => {
          const Icon = socialIcons[item.icon];
          return <a key={item.icon} aria-label={item.label} title={item.label} href={item.url} target="_blank" rel="noreferrer" className="icon-link">{Icon && <Icon />}</a>;
        })}</div>
        <div className="small-text">{isZh ? zhHero.lastUpdated : "Last updated: "}{import.meta.env.VITE_BUILD_DATE}</div>
      </div>
    </div>{preview && <Suspense fallback={null}><ResumePreview url={preview.url} name={hero.name} onClose={() => setPreview(null)} /></Suspense>}</div>
  );
}
