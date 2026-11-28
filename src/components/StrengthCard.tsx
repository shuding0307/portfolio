"use client";

import { useRef, type ReactNode } from "react";

/** A strength card: visual, title and a short summary, with the full text in a modal. */
export function StrengthCard({
  visual,
  label,
  title,
  summary,
  body,
  projects,
  moreLabel,
  closeLabel,
}: {
  visual?: ReactNode;
  label?: string;
  title: string;
  summary?: string;
  body: string;
  projects?: string;
  moreLabel: string;
  closeLabel: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <article className="cap">
      {visual}
      {label && <div className="cap-label">{label}</div>}
      <h3>{title}</h3>
      {summary && <p className="cap-sum">{summary}</p>}
      {projects && <div className="cap-proj">{projects}</div>}
      <button type="button" className="cap-more" onClick={() => dialog.current?.showModal()}>
        {moreLabel} <span aria-hidden="true">→</span>
      </button>
      <dialog
        ref={dialog}
        className="cap-dialog"
        aria-label={title}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="cap-dialog-in">
          <button type="button" className="cap-close" aria-label={closeLabel} onClick={() => dialog.current?.close()}>
            ×
          </button>
          {label && <div className="cap-label">{label}</div>}
          <h3>{title}</h3>
          <div className="cap-body">
            {body.split("\n\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          {projects && <div className="cap-proj">{projects}</div>}
        </div>
      </dialog>
    </article>
  );
}
