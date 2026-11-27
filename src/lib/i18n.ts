export const LANGS = ["en", "ko"] as const;
export type Lang = (typeof LANGS)[number];

export const ROLES = ["frontend", "pm"] as const;
export type Role = (typeof ROLES)[number];

/** A string shown in both languages. A plain string is the same in both (tech names, numbers). */
export type Localized = { en: string; ko: string };
export type Text = string | Localized;

export function t(text: Text, lang: Lang): string {
  return typeof text === "string" ? text : text[lang];
}

/** Path for a role page in a language. English lives at the root, Korean under /ko. */
export function pathFor(role: Role, lang: Lang): string {
  return lang === "en" ? `/${role}` : `/ko/${role}`;
}

/** Path for a project's own page within a version. */
export function projectPath(role: Role, lang: Lang, id: string): string {
  return `${pathFor(role, lang)}/projects/${id}`;
}
