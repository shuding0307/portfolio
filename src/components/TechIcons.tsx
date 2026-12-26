import {
  siClaude,
  siDocker,
  siExpo,
  siFastapi,
  siFigma,
  siGit,
  siGithub,
  siGithubactions,
  siDiscord,
  siGooglegemini,
  siGooglesheets,
  siJavascript,
  siKakao,
  siNextdotjs,
  siNodedotjs,
  siNotion,
  siOpenjdk,
  siPostgresql,
  siPytest,
  siPython,
  siReact,
  siReactquery,
  siRedis,
  siSass,
  siStorybook,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  type SimpleIcon,
} from "simple-icons";

/** Logo per tech name. Names without a logo in simple-icons get a lettered tile instead. */
/** OpenAI was dropped from simple-icons too (release 11.14.0, CC0); shown as GPT. */
const GPT: Pick<SimpleIcon, "path" | "hex"> = {
  hex: "111111",
  path: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z",
};

/** Slack was dropped from simple-icons, so its mark (from release 11.14.0, CC0) is kept here. */
const SLACK: Pick<SimpleIcon, "path" | "hex"> = {
  hex: "4A154B",
  path: "M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z",
};

const ICONS: Record<string, Pick<SimpleIcon, "path" | "hex">> = {
  Slack: SLACK,
  GPT,
  "OpenAI API": GPT,
  "Gemini API": siGooglegemini,
  "Claude Code": siClaude,
  Codex: GPT,
  "GitHub Actions": siGithubactions,
  pytest: siPytest,
  GitHub: siGithub,
  React: siReact,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  "Next.js": siNextdotjs,
  "TanStack Query": siReactquery,
  "Node.js": siNodedotjs,
  Storybook: siStorybook,
  Discord: siDiscord,
  "Google Sheets": siGooglesheets,
  "Tailwind CSS": siTailwindcss,
  "SCSS Modules": siSass,
  SCSS: siSass,
  Gemini: siGooglegemini,
  Vercel: siVercel,
  Expo: siExpo,
  FastAPI: siFastapi,
  Supabase: siSupabase,
  Java: siOpenjdk,
  Redis: siRedis,
  PostgreSQL: siPostgresql,
  Vite: siVite,
  Figma: siFigma,
  Notion: siNotion,
  "Kakao Maps": siKakao,
  Python: siPython,
  Docker: siDocker,
  Git: siGit,
};

const LETTERED: Record<string, { label: string; bg: string; fg: string }> = {
  "React Native": { label: "RN", bg: "#20232a", fg: "#61dafb" },
  Zustand: { label: "Zu", bg: "#5b4636", fg: "#fff" },
  STOMP: { label: "ST", bg: "#6b4fd8", fg: "#fff" },
  SockJS: { label: "SJ", bg: "#111", fg: "#fff" },
  RAG: { label: "RAG", bg: "#ff4f86", fg: "#fff" },
  Apify: { label: "Ap", bg: "#97d700", fg: "#111" },
  "REST APIs": { label: "API", bg: "#d9480f", fg: "#fff" },
};

/** "GPT & Gemini APIs" → ["GPT", "Gemini"]; strips trailing " APIs". */
export function splitStack(stack: string): string[] {
  return stack
    .split("·")
    .flatMap((part) => part.split("&"))
    .map((p) => p.replace(/\bAPIs?\b/g, "").trim())
    .filter(Boolean);
}

/** One logo (or a lettered tile when no logo exists), without the hover tooltip. */
export function TechLogo({ name }: { name: string }) {
  const icon = ICONS[name];
  const lettered = LETTERED[name];
  return icon ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={icon.path} fill={`#${icon.hex === "FFFFFF" ? "111111" : icon.hex}`} />
    </svg>
  ) : (
    <span
      className="tech-letter"
      aria-hidden="true"
      style={{ background: lettered?.bg ?? "#1d2756", color: lettered?.fg ?? "#fff" }}
    >
      {lettered?.label ?? name.slice(0, 2)}
    </span>
  );
}

/** A row of small square tech logos. Each shows its name on hover and to screen readers. */
export function TechIcons({ items, size = "md" }: { items: string[]; size?: "sm" | "md" }) {
  return (
    <ul className={`tech tech-${size}`}>
      {items.map((name) => {
        const icon = ICONS[name];
        const lettered = LETTERED[name];
        return (
          <li key={name} title={name}>
            {icon ? (
              <svg viewBox="0 0 24 24" role="img" aria-label={name}>
                <path d={icon.path} fill={`#${icon.hex === "FFFFFF" ? "111111" : icon.hex}`} />
              </svg>
            ) : (
              <span
                className="tech-letter"
                role="img"
                aria-label={name}
                style={{ background: lettered?.bg ?? "#1d2756", color: lettered?.fg ?? "#fff" }}
              >
                {lettered?.label ?? name.slice(0, 2)}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
