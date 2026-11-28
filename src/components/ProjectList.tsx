"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Rich } from "./Rich";
import { When } from "./When";

export type ProjectRow = {
  id: string;
  href: string;
  name: string;
  tagline?: string;
  navy: boolean;
  when: string;
  chips: string[];
  featured: boolean;
  logo?: { src: string; alt: string };
  icons?: ReactNode;
};

/** Home project list. When some rows are featured, shows only those first, with a toggle for all. */
export function ProjectList({
  rows,
  allOrder,
  labels,
}: {
  rows: ProjectRow[];
  /** Ids in the order the full list should use (newest first). */
  allOrder: string[];
  labels: { featured: string; all: string; group: string };
}) {
  const hasFeatured = rows.some((r) => r.featured) && rows.some((r) => !r.featured);
  const [showAll, setShowAll] = useState(!hasFeatured);
  const visible = showAll
    ? allOrder.map((id) => rows.find((r) => r.id === id)).filter((r): r is ProjectRow => Boolean(r))
    : rows.filter((r) => r.featured);
  const featuredCount = rows.filter((r) => r.featured).length;

  return (
    <div className="plist-wrap" data-all={showAll ? "true" : "false"}>
      {hasFeatured && (
        <div className="pfilter" role="group" aria-label={labels.group}>
          <button type="button" aria-pressed={!showAll} onClick={() => setShowAll(false)}>
            {labels.featured} <span>{featuredCount}</span>
          </button>
          <button type="button" aria-pressed={showAll} onClick={() => setShowAll(true)}>
            {labels.all} <span>{rows.length}</span>
          </button>
        </div>
      )}
      <ul className="plist">
        {visible.map((row) => (
          <li key={row.id}>
            <Link className="prow" href={row.href}>
              <span className="prow-name">
                <span className="prow-logo" aria-hidden="true">
                  {row.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element -- small static logo
                    <img src={row.logo.src} alt="" />
                  ) : (
                    <span className="prow-initial">{row.name.slice(0, 1)}</span>
                  )}
                </span>
                <span className={row.navy ? "pill solo" : "pill"}>{row.name}</span>
              </span>
              <span className="prow-body">
                {row.tagline && <span className="prow-tag">{row.tagline}</span>}
                <span className="nums">
                  {row.chips.map((chip, i) => (
                    <span key={i}>
                      <Rich text={chip} />
                    </span>
                  ))}
                </span>
              </span>
              <span className="prow-meta">
                <When text={row.when} />
                {row.icons}
              </span>
              <span className="prow-go" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
