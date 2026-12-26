import s from "./AiStrengthVisual.module.css";

export type AiVisualKind = "workflow" | "verify" | "lock";

const SCENES = {
  /** Scattered messages and a sheet, gathered into one board. */
  workflow: (
    <>
      <path className={s.paper} d="M84 26h28a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H94l-7 6v-6h-3a5 5 0 0 1-5-5V31a5 5 0 0 1 5-5Z" />
      <rect className={s.paper} x="96" y="64" width="34" height="28" rx="4" />
      <path d="M96 73h34M107 64v28" />
      <path d="M144 60h24m-6-6 6 6-6 6" />
      <rect className={s.paper} x="184" y="30" width="58" height="60" rx="7" />
      <path d="M206 46h24M206 60h24M206 74h16" />
      <path className={s.accent} d="m193 46 2.5 2.5 4.5-5M193 60l2.5 2.5 4.5-5M193 74l2.5 2.5 4.5-5" />
    </>
  ),
  /** An answer checked against its source. */
  verify: (
    <>
      <rect className={s.paper} x="80" y="30" width="50" height="60" rx="7" />
      <path d="M91 46h28M91 58h28M91 70h16" />
      <path d="M130 60h16M174 60h16" strokeDasharray="1 5" />
      <circle className={`${s.paper} ${s.accent}`} cx="160" cy="60" r="12" />
      <path className={s.accent} d="m154.5 60.5 4 4 7.5-8.5" />
      <rect className={s.paper} x="190" y="34" width="52" height="52" rx="7" />
      <circle cx="205" cy="49" r="4" />
      <path d="m192 79 14-15 10 10 8-8 16 15" />
    </>
  ),
  /** A screen connected to data that is locked while it changes. */
  lock: (
    <>
      <rect className={s.paper} x="76" y="34" width="62" height="52" rx="7" />
      <path d="M76 47h62M90 62h34M90 73h20" />
      <path d="M150 60h22m-6-6 6 6-6 6" />
      <path className={s.paper} d="M188 40v40c0 5 12 9 26 9s26-4 26-9V40" />
      <ellipse className={s.paper} cx="214" cy="40" rx="26" ry="9" />
      <path className={s.accent} d="M208.5 65v-4a5.5 5.5 0 0 1 11 0v4" />
      <rect className={`${s.paper} ${s.accent}`} x="205" y="65" width="18" height="13" rx="3" />
    </>
  ),
};

/** Decorative: the card text says the same thing, so screen readers skip it. */
export function AiStrengthVisual({ kind }: { kind: AiVisualKind }) {
  return (
    <div className={`viz ${s.scene}`} aria-hidden="true">
      <svg viewBox="0 0 320 120">{SCENES[kind]}</svg>
    </div>
  );
}
