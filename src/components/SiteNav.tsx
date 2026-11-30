import Link from "next/link";
import { profile, roles, ui } from "@/content/site";
import { LANGS, ROLES, t, type Lang, type Role } from "@/lib/i18n";

/**
 * Top bar shared by the home page and project pages.
 * `home` is the version's home path ("" when already on it), so section links work from project pages too.
 */
export function SiteNav({
  role,
  lang,
  home,
  roleHref,
  langHref,
}: {
  role: Role;
  lang: Lang;
  home: string;
  roleHref: (r: Role) => string;
  langHref: (l: Lang) => string;
}) {
  const tx = (text: { en: string; ko: string } | string) => t(text, lang);
  return (
    <nav className="nav">
      <div className="wrap">
        <b>
          <Link href={home || "#top"} className="brand">
            {tx(profile.name)}
            <i>.</i>
          </Link>
        </b>
        <ul>
          {(["work", "skills", "awards", "path", "contact"] as const).map((id) => (
            <li key={id}>
              <a href={`${home}#${id}`}>{tx(ui.nav[id])}</a>
            </li>
          ))}
        </ul>
        {role !== "problemSolver" && (
          <div className="role" role="group" aria-label={tx(ui.versionLabel)}>
            {ROLES.filter((r) => r !== "problemSolver").map((r) => (
              <Link key={r} href={roleHref(r)} aria-current={r === role ? "page" : undefined}>
                {tx(roles[r].roleLabel)}
              </Link>
            ))}
          </div>
        )}
        {role !== "problemSolver" && (
          <div className="lang" role="group" aria-label={tx(ui.langLabel)}>
            {LANGS.map((l) => (
              // Plain <a>: each language has its own root layout, so switching is a full page load anyway.
              <a key={l} href={langHref(l)} hrefLang={l} aria-current={l === lang ? "page" : undefined}>
                {l.toUpperCase()}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
