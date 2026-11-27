"use client";

import { useEffect, useState } from "react";

type Dot = { id: string; label: string };

/** Fixed right-side section navigation. Highlights the section in view. Hidden under 900px by CSS. */
export function SectionDots({ dots, label }: { dots: Dot[]; label: string }) {
  const [active, setActive] = useState(dots[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of dots) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [dots]);

  return (
    <nav className="mdots" aria-label={label}>
      {dots.map(({ id, label: dotLabel }) => (
        <button
          key={id}
          type="button"
          className={active === id ? "on" : undefined}
          aria-current={active === id ? "true" : undefined}
          onClick={() => document.getElementById(id)?.scrollIntoView({ block: "start" })}
        >
          <span className="dl">{dotLabel}</span>
          <i />
        </button>
      ))}
    </nav>
  );
}
