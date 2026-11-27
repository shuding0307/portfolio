import Link from "next/link";
import { projectsFor } from "@/content/projects";
import {
  awards,
  eyebrow,
  path,
  profile,
  roles,
  tagColors,
  teaching,
  ui,
} from "@/content/site";
import {
  LANGS,
  ROLES,
  pathFor,
  t,
  type Lang,
  type Role,
  type Text,
} from "@/lib/i18n";
import { Rich } from "./Rich";
import { SectionDots } from "./SectionDots";
import { CardTrack } from "./CardTrack";

function tagColor(item: Text): string {
  const key = typeof item === "string" ? item : item.en;
  return tagColors[key] ?? "#1d2756";
}

export function Portfolio({ role, lang }: { role: Role; lang: Lang }) {
  const copy = roles[role];
  const tx = (text: Text) => t(text, lang);
  const work = projectsFor(role);
  const dotIds = [
    "top",
    "strengths",
    "skills",
    "work",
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
        <nav className="nav">
          <div className="wrap">
            <b>
              {tx(profile.name)}
              <i>.</i>
            </b>
            <ul>
              {(["work", "skills", "awards", "path", "contact"] as const).map(
                (id) => (
                  <li key={id}>
                    <a href={`#${id}`}>{tx(ui.nav[id])}</a>
                  </li>
                ),
              )}
            </ul>
            <div className="role" role="group" aria-label={tx(ui.versionLabel)}>
              {ROLES.map((r) => (
                <Link
                  key={r}
                  href={pathFor(r, lang)}
                  aria-current={r === role ? "page" : undefined}
                >
                  {tx(roles[r].roleLabel)}
                </Link>
              ))}
            </div>
            <div className="lang" role="group" aria-label={tx(ui.langLabel)}>
              {LANGS.map((l) => (
                // Plain <a>: each language has its own root layout, so switching is a full page load anyway.
                <a
                  key={l}
                  href={pathFor(role, l)}
                  hrefLang={l}
                  aria-current={l === lang ? "page" : undefined}
                >
                  {l.toUpperCase()}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <header className="hero" id="top">
          <div className="wrap">
            <div className="eyebrow">
              {eyebrow.map((item, i) => (
                <span className="seg" key={i}>
                  {i === 0 && <span className="dot" aria-hidden="true" />}
                  <span>{tx(item)}</span>
                </span>
              ))}
            </div>
            <h1>
              <Rich text={tx(copy.headline)} />
            </h1>
            <p className="intro">{tx(copy.intro)}</p>
            <div className="cta">
              <a href="#work">{tx(ui.viewWork)}</a>
              {profile.resume && <a href={profile.resume}>{tx(ui.resume)}</a>}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
            <div className="bento">
              {copy.tiles.map((tile, i) => (
                <div
                  key={i}
                  className={["tile", tile.tone, tile.wide && "w2"]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {tile.spark && (
                    <div className="spark" aria-hidden="true">
                      {tile.spark.map((h, j) => (
                        <i key={j} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  )}
                  <div>
                    <div className="big">{tx(tile.big)}</div>
                    <div className="lbl">{tx(tile.label)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </header>

        <main id="main">
          <section className="band-white" id="strengths">
            <div className="wrap">
              <h2 className="sec-title">
                <b>{tx(ui.strengths)}</b>
                <small>{tx(copy.strengthsSub)}</small>
              </h2>
              <div className="caps">
                {copy.strengths.map((cap, i) => (
                  <article className="cap" key={i}>
                    <div className="cap-big">{tx(cap.big)}</div>
                    <h3>{tx(cap.title)}</h3>
                    <p>{tx(cap.body)}</p>
                    <div className="cap-tags">
                      {cap.tags.map((tag, j) => (
                        <span key={j}>{tx(tag)}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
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
                          <span
                            className="t"
                            key={j}
                            style={{ background: tagColor(item) }}
                          >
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

          <section className="band-gray" id="work">
            <div className="wrap">
              <h2 className="sec-title">
                <b>{tx(ui.work)}</b>
                <small>{tx(copy.workSub)}</small>
              </h2>
              <CardTrack label={tx(ui.work)} prevLabel={tx(ui.prev)} nextLabel={tx(ui.next)}>
                {work.map(({ project, view }) => (
                  <article
                    className={view.wide ? "proj wide" : "proj"}
                    key={project.id}
                  >
                    <div className="head">
                      <h3
                        className={
                          project.tone === "navy" ? "pill solo" : "pill"
                        }
                      >
                        {tx(project.name)}
                      </h3>
                      <span className="when">{tx(view.when)}</span>
                    </div>
                    <p>{tx(view.summary)}</p>
                    <div className="nums">
                      {view.highlights.map((h, i) => (
                        <span key={i}>
                          <Rich text={tx(h)} />
                        </span>
                      ))}
                    </div>
                    {view.stack && <div className="stack">{view.stack}</div>}
                    <details className="pd">
                      <summary>
                        <span>{tx(ui.details)}</span>
                      </summary>
                      {view.cases?.map((c, i) => (
                        <div className="case" key={`case-${i}`}>
                          <h4>
                            <span className="case-n">{i + 1}</span>
                            {tx(c.title)}
                          </h4>
                          <dl>
                            <div className="ps">
                              <dt>{tx(ui.problem)}</dt>
                              <dd>{tx(c.problem)}</dd>
                            </div>
                            <div className="ps">
                              <dt>
                                {tx(role === "pm" ? ui.did : ui.solution)}
                              </dt>
                              <dd>{tx(c.solution)}</dd>
                            </div>
                            {c.result && (
                              <div className="ps">
                                <dt>{tx(ui.result)}</dt>
                                <dd>{tx(c.result)}</dd>
                              </div>
                            )}
                          </dl>
                        </div>
                      ))}
                      {view.details.length > 0 && (
                        <dl>
                          {view.details.map((d, i) => (
                            <div className="ps" key={i}>
                              <dt>{tx(d.label)}</dt>
                              <dd className={d.tbd ? "tbd" : undefined}>
                                {tx(d.body)}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </details>
                    {view.links && (
                      <div className="plinks">
                        {view.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {tx(link.label)} ↗
                          </a>
                        ))}
                      </div>
                    )}
                    {project.live && (
                      <a
                        className="live"
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {tx(ui.live)}
                      </a>
                    )}
                  </article>
                ))}
              </CardTrack>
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
                <div className="logo" aria-hidden="true">
                  <span>
                    {tx(ui.logo)
                      .split("\n")
                      .map((line, i) => (
                        <span key={i} style={{ display: "block" }}>
                          {line}
                        </span>
                      ))}
                    <small>{tx(ui.logoSub)}</small>
                  </span>
                </div>
                <div className="tl">
                  {path.map((item, i) => (
                    <div key={i}>
                      <span className="d">{tx(item.when)}</span>
                      <div className="tx">
                        <strong>{tx(item.title)}</strong>
                        <span className="s">{tx(item.sub)}</span>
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
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              {profile.resume && <a href={profile.resume}>{tx(ui.resume)}</a>}
            </div>
          </div>
        </footer>
      </div>
      <SectionDots
        label={tx(ui.sectionsLabel)}
        dots={dotIds.map((id) => ({ id, label: tx(ui.dots[id]) }))}
      />
    </div>
  );
}
