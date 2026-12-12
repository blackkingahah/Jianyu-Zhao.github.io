import React, { useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import "../css/News.css";
import { newsItems as baseNewsItems } from "../siteConfig";
import { useLanguage } from "../i18n/LanguageContext";
import { zhNewsItems, zhUi } from "../i18n/zhContent";

const COMPACT_THRESHOLD = 2;

function NewsSegment({ segment }) {
  if (segment.href) {
    return <a className="news-ref" href={segment.href} target="_blank" rel="noreferrer">{segment.text}</a>;
  }
  if (segment.strong) return <strong className="news-ref">{segment.text}</strong>;
  return segment.text;
}

export default function News() {
  const { isZh } = useLanguage();
  const newsItems = isZh ? zhNewsItems : baseNewsItems;
  const [expanded, setExpanded] = useState(false);
  const [atBottom, setAtBottom] = useState(false);
  const listRef = useRef(null);
  const canToggle = newsItems.length > COMPACT_THRESHOLD;

  const handleToggle = () => {
    setExpanded((prev) => {
      const next = !prev;
      if (!next && listRef.current) {
        listRef.current.scrollTo({ top: 0, behavior: "smooth" });
        setAtBottom(false);
      }
      return next;
    });
  };

  const handleScroll = (event) => {
    const el = event.currentTarget;
    const reachedBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
    if (reachedBottom !== atBottom) {
      setAtBottom(reachedBottom);
    }
  };

  return (
    <section className="News" id="news">
      <div className="news-header">
        <div className="card-title">{isZh ? zhUi.newsTitle : "News"}</div>
        {canToggle && (
          <button
            type="button"
            className="news-toggle-btn"
            aria-expanded={expanded}
            aria-controls="news-list-items"
            onClick={handleToggle}
          >
            <span>{expanded ? (isZh ? zhUi.newsCollapse : "Collapse") : (isZh ? zhUi.newsExpandAll(newsItems.length) : `Expand all (${newsItems.length})`)}</span>
            {expanded ? <ChevronUp size={14} aria-hidden="true" /> : <ChevronDown size={14} aria-hidden="true" />}
          </button>
        )}
      </div>

      <div className={`news-box${expanded ? " is-expanded" : ""}${atBottom ? " is-at-bottom" : ""}`}>
        <div className="news-scroll-wrap">
          <ul
            ref={listRef}
            className="news-list"
            id="news-list-items"
            onScroll={handleScroll}
          >
            {newsItems.map((item, idx) => (
              <li key={`${item.date}-${idx}`}>
                <div className="news-time">{item.date}</div>
                <div className="news-content">
                  {item.segments.map((segment, index) => (
                    <NewsSegment segment={segment} key={`${item.date}-${index}`} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {canToggle && (
          <button
            type="button"
            className="news-footer-toggle"
            aria-expanded={expanded}
            aria-controls="news-list-items"
            onClick={handleToggle}
          >
            <span>{expanded ? (isZh ? zhUi.newsFooterCollapse : "Collapse to compact box") : (isZh ? zhUi.newsFooterExpand(newsItems.length) : `Scroll inside or expand all ${newsItems.length} updates`)}</span>
            {expanded ? <ChevronUp size={13} aria-hidden="true" /> : <ChevronDown size={13} aria-hidden="true" />}
          </button>
        )}
      </div>
    </section>
  );
}
