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
/** Slack was dropped from simple-icons, so its mark (from release 11.14.0, CC0) is kept here. */
const SLACK: Pick<SimpleIcon, "path" | "hex"> = {
  hex: "4A154B",
  path: "M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z",
};

const ICONS: Record<string, Pick<SimpleIcon, "path" | "hex">> = {
  Slack: SLACK,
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
