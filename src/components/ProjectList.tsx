"use client";

import Link from "next/link";
import { useState } from "react";
import { Rich } from "./Rich";
import { When } from "./When";

export type ProjectRow = {
  id: string;
  href: string;
  name: string;
  navy: boolean;
  when: string;
  chips: string[];
  featured: boolean;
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
    <div className="plist-wrap">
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
              <span className={row.navy ? "pill solo" : "pill"}>{row.name}</span>
              <span className="prow-body">
                <span className="nums">
                  {row.chips.map((chip, i) => (
                    <span key={i}>
                      <Rich text={chip} />
                    </span>
                  ))}
                </span>
              </span>
              <When text={row.when} />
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
