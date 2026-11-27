import {
  siDocker,
  siExpo,
  siFastapi,
  siFigma,
  siGit,
  siGithub,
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
const ICONS: Record<string, SimpleIcon> = {
  GitHub: siGithub,
  React: siReact,
  "React Native": siReact,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  "Next.js": siNextdotjs,
  "React Query": siReactquery,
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
  Zustand: { label: "Zu", bg: "#5b4636", fg: "#fff" },
  STOMP: { label: "ST", bg: "#6b4fd8", fg: "#fff" },
  SockJS: { label: "SJ", bg: "#111", fg: "#fff" },
  OpenAI: { label: "AI", bg: "#111", fg: "#fff" },
  Apify: { label: "Ap", bg: "#97d700", fg: "#111" },
  Slack: { label: "Sl", bg: "#4a154b", fg: "#fff" },
  WebSocket: { label: "WS", bg: "#6b4fd8", fg: "#fff" },
  "REST APIs": { label: "API", bg: "#d9480f", fg: "#fff" },
};

/** "OpenAI & Gemini APIs" → ["OpenAI", "Gemini"]; strips trailing " APIs". */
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
