"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Project cards in one horizontal row on wide screens, so the Work section fits one screen.
 * On narrow screens CSS stacks the cards vertically and the arrows are hidden.
 */
export function CardTrack({
  children,
  label,
  prevLabel,
  nextLabel,
}: {
  children: React.ReactNode;
  label: string;
  prevLabel: string;
  nextLabel: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 22), behavior: "smooth" });
  };

  return (
    <div className="track-wrap">
      <div className="pgrid" ref={track} role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="track-nav">
        <button type="button" onClick={() => step(-1)} disabled={edges.start} aria-label={prevLabel}>
          ←
        </button>
        <button type="button" onClick={() => step(1)} disabled={edges.end} aria-label={nextLabel}>
          →
        </button>
      </div>
    </div>
  );
}
