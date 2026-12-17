import { useCallback, useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/lib/afs-testimonials";

/** One centred testimonial at a time, with arrows, dots, swipe and gentle autoplay. */
export function QuoteSlider({
  items,
  interval = 3000,
}: {
  items: Testimonial[];
  interval?: number;
}) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const n = items.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (paused || n < 2) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => go(i + 1), interval);
    return () => window.clearTimeout(id);
  }, [i, paused, n, interval, go]);

  if (n === 0) return null;
  const q = items[i];

  return (
    <div
      className="qs"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(i - 1);
        if (e.key === "ArrowRight") go(i + 1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
        touchX.current = null;
      }}
    >
      <button
        type="button"
        className="qs-arrow qs-prev"
        aria-label="Previous testimonial"
        onClick={() => go(i - 1)}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <figure className="qs-card" key={q.id} aria-live="polite">
        {q.logo ? <img className="qs-logo" src={q.logo} alt={q.org} loading="lazy" /> : null}
        <span className="qs-mark" aria-hidden="true">
          “
        </span>
        <blockquote className="qs-quote">{q.quote}</blockquote>
        <figcaption className="qs-who">
          <span className="qs-name">{q.name}</span>
          <span className="qs-role">
            {q.role} · {q.org}
          </span>
          <span className="qs-date">{q.date}</span>
        </figcaption>
      </figure>

      <button
        type="button"
        className="qs-arrow qs-next"
        aria-label="Next testimonial"
        onClick={() => go(i + 1)}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      <div className="qs-dots" role="tablist" aria-label="Choose testimonial">
        {items.map((it, k) => (
          <button
            key={it.id}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-label={`${it.org} (${k + 1} of ${n})`}
            className={k === i ? "is-on" : undefined}
            onClick={() => go(k)}
          />
        ))}
      </div>
    </div>
  );
}
