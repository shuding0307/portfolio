import { profile, ui } from "@/content/site";
import { t, type Lang } from "@/lib/i18n";
import { Rich } from "./Rich";
import { SocialIcon } from "./SocialIcon";

export function SiteFooter({ lang }: { lang: Lang }) {
  return (
    <footer className="foot" id="contact">
      <div className="wrap">
        <h2>
          <Rich text={t(ui.footer, lang)} />
        </h2>
        <p className="foot-sub">{t(ui.footerSub, lang)}</p>
        <div className="links">
          <a className="ico" href={`mailto:${profile.email}`} aria-label="Email" title="Email">
            <SocialIcon kind="mail" />
          </a>
          <a className="ico" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
            <SocialIcon kind="github" />
          </a>
          <a className="ico" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
            <SocialIcon kind="linkedin" />
          </a>
          {profile.resume && <a href={profile.resume}>{t(ui.resume, lang)}</a>}
        </div>
        <small className="copyright">© 2026 Suhyeon Lee All rights reserved.</small>
      </div>
    </footer>
  );
}
