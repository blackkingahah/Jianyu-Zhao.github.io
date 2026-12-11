import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import "../css/News.css";
import { newsItems } from "../siteConfig";

const INITIAL_VISIBLE = 3;

function NewsSegment({ segment }) {
  if (segment.href) {
    return <a className="news-ref" href={segment.href} target="_blank" rel="noreferrer">{segment.text}</a>;
  }
  if (segment.strong) return <strong className="news-ref">{segment.text}</strong>;
  return segment.text;
}

export default function News() {
  const [expanded, setExpanded] = useState(false);
  const hasMore = newsItems.length > INITIAL_VISIBLE;
  const visibleItems = expanded || !hasMore ? newsItems : newsItems.slice(0, INITIAL_VISIBLE);
  const hiddenCount = newsItems.length - INITIAL_VISIBLE;

  return (
    <section className="News" id="news">
      <div className="news-header">
        <div className="card-title">News</div>
        {hasMore && (
          <button
            type="button"
            className="news-toggle-btn"
            aria-expanded={expanded}
            aria-controls="news-list-items"
            onClick={() => setExpanded((v) => !v)}
          >
            <span>{expanded ? "Collapse" : `Show all (${newsItems.length})`}</span>
            {expanded ? <ChevronUp size={14} aria-hidden="true" /> : <ChevronDown size={14} aria-hidden="true" />}
          </button>
        )}
      </div>

      <div className={`news-box${expanded ? " is-expanded" : ""}`}>
        <ul className="news-list" id="news-list-items">
          {visibleItems.map((item, idx) => (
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

        {hasMore && (
          <button
            type="button"
            className="news-footer-toggle"
            aria-expanded={expanded}
            aria-controls="news-list-items"
            onClick={() => setExpanded((v) => !v)}
          >
            <span>{expanded ? "Show fewer updates" : `Expand ${hiddenCount} earlier updates`}</span>
            {expanded ? <ChevronUp size={13} aria-hidden="true" /> : <ChevronDown size={13} aria-hidden="true" />}
          </button>
        )}
      </div>
    </section>
  );
}
