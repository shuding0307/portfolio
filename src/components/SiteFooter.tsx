import { profile, ui } from "@/content/site";
import { t, type Lang } from "@/lib/i18n";
import { Rich } from "./Rich";

export function SiteFooter({ lang }: { lang: Lang }) {
  return (
    <footer className="foot" id="contact">
      <div className="wrap">
        <h2>
          <Rich text={ui.footer} />
        </h2>
        <p>
          <a className="mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </p>
        <div className="links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          {profile.resume && <a href={profile.resume}>{t(ui.resume, lang)}</a>}
        </div>
      </div>
    </footer>
  );
}
