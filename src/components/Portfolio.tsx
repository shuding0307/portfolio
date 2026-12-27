import { byStartDesc, featured, isPink, projectsFor } from "@/content/projects";
import {
  awards,
  path,
  profile,
  roles,
  teaching,
  ui,
} from "@/content/site";
import {
  pathFor,
  projectPath,
  t,
  type Lang,
  type Role,
  type Text,
} from "@/lib/i18n";
import { ProjectList } from "./ProjectList";
import { Rich } from "./Rich";
import { StrengthCard } from "./StrengthCard";
import { StrengthVisual } from "./StrengthVisual";
import { splitStack, TechIcons, TechLogo } from "./TechIcons";
import { SectionDots } from "./SectionDots";
import { SiteFooter } from "./SiteFooter";
import { SiteNav } from "./SiteNav";

function logoKey(item: Text): string {
  return typeof item === "string" ? item : item.en;
}

export function Portfolio({ role, lang }: { role: Role; lang: Lang }) {
  const copy = roles[role];
  const tx = (text: Text) => t(text, lang);
  const work = projectsFor(role);
  const dotIds = [
    "top",
    "strengths",
    ...(copy.howIWork ? (["how"] as const) : []),
    "work",
    "skills",
    "awards",
    "path",
    "contact",
  ] as const;

  return (
    <div className="site">
      <div className="pf">
        <a className="skip" href="#main">
          {tx(ui.skip)}
        </a>
        <SiteNav
          role={role}
          lang={lang}
          home=""
          roleHref={(r) => pathFor(r, lang)}
          langHref={(l) => pathFor(role, l)}
        />

        <header className="hero" id="top">
          <span className="blob b1" aria-hidden="true" />
          <span className="blob b2" aria-hidden="true" />
          <div className="wrap">
            {/* eslint-disable-next-line @next/next/no-img-element -- small static profile photo */}
            <img className="hero-photo" src="/profile.jpg" alt={tx(profile.name)} width={533} height={800} />
            <div className="hero-id">
              <span className="hero-kicker">{tx(copy.kicker)}</span>
              <span className="hero-name">{tx(profile.name)}</span>
            </div>
            <h1>
              <Rich text={tx(copy.headline)} />
            </h1>
          </div>
          <div className="cta hero-cta">
            <a href="#strengths">{tx(ui.viewMore)}</a>
            {profile.resume && <a href={profile.resume}>{tx(ui.resume)}</a>}
          </div>
        </header>

        <main id="main">
          <section className="band-white" id="strengths">
            <div className="wrap">
              <h2 className="sec-title">
                <b>{tx(ui.strengths)}</b>
                {copy.strengthsSub && <small>{tx(copy.strengthsSub)}</small>}
              </h2>
              <div className="caps">
                {copy.strengths.map((cap, i) => (
                  <StrengthCard
                    key={i}
                    visual={cap.visual ? <StrengthVisual kind={cap.visual} lang={lang} /> : undefined}
                    label={cap.label ? tx(cap.label) : undefined}
                    title={tx(cap.title)}
                    summary={cap.summary ? tx(cap.summary) : undefined}
                    body={tx(cap.body)}
                    projects={cap.projects ? tx(cap.projects) : undefined}
                    moreLabel={tx(ui.moreDetails)}
                    closeLabel={tx(ui.closeDialog)}
                  />
                ))}
              </div>
            </div>
          </section>

          {copy.howIWork && (
            <section className="band-blush" id="how">
              <div className="wrap">
                <h2 className="sec-title">
                  <b>{tx(ui.how)}</b>
                  <small>{tx(ui.howSub)}</small>
                </h2>
                <ol className="how">
                  {copy.howIWork.map((step, i) => (
                    <li key={i}>
                      <span className="how-n" aria-hidden="true">{i + 1}</span>
                      <h3>{tx(step.title)}</h3>
                      <p>{tx(step.body)}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          )}

          <section className="band-gray" id="work">
            <div className="wrap">
              <h2 className="sec-title">
                <b>{tx(ui.work)}</b>
              </h2>
              <ProjectList
                labels={{ featured: tx(ui.showFeatured), all: tx(ui.showAll), group: tx(ui.filterLabel) }}
                allOrder={byStartDesc(work).map(({ project }) => project.id)}
                rows={work.map(({ project, view }) => ({
                  id: project.id,
                  href: projectPath(role, lang, project.id),
                  name: tx(project.name),
                  tagline: project.tagline ? tx(project.tagline) : undefined,
                  icons:
                    (role === "frontend" || role === "ai") && view.stack ? (
                      <TechIcons items={splitStack(view.stack).slice(0, 5)} size="sm" />
                    ) : undefined,
                  navy: !isPink(role, project),
                  when: tx(view.when),
                  chips: view.highlights.slice(0, 3).map(tx),
                  featured: featured[role].includes(project.id),
                  logo: project.logo ? { src: project.logo.src, alt: project.logo.alt } : undefined,
                }))}
              />
            </div>
          </section>

          <section className="band-blush" id="skills">
            <div className="wrap">
              <h2 className="sec-title">
                <b>{tx(ui.skills)}</b>
                <small>{tx(copy.skillsSub)}</small>
              </h2>
              <div className="card">
                <dl className="skills">
                  {copy.skills.map((row, i) => (
                    <div key={i} style={{ display: "contents" }}>
                      <dt>{tx(row.group)}</dt>
                      <dd>
                        {row.items.map((item, j) => (
                          <span className="skill" key={j}>
                            <TechLogo name={logoKey(item)} />
                            {tx(item)}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          <section className="band-white" id="awards">
            <div className="wrap">
              <h2 className="sec-title">
                <b>{tx(ui.awardsTitle)}</b>
                <small>{tx(ui.awardsSub)}</small>
              </h2>
              <div className="honors">
                <div className="hcol">
                  <h3>{tx(ui.awardsCol)}</h3>
                  {awards.map((a, i) => (
                    <div className="aw" key={i}>
                      <span className="yr">{a.year}</span>
                      <div>
                        <strong>{tx(a.title)}</strong>
                        <span>{tx(a.detail)}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="hcol">
                  <h3>{tx(ui.teachingCol)}</h3>
                  {teaching.map((item, i) => (
                    <div className="teach" key={i}>
                      <strong>{tx(item.title)}</strong>
                      <span className="where">{tx(item.where)}</span>
                      <p>{tx(item.body)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="band-navy" id="path">
            <div className="wrap">
              <h2 className="sec-title">
                <b>{tx(ui.pathTitle)}</b>
                <small>{tx(ui.pathSub)}</small>
              </h2>
              <div className="path">
                <div className="logo">
                  <span>
                    {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
                    <img src="/logos/douzone.png" alt="Douzone Bizon" width={143} height={21} />
                  </span>
                </div>
                <div className="tl">
                  {path.map((item, i) => (
                    <div key={i}>
                      <span className="d">{tx(item.when)}</span>
                      <div className="tx">
                        <strong>{tx(item.title)}</strong>
                        <span className="s">{tx(item.sub)}</span>
                        {item.stack && <TechIcons items={item.stack} size="sm" />}
                        {item.bullets && (
                          <details className="dzd">
                            <summary>
                              <span>{tx(ui.keyResp)}</span>
                            </summary>
                            <ul className="dz">
                              {item.bullets.map((b, j) => (
                                <li key={j}>{tx(b)}</li>
                              ))}
                            </ul>
                          </details>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter lang={lang} />
      </div>
      <SectionDots
        label={tx(ui.sectionsLabel)}
        dots={dotIds.map((id) => ({ id, label: tx(ui.dots[id]) }))}
      />
    </div>
  );
}
