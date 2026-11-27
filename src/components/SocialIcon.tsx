import { siGithub } from "simple-icons";

const LINKEDIN =
  "M4 0h16a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4zM6.5 4.9a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM4.9 9.6h3.2v9.6H4.9zM10.4 9.6h3v1.4c.5-.9 1.6-1.6 3.1-1.6 3 0 3.6 2 3.6 4.5v5.3h-3.2v-4.7c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4v4.8h-3.2z";

/** Brand mark in the current text colour. LinkedIn is no longer in simple-icons, so its path is drawn here. */
export function SocialIcon({ kind }: { kind: "github" | "linkedin" }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor" fillRule="evenodd">
      <path d={kind === "github" ? siGithub.path : LINKEDIN} />
    </svg>
  );
}
