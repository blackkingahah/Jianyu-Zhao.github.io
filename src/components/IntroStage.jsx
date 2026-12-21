import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, Check, FileText, Monitor, Moon, Pause, Play, Sun } from "lucide-react";
import { FaGithub, FaWeixin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { experiences, hero } from "../siteConfig";
import useColorMode from "../hooks/useColorMode";
import { createIntroRenderer } from "../utils/introCanvas";
import { useLanguage } from "../i18n/LanguageContext";
import { zhIntro } from "../i18n/zhContent";
import LanguageSwitch from "./LanguageSwitch";
import "../css/IntroStage.css";

const loadResumePreview = () => import("./ResumePreview");
const ResumePreview = lazy(loadResumePreview);

const DISPLAY_NAME = "Jianyu Zhao";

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

function ElasticName({ text }) {
  const letters = useMemo(() => Array.from(text), [text]);
  const spanRefs = useRef([]);
  const physRef = useRef(
    letters.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, dragging: false })),
  );
  const dragRef = useRef({ idx: -1, startX: 0, startY: 0 });

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;
    let raf = 0;
    const step = () => {
      raf = window.requestAnimationFrame(step);
      const list = physRef.current;
      for (let i = 0; i < list.length; i += 1) {
        const s = list[i];
        const el = spanRefs.current[i];
        if (!el) continue;
        if (!s.dragging) {
          const fx = (s.tx - s.x) * 0.16;
          const fy = (s.ty - s.y) * 0.16;
          s.vx = (s.vx + fx) * 0.78;
          s.vy = (s.vy + fy) * 0.78;
          s.x += s.vx;
          s.y += s.vy;
          s.tx *= 0.82;
          s.ty *= 0.82;
          if (Math.abs(s.x) < 0.04 && Math.abs(s.y) < 0.04 && Math.abs(s.vx) < 0.04 && Math.abs(s.vy) < 0.04) {
            s.x = 0;
            s.y = 0;
            s.vx = 0;
            s.vy = 0;
          }
        }
        const dist = Math.hypot(s.x, s.y);
        const strain = Math.min(1, dist / 34);
        const rot = Math.max(-14, Math.min(14, s.x * 0.25));
        const sc = 1 + strain * 0.08;
        el.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        el.style.setProperty("--letter-strain", `${Math.round(strain * 100)}%`);
      }
    };
    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const nudge = (idx, dx, dy) => {
    const list = physRef.current;
    for (let j = Math.max(0, idx - 2); j <= Math.min(list.length - 1, idx + 2); j += 1) {
      const falloff = 1 / (1 + Math.abs(j - idx) * 1.15);
      list[j].vx += dx * falloff;
      list[j].vy += dy * falloff;
    }
  };

  const onPointerDown = (idx, event) => {
    event.stopPropagation();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    dragRef.current = { idx, startX: event.clientX, startY: event.clientY };
    physRef.current[idx].dragging = true;
  };

  const onPointerMove = (idx, event) => {
    if (dragRef.current.idx !== idx) return;
    event.stopPropagation();
    const dx = Math.max(-44, Math.min(44, event.clientX - dragRef.current.startX));
    const dy = Math.max(-36, Math.min(36, event.clientY - dragRef.current.startY));
    const list = physRef.current;
    list[idx].x = dx;
    list[idx].y = dy;
    if (idx > 0) { list[idx - 1].tx = dx * 0.28; list[idx - 1].ty = dy * 0.28; }
    if (idx < list.length - 1) { list[idx + 1].tx = dx * 0.28; list[idx + 1].ty = dy * 0.28; }
  };

  const onPointerUp = (idx) => {
    if (dragRef.current.idx !== idx) return;
    physRef.current[idx].dragging = false;
    dragRef.current.idx = -1;
  };

  return (
    <h1 className="intro-elastic-name" aria-label={text}>
      {letters.map((ch, idx) => (
        ch === " " ? (
          <span className="intro-letter-space" key={`sp-${idx}`} aria-hidden="true">&nbsp;</span>
        ) : (
          <span
            key={`${ch}-${idx}`}
            ref={(el) => { spanRefs.current[idx] = el; }}
            className="intro-letter"
            onPointerEnter={() => nudge(idx, (idx % 2 === 0 ? 1 : -1) * 1.2, -4.6)}
            onPointerDown={(event) => onPointerDown(idx, event)}
            onPointerMove={(event) => onPointerMove(idx, event)}
            onPointerUp={() => onPointerUp(idx)}
            onPointerCancel={() => onPointerUp(idx)}
          >
            {ch}
          </span>
        )
      ))}
    </h1>
  );
}

function HaloAvatar({ src, name }) {
  const frameRef = useRef(null);

  const handleMove = (event) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ry = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty("--avatar-ry", `${(rx * 10).toFixed(2)}deg`);
    el.style.setProperty("--avatar-rx", `${(-ry * 10).toFixed(2)}deg`);
    el.style.setProperty("--avatar-glare-x", `${Math.round((rx * 0.5 + 0.5) * 100)}%`);
    el.style.setProperty("--avatar-glare-y", `${Math.round((ry * 0.5 + 0.5) * 100)}%`);
  };

  const handleLeave = () => {
    const el = frameRef.current;
    if (!el) return;
    el.style.setProperty("--avatar-ry", "0deg");
    el.style.setProperty("--avatar-rx", "0deg");
    el.style.setProperty("--avatar-glare-x", "50%");
    el.style.setProperty("--avatar-glare-y", "25%");
  };

  return (
    <div
      ref={frameRef}
      className="intro-avatar-stage"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <span className="intro-avatar-orbit" aria-hidden="true" />
      <div className="intro-avatar-ring">
        <img src={src} alt={name} draggable={false} />
        <span className="intro-avatar-sheen" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function IntroStage({ onEnterPortfolio }) {
  const sectionRef = useRef(null);
  const glCanvasRef = useRef(null);
  const overlayCanvasRef = useRef(null);
  const rendererRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const visibleRef = useRef(true);

  const [colorMode, , preference, setColorPreference] = useColorMode();
  const { isZh } = useLanguage();
  const [paused, setPaused] = useState(() => (
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  ));
  const [copiedKey, setCopiedKey] = useState("");
  const [cvOpen, setCvOpen] = useState(false);

  const stateRef = useRef({ isDark: colorMode === "dark", paused, pointer: pointerRef.current, visible: true });
  useEffect(() => {
    stateRef.current.isDark = colorMode === "dark";
    stateRef.current.paused = paused;
  }, [colorMode, paused]);

  useEffect(() => {
    const overlay = overlayCanvasRef.current;
    if (!overlay) return undefined;
    const renderer = createIntroRenderer(glCanvasRef.current, overlay, () => ({
      isDark: stateRef.current.isDark,
      paused: stateRef.current.paused,
      pointer: pointerRef.current,
      visible: visibleRef.current,
    }));
    rendererRef.current = renderer;
    return () => {
      renderer.destroy();
      rendererRef.current = null;
    };
  }, []);

  // Scroll-driven curtain reveal & offscreen pause throttling
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    let frame = null;
    const updateScroll = () => {
      frame = null;
      const h = el.offsetHeight || window.innerHeight;
      const y = window.scrollY;
      visibleRef.current = y < h + 80;
      const progress = Math.max(0, Math.min(1, y / (h * 0.92)));
      el.style.setProperty("--intro-progress", progress.toFixed(4));
      el.style.setProperty("--intro-clip", `${(progress * 42).toFixed(1)}px`);
    };
    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  const cvLink = hero.primaryLinks.find((l) => l.preview === "pdf");
  const githubLink = hero.socialLinks.find((l) => l.icon === "github")?.url || "https://github.com/blackkingahah";
  const emailVal = hero.contacts?.find((c) => c.icon === "email")?.value || "insist9zjy666@outlook.com";
  const wechatVal = hero.contacts?.find((c) => c.icon === "wechat")?.value || "insist9zjy";

  const tsinghuaLogo = experiences[0]?.logo;
  const pkuLogo = experiences[1]?.logo;
  const hebutLogo = experiences[2]?.logo;

  const credentials = [
    {
      id: "sigs",
      logo: tsinghuaLogo,
      logoAlt: isZh ? zhIntro.credentials.sigs.logoAlt : "Tsinghua University seal",
      title: isZh ? zhIntro.credentials.sigs.title : "Tsinghua SIGS",
      badge: isZh ? zhIntro.credentials.sigs.badge : "2026.10–Present",
      sub: isZh ? zhIntro.credentials.sigs.sub : "Research Intern · Video Gen & RSI",
      targetId: "experience",
    },
    {
      id: "pku",
      logo: pkuLogo,
      logoAlt: isZh ? zhIntro.credentials.pku.logoAlt : "Peking University seal",
      title: isZh ? zhIntro.credentials.pku.title : "Peking University",
      badge: isZh ? zhIntro.credentials.pku.badge : "2026.04–2026.08",
      sub: isZh ? zhIntro.credentials.pku.sub : "Ex-Intern · Spatial Intelligence",
      targetId: "experience",
    },
    {
      id: "hebut",
      logo: hebutLogo,
      logoAlt: isZh ? zhIntro.credentials.hebut.logoAlt : "HEBUT seal",
      title: isZh ? zhIntro.credentials.hebut.title : "HEBUT",
      badge: isZh ? zhIntro.credentials.hebut.badge : "Project 211",
      sub: isZh ? zhIntro.credentials.hebut.sub : "Comp. 1/136 · GPA 2/136 (3.96)",
      targetId: "education",
    },
  ];

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) {
      onEnterPortfolio?.();
      return;
    }
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 72, behavior: "smooth" });
  };

  const handleCopy = (key, value) => {
    copyText(value).then(() => {
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((cur) => (cur === key ? "" : cur)), 1500);
    }).catch(() => {});
  };

  const handleStagePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerRef.current.x = (event.clientX - rect.left) / Math.max(1, rect.width);
    pointerRef.current.y = (event.clientY - rect.top) / Math.max(1, rect.height);
  };

  const handleStageClick = (event) => {
    if (event.target.closest("button, a, .intro-letter, .intro-avatar-stage, .lang-switch")) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rendererRef.current?.pulse(event.clientX - rect.left, event.clientY - rect.top);
  };

  const themeIdx = preference === "system" ? 0 : preference === "light" ? 1 : 2;

  const researchTerms = isZh
    ? zhIntro.researchLine
    : ["Spatial Intelligence", "Controllable Video Generation", "GUI Agent RSI"];

  return (
    <section
      ref={sectionRef}
      className="intro-stage"
      aria-label={isZh ? zhIntro.ariaLabel : "Jianyu Zhao interactive academic showcase"}
      onPointerMove={handleStagePointerMove}
      onClick={handleStageClick}
    >
      {/* Layer 1: Real-time WebGL GLSL Neural Fluid & Optical Caustics Shader */}
      <canvas ref={glCanvasRef} className="intro-canvas intro-canvas-gl" aria-hidden="true" />
      {/* Layer 2: Crisp Retina 3D Gaussian Splatting, Camera Frustums & RSI Reticle Overlay */}
      <canvas ref={overlayCanvasRef} className="intro-canvas intro-canvas-overlay" aria-hidden="true" />

      {/* Top-left EN / 中文 language switcher */}
      <LanguageSwitch variant="intro" />

      {/* Top-right 3-way rubber segmented theme switcher */}
      <div className="intro-theme-segment" role="radiogroup" aria-label={isZh ? zhIntro.themeGroupLabel : "Color theme"}>
        <span
          className="intro-theme-thumb"
          style={{ transform: `translateX(${themeIdx * 100}%)` }}
          aria-hidden="true"
        />
        {[
          { id: "system", label: isZh ? zhIntro.themes.system : "System", icon: Monitor },
          { id: "light", label: isZh ? zhIntro.themes.light : "Light", icon: Sun },
          { id: "dark", label: isZh ? zhIntro.themes.dark : "Dark", icon: Moon },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={preference === item.id}
              className={`intro-theme-option${preference === item.id ? " is-active" : ""}`}
              onClick={() => setColorPreference(item.id)}
            >
              <Icon size={13} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Centered Hero Showcase */}
      <div className="intro-center-copy">
        <HaloAvatar src={hero.profileImage} name={hero.name} />

        <ElasticName text={DISPLAY_NAME} />
        <p className="intro-cn-name">赵 健 宇</p>

        <p className="intro-research-line">
          <span>{researchTerms[0]}</span>
          <i aria-hidden="true" />
          <span>{researchTerms[1]}</span>
          <i aria-hidden="true" />
          <span>{researchTerms[2]}</span>
        </p>

        {/* Key Academic & Research Highlights Strip (Tsinghua SIGS · PKU · HEBUT 1/136) */}
        <div className="intro-credentials" aria-label={isZh ? zhIntro.credentialsAriaLabel : "Academic and research highlights"}>
          {credentials.map((cred) => (
            <button
              key={cred.id}
              type="button"
              className="intro-cred-card"
              onClick={() => scrollToSection(cred.targetId)}
            >
              {cred.logo && (
                <span className="intro-cred-seal">
                  <img src={cred.logo} alt={cred.logoAlt} draggable={false} />
                </span>
              )}
              <span className="intro-cred-meta">
                <span className="intro-cred-top">
                  <strong>{cred.title}</strong>
                  {cred.badge && <em className="intro-cred-badge">{cred.badge}</em>}
                </span>
                <span className="intro-cred-sub">{cred.sub}</span>
              </span>
            </button>
          ))}
        </div>

        {/* Frosted-Glass Contact & CV Action Pills */}
        <div className="intro-pills">
          <button
            type="button"
            className={`intro-pill${copiedKey === "email" ? " is-copied" : ""}`}
            onClick={() => handleCopy("email", emailVal)}
            title={isZh ? zhIntro.copyEmailTitle(emailVal) : `Copy email: ${emailVal}`}
          >
            {copiedKey === "email" ? <Check size={14} aria-hidden="true" /> : <MdEmail size={15} aria-hidden="true" />}
            <span>{copiedKey === "email" ? (isZh ? zhIntro.emailCopied : "Email Copied") : emailVal}</span>
          </button>

          <button
            type="button"
            className={`intro-pill${copiedKey === "wechat" ? " is-copied" : ""}`}
            onClick={() => handleCopy("wechat", wechatVal)}
            title={isZh ? zhIntro.copyWechatTitle(wechatVal) : `Copy WeChat: ${wechatVal}`}
          >
            {copiedKey === "wechat" ? <Check size={14} aria-hidden="true" /> : <FaWeixin size={15} aria-hidden="true" />}
            <span>{copiedKey === "wechat" ? (isZh ? zhIntro.wechatCopied : "WeChat Copied") : (isZh ? zhIntro.wechatLabel(wechatVal) : `WeChat: ${wechatVal}`)}</span>
          </button>

          <a className="intro-pill" href={githubLink} target="_blank" rel="noreferrer">
            <FaGithub size={14} aria-hidden="true" />
            <span>GitHub</span>
          </a>

          {cvLink && (
            <button
              type="button"
              className="intro-pill"
              aria-haspopup="dialog"
              onPointerEnter={() => { void loadResumePreview(); }}
              onClick={() => setCvOpen(true)}
            >
              <FileText size={14} aria-hidden="true" />
              <span>{isZh ? zhIntro.cvLabel : "CV"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Bottom center scroll cue */}
      <button
        type="button"
        className="intro-enter-btn"
        onClick={onEnterPortfolio}
        aria-label={isZh ? zhIntro.enterAria : "Scroll to academic portfolio"}
      >
        <span>{isZh ? zhIntro.enterLabel : "Explore Portfolio"}</span>
        <ArrowDown size={15} aria-hidden="true" />
      </button>

      {/* Bottom-right animation pause/play toggle */}
      <button
        type="button"
        className="intro-pause-btn"
        onClick={() => setPaused((v) => !v)}
        aria-label={paused ? (isZh ? zhIntro.resumeLabel : "Resume background animation") : (isZh ? zhIntro.pauseLabel : "Pause background animation")}
        title={paused ? (isZh ? zhIntro.resumeLabel : "Resume animation") : (isZh ? zhIntro.pauseLabel : "Pause animation")}
      >
        {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
      </button>

      {cvOpen && cvLink && (
        <Suspense fallback={null}>
          <ResumePreview url={cvLink.url} name={hero.name} onClose={() => setCvOpen(false)} />
        </Suspense>
      )}
    </section>
  );
}
