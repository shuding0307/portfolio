import type { Metadata } from "next";
import { plain } from "@/components/Rich";
import { findProject } from "@/content/projects";
import { roles } from "@/content/site";
import { isKoreanOnly, pathFor, projectPath, t, type Lang, type Role } from "@/lib/i18n";

export function pageMetadata(role: Role, lang: Lang): Metadata {
  const copy = roles[role];
  const title = t(copy.title, lang);
  const description = plain(t(copy.headline, lang));
  return {
    title,
    description,
    alternates: {
      canonical: pathFor(role, lang),
      ...(!isKoreanOnly(role) && { languages: { en: pathFor(role, "en"), ko: pathFor(role, "ko") } }),
    },
    openGraph: { title, description, type: "website", locale: lang === "en" ? "en_US" : "ko_KR" },
  };
}

export function projectMetadata(role: Role, lang: Lang, id: string): Metadata {
  const found = findProject(role, id);
  if (!found) return {};
  const name = t(found.project.name, lang);
  const title = `${name} · ${t(roles[role].title, lang)}`;
  const description = t(found.view.summary, lang);
  return {
    title,
    description,
    alternates: {
      canonical: projectPath(role, lang, id),
      ...(!isKoreanOnly(role) && {
        languages: { en: projectPath(role, "en", id), ko: projectPath(role, "ko", id) },
      }),
    },
    openGraph: { title, description, type: "article", locale: lang === "en" ? "en_US" : "ko_KR" },
  };
}
