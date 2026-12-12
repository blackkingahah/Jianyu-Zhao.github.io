import React, { useEffect, useRef, useState } from "react";
import "../css/Projects.css";
import { Cpu, FileText, Maximize2, Pause, Play, RotateCcw, ScanEye, Smartphone, X } from "lucide-react";
import { BsStars } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";
import { SiHuggingface } from "react-icons/si";
import { TbPhotoSearch } from "react-icons/tb";
import { projects as baseProjects } from "../siteConfig";
import DailyPapers from "./DailyPapers";
import useNearViewport from "../hooks/useNearViewport";
import { useModalDialog } from "../hooks/useModalDialog";
import { useLanguage } from "../i18n/LanguageContext";
import { getLocalizedProjects, zhUi } from "../i18n/zhContent";

const actionDetails = {
  app: { label: "App", zhLabel: "应用", Icon: Smartphone },
  github: { label: "GitHub", zhLabel: "GitHub", Icon: FaGithub },
  demo: { label: "Demo", zhLabel: "演示", Icon: SiHuggingface },
  paper: { label: "Related Team Paper (DOI)", zhLabel: "团队相关论文 (DOI)", Icon: FileText },
};

const metaIcons = {
  XR: BsStars,
  "Embodied AI": BsStars,
  "Embodied AI · Peking University": BsStars,
  "具身智能 · 北京大学": BsStars,
  "Competition Project · HEBUT": Cpu,
  "竞赛项目 · 河北工业大学": Cpu,
  "Computer Vision": ScanEye,
  "ICLR 2027 · CVPR 2027": ScanEye,
  "Engineering & AI": Cpu,
  "Intelligent Transportation": ScanEye,
  "Object Recommendation": TbPhotoSearch,
  "AI SEARCH": TbPhotoSearch,
};

function useCdnVideoPreferred() {
  return typeof window !== "undefined" && window.location.hostname.endsWith("github.io");
}

function DemoVideoSources({ demo }) {
  const preferCdn = useCdnVideoPreferred();
  return (
    <>
      {preferCdn && demo.cdnVideo && <source src={demo.cdnVideo} type="video/mp4" />}
      <source src={demo.video} type="video/mp4" />
    </>
  );
}

function ProjectMedia({ project }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playVideo = () => {
    if (!videoRef.current) return;
    videoRef.current.play().catch(() => setIsPlaying(false));
  };

  const resetVideo = () => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
    setIsPlaying(false);
  };

  if (project.video) {
    return (
      <div
        className={`project-video-shell ${isPlaying ? "is-playing" : ""}`}
        onMouseEnter={playVideo}
        onMouseLeave={resetVideo}
        onFocus={playVideo}
        onBlur={resetVideo}
      >
        <video
          ref={videoRef}
          className="project-media"
          src={project.video}
          muted
          loop
          playsInline
          preload="none"
          onPlaying={() => setIsPlaying(true)}
          aria-label={`${project.title} preview`}
        />
        <img className="project-video-poster" src={project.image} alt={`${project.title} preview`} loading="lazy" decoding="async" />
      </div>
    );
  }

  return <img className="project-media" src={project.image} alt={`${project.title} preview`} loading="lazy" decoding="async" />;
}

function ProjectMediaFrame({ project, onZoom, isZh }) {
  const [ref, visible] = useNearViewport();
  const canZoom = Boolean(onZoom && !project.video);
  return (
    <div className={`project-media-frame${canZoom ? " is-zoomable" : ""}`} ref={ref}>
      {visible && (
        <>
          <img className="project-media-backdrop" src={project.image} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          {canZoom ? (
            <button
              type="button"
              className="project-media-zoom-btn"
              aria-haspopup="dialog"
              aria-label={isZh ? `${zhUi.projZoomDiagram}：${project.title}` : `Enlarge diagram: ${project.title}`}
              onClick={onZoom}
            >
              <ProjectMedia project={project} />
              <span className="project-media-zoom-badge">
                <Maximize2 size={11} aria-hidden="true" />
                <span>{isZh ? zhUi.projZoomDiagram : "Zoom Flowchart"}</span>
              </span>
            </button>
          ) : (
            <ProjectMedia project={project} />
          )}
        </>
      )}
    </div>
  );
}

function ProjectAction({ project, isZh }) {
  const details = actionDetails[project.action] || actionDetails.demo;
  const Icon = details.Icon;
  const label = isZh ? (details.zhLabel || details.label) : details.label;
  const content = (
    <>
      <Icon size={14} aria-hidden="true" />
      <span>{label}</span>
    </>
  );

  if (!project.link) {
    return <span className="project-link is-disabled" aria-disabled="true">{content}</span>;
  }

  return <a className="project-link" href={project.link} target="_blank" rel="noreferrer">{content}</a>;
}

function ProjectMeta({ meta }) {
  const Icon = metaIcons[meta] || BsStars;
  return (
    <span className="project-meta">
      <Icon aria-hidden="true" />
      <span>{meta}</span>
    </span>
  );
}

function DemoLightbox({ modal, onClose, isZh }) {
  const dialogRef = useRef(null);
  useModalDialog(dialogRef);

  return (
    <dialog
      ref={dialogRef}
      className="project-lightbox"
      aria-label={modal.title}
      onCancel={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="project-lightbox-head">
        <div>
          <span className="project-lightbox-eyebrow">{modal.eyebrow}</span>
          <h4>{modal.title}</h4>
        </div>
        <button type="button" className="project-lightbox-close" aria-label={isZh ? zhUi.projModalClose : "Close preview"} onClick={onClose}>
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      {modal.kind === "videos" ? (
        <div className="project-lightbox-grid">
          {modal.demos.map((demo, idx) => (
            <figure className="project-lightbox-panel" key={idx}>
              <div className="project-lightbox-stage">
                {demo.badge && <span className={`demo-stage-badge${idx === 1 ? " is-output" : ""}`}>{demo.badge}</span>}
                <video poster={demo.poster} controls autoPlay muted loop playsInline preload="auto">
                  <DemoVideoSources demo={demo} />
                </video>
              </div>
              <figcaption>
                <strong>{demo.label}</strong>
                {demo.caption && <span>{demo.caption}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : modal.kind === "image" ? (
        <figure className="project-lightbox-single">
          <div className="project-lightbox-single-stage">
            <img src={modal.image} alt={modal.title} />
          </div>
          {modal.caption && (
            <figcaption>
              <span>{modal.caption}</span>
            </figcaption>
          )}
        </figure>
      ) : (
        <div className="project-lightbox-grid">
          <figure className="project-lightbox-panel">
            <div className="project-lightbox-stage">
              <span className="demo-stage-badge">{isZh ? zhUi.projModalInputBadge : "INPUT · 3D POINT CLOUD"}</span>
              <img src={modal.keyframe.inputImage} alt={`${modal.keyframe.label} — 3D point-cloud input`} />
            </div>
            <figcaption>
              <strong>{isZh ? zhUi.projModalInputTitle : "Sparse 3D Point-Cloud Render"}</strong>
              <span>{isZh ? zhUi.projModalInputCaption : "Unprojected 2D views showing occluded black regions along the camera trajectory."}</span>
            </figcaption>
          </figure>
          <figure className="project-lightbox-panel">
            <div className="project-lightbox-stage">
              <span className="demo-stage-badge is-output">{modal.outputBadge || (isZh ? "输出 · 世界模型" : "OUTPUT · WORLD MODEL")}</span>
              <img src={modal.keyframe.outputImage} alt={`${modal.keyframe.label} — world-model completion`} />
            </div>
            <figcaption>
              <strong>{modal.outputLabel || (isZh ? "流式世界模型补全" : "Streaming World-Model Completion")}</strong>
              <span>{modal.keyframe.caption}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </dialog>
  );
}

function FeaturedDemoProject({ project, onOpenModal, isZh }) {
  const stageRef = useRef(null);
  const videoRefs = useRef([]);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [shouldPreload, setShouldPreload] = useState(false);
  const [readyFlags, setReadyFlags] = useState({});

  // Start silent background preloading well before the user reaches #projects
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldPreload(true);
      setInView(true);
      return undefined;
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldPreload(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "1500px 0px" },
    );
    preloadObserver.observe(el);

    const playObserver = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.18 },
    );
    playObserver.observe(el);

    return () => {
      preloadObserver.disconnect();
      playObserver.disconnect();
    };
  }, []);

  // Trigger browser fetch once preload flips on
  useEffect(() => {
    if (!shouldPreload) return;
    const videos = videoRefs.current.filter(Boolean);
    videos.forEach((v) => {
      if (v.readyState === 0) v.load();
    });
  }, [shouldPreload]);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const videos = videoRefs.current.filter(Boolean);
    if (!videos.length) return;
    if (inView && !reduced) {
      Promise.all(videos.map((v) => v.play().catch(() => {}))).then(() => {
        setPlaying(videos.some((v) => !v.paused));
      });
    } else {
      videos.forEach((v) => v.pause());
      setPlaying(false);
    }
  }, [inView]);

  const markReady = (idx) => {
    setReadyFlags((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
  };

  const togglePlay = () => {
    const videos = videoRefs.current.filter(Boolean);
    if (!videos.length) return;
    if (playing) {
      videos.forEach((v) => v.pause());
      setPlaying(false);
    } else {
      const anchor = videos[0].currentTime;
      videos.forEach((v) => {
        if (Math.abs(v.currentTime - anchor) > 0.12) v.currentTime = anchor;
      });
      Promise.all(videos.map((v) => v.play().catch(() => {}))).then(() => setPlaying(true));
    }
  };

  const restartSynced = () => {
    const videos = videoRefs.current.filter(Boolean);
    videos.forEach((v) => {
      v.currentTime = 0;
    });
    Promise.all(videos.map((v) => v.play().catch(() => {}))).then(() => setPlaying(true));
  };

  const modelTag = project.demos?.[1]?.badge?.replace(/^(?:OUTPUT|输出)\s*·\s*/i, "") || (isZh ? "世界模型补全" : "WORLD-MODEL COMPLETION");

  return (
    <article className="featured-project-card" ref={stageRef}>
      <div className="featured-project-head">
        <div className="featured-project-title-block">
          <ProjectMeta meta={project.meta} />
          <h3>{project.title}</h3>
        </div>
        <div className="featured-demo-controls" aria-label={isZh ? zhUi.projControlsAria : "Synchronized demo video controls"}>
          <button type="button" className="demo-ctrl-btn" onClick={togglePlay}>
            {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
            <span>{playing ? (isZh ? zhUi.projPause : "Pause") : (isZh ? zhUi.projPlay : "Play")}</span>
          </button>
          <button type="button" className="demo-ctrl-btn" onClick={restartSynced} title={isZh ? zhUi.projSyncTitle : "Restart both videos in sync"}>
            <RotateCcw size={13} aria-hidden="true" />
            <span>{isZh ? zhUi.projSync : "Sync"}</span>
          </button>
          <button
            type="button"
            className="demo-ctrl-btn is-accent"
            aria-haspopup="dialog"
            onClick={() => onOpenModal({
              kind: "videos",
              eyebrow: isZh ? zhUi.projModalEyebrow : "PEKING UNIVERSITY · SYNCHRONIZED 81-FRAME CAMERA TRAJECTORY",
              title: project.title,
              demos: project.demos,
            })}
          >
            <Maximize2 size={13} aria-hidden="true" />
            <span>{isZh ? zhUi.projFullView : "Full View"}</span>
          </button>
        </div>
      </div>

      {/* Side-by-Side Synchronized Real Demo Videos */}
      <div className="featured-demo-videos">
        {project.demos.map((demo, idx) => (
          <figure className="featured-demo-pane" key={idx}>
            <div className="featured-video-stage">
              {demo.badge && (
                <span className={`demo-stage-badge${idx === 1 ? " is-output" : ""}`}>{demo.badge}</span>
              )}
              {inView && !readyFlags[idx] && (
                <span className="demo-buffering-pill" aria-live="polite">{isZh ? zhUi.projLoading : "Loading video…"}</span>
              )}
              <video
                ref={(el) => { videoRefs.current[idx] = el; }}
                poster={demo.poster}
                muted
                loop
                playsInline
                preload={shouldPreload ? "auto" : "metadata"}
                onLoadedData={() => markReady(idx)}
                onCanPlay={() => markReady(idx)}
                onPlaying={() => markReady(idx)}
                aria-label={`${demo.label} — ${project.title}`}
              >
                <DemoVideoSources demo={demo} />
              </video>
            </div>
            <figcaption>
              <strong>{demo.label}</strong>
              {demo.caption && <span>{demo.caption}</span>}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Synchronized Keyframe Visual Comparison Strip */}
      {Array.isArray(project.keyframes) && project.keyframes.length > 0 && (
        <div className="featured-keyframes-block">
          <div className="featured-keyframes-header">
            <span>{isZh ? zhUi.projKeyframeHeader(modelTag) : `TRAJECTORY KEYFRAME COMPARISONS (3D POINT CLOUD → ${modelTag})`}</span>
            <small>{isZh ? zhUi.projKeyframeHint : "Click any pair to inspect full-resolution frames"}</small>
          </div>
          <div className="featured-keyframes-grid">
            {project.keyframes.map((kf, kfIdx) => (
              <button
                type="button"
                key={kfIdx}
                className="keyframe-pair-card"
                aria-haspopup="dialog"
                onClick={() => onOpenModal({
                  kind: "keyframe",
                  eyebrow: isZh ? zhUi.projKeyframeEyebrow(kf.label) : `KEYFRAME COMPARISON · ${kf.label.toUpperCase()}`,
                  title: project.title,
                  keyframe: kf,
                  outputBadge: project.demos?.[1]?.badge,
                  outputLabel: project.demos?.[1]?.label,
                })}
              >
                <div className="keyframe-pair-images">
                  <div className="keyframe-thumb">
                    <img src={kf.inputImage} alt={`${kf.label} input point cloud`} loading="lazy" decoding="async" />
                    <span>{isZh ? zhUi.projInputTag : "Input"}</span>
                  </div>
                  <div className="keyframe-thumb is-output">
                    <img src={kf.outputImage} alt={`${kf.label} world-model completion`} loading="lazy" decoding="async" />
                    <span>{isZh ? zhUi.projOutputTag : "Output"}</span>
                  </div>
                </div>
                <div className="keyframe-pair-caption">
                  <strong>{kf.label}</strong>
                  {kf.caption && <span>{kf.caption}</span>}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="featured-project-copy">
        <p>{project.text}</p>
        {project.note && <div className="project-note">{project.note}</div>}
      </div>
    </article>
  );
}

export default function Projects() {
  const { lang, isZh } = useLanguage();
  const projects = getLocalizedProjects(baseProjects, lang);
  const [modal, setModal] = useState(null);
  const featuredProjects = projects.filter((p) => p.featured && Array.isArray(p.demos) && p.demos.length > 0);
  const standardProjects = projects.filter((p) => !(p.featured && Array.isArray(p.demos) && p.demos.length > 0));

  return (
    <section className="card projects-section" id="projects">
      <div className="card-title">{isZh ? zhUi.projectsTitle : "Selected Projects"}</div>

      {featuredProjects.map((project, idx) => (
        <FeaturedDemoProject project={project} key={idx} onOpenModal={setModal} isZh={isZh} />
      ))}

      {standardProjects.length > 0 && (
        <div className={`project-grid${standardProjects.length === 1 ? " is-single-col" : standardProjects.length === 2 ? " is-two-col" : ""}`}>
          {standardProjects.map((project, idx) => {
            const openDiagram = () => setModal({
              kind: "image",
              eyebrow: isZh ? zhUi.projFlowchartEyebrow : "ARCHITECTURE FLOWCHART · TEAM TECHNICAL REFERENCE",
              title: project.title,
              image: project.image,
              caption: isZh
                ? zhUi.projFlowchartCaption
                : "CEEMDAN primary decomposition → sample-entropy K-means clustering → VMD secondary decomposition → SSA-optimized CNN-BiLSTM-Attention forecasting network (Ref: Wu et al., International Journal of Green Energy, 2025).",
            });
            return (
              <article className="project-card" key={idx}>
                <ProjectMediaFrame project={project} onZoom={openDiagram} isZh={isZh} />
                <div className="project-body">
                  <ProjectMeta meta={project.meta} />
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                  {project.note && <div className="project-note">{project.note}</div>}
                  <div className="project-actions">
                    <ProjectAction project={project} isZh={isZh} />
                    {!project.video && (
                      <button type="button" className="project-zoom-action" aria-haspopup="dialog" onClick={openDiagram}>
                        <Maximize2 size={13} aria-hidden="true" />
                        <span>{isZh ? zhUi.projZoomDiagram : "Zoom Flowchart"}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <DailyPapers />

      {modal && <DemoLightbox modal={modal} onClose={() => setModal(null)} isZh={isZh} />}
    </section>
  );
}
