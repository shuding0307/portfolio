import type { Metadata } from "next";
import { plain } from "@/components/Rich";
import { roles } from "@/content/site";
import { pathFor, t, type Lang, type Role } from "@/lib/i18n";

export function pageMetadata(role: Role, lang: Lang): Metadata {
  const copy = roles[role];
  const title = t(copy.title, lang);
  const description = plain(t(copy.headline, lang));
  return {
    title,
    description,
    alternates: {
      canonical: pathFor(role, lang),
      languages: { en: pathFor(role, "en"), ko: pathFor(role, "ko") },
    },
    openGraph: { title, description, type: "website", locale: lang === "en" ? "en_US" : "ko_KR" },
  };
}
