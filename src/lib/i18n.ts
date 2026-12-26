export const LANGS = ["en", "ko"] as const;
export type Lang = (typeof LANGS)[number];

export const ROLES = ["frontend", "pm", "problemSolver", "ai"] as const;
export type Role = (typeof ROLES)[number];

/** Versions made for one kind of application: Korean only, at the root, and not linked from the other versions. */
export function isKoreanOnly(role: Role): boolean {
  return role === "problemSolver" || role === "ai";
}

/** A string shown in both languages. A plain string is the same in both (tech names, numbers). */
export type Localized = { en: string; ko: string };
export type Text = string | Localized;

export function t(text: Text, lang: Lang): string {
  return typeof text === "string" ? text : text[lang];
}

/** Path for a role page in a language. English lives at the root, Korean under /ko. Korean-only versions also live at the root. */
export function pathFor(role: Role, lang: Lang): string {
  return lang === "en" || isKoreanOnly(role) ? `/${role}` : `/ko/${role}`;
}

/** Path for a project's own page within a version. */
export function projectPath(role: Role, lang: Lang, id: string): string {
  return `${pathFor(role, lang)}/projects/${id}`;
}
