import Link from "next/link";
import { findProject, isPink, projectOrder, projects } from "@/content/projects";
import { ui } from "@/content/site";
import { pathFor, projectPath, t, type Lang, type Role, type Text } from "@/lib/i18n";
import { Rich } from "./Rich";
import { When } from "./When";
import { SiteFooter } from "./SiteFooter";
import { SiteNav } from "./SiteNav";
import { splitStack, TechIcons } from "./TechIcons";

/** A project's own page: summary, every problem → solution case, context, and prev/next. */
export function ProjectDetail({ role, lang, id }: { role: Role; lang: Lang; id: string }) {
  const found = findProject(role, id);
  if (!found) throw new Error(`No ${role} project "${id}"`);
  const { project, view } = found;
  const tx = (text: Text) => t(text, lang);
  const home = pathFor(role, lang);

  const order = projectOrder[role];
  const index = order.indexOf(id);
  const neighbour = (offset: number) => {
    const otherId = order[index + offset];
    const other = otherId ? projects.find((p) => p.id === otherId) : undefined;
    return other ? { href: projectPath(role, lang, other.id), name: tx(other.name) } : null;
  };
  const prev = neighbour(-1);
  const next = neighbour(1);

  // Switching version keeps you on this project when the other version shows it too.
  const roleHref = (r: Role) => (findProject(r, id) ? projectPath(r, lang, id) : pathFor(r, lang));

  return (
    <div className="site">
      <div className="pf pf-detail">
        <a className="skip" href="#main">
          {tx(ui.skip)}
        </a>
        <SiteNav
          role={role}
          lang={lang}
          home={home}
          roleHref={roleHref}
          langHref={(l) => projectPath(role, l, id)}
        />

        <main id="main">
          <header className="band-white pdp-head">
            <div className="wrap">
              <Link className="back" href={`${home}#work`}>
                ← {tx(ui.backToList)}
              </Link>
              <div className="head">
                <h1 className={isPink(role, project) ? "pill" : "pill solo"}>{tx(project.name)}</h1>
                {project.logo && (
                  // eslint-disable-next-line @next/next/no-img-element -- small static logo
                  <img className="co-logo" src={project.logo.src} alt={project.logo.alt} width={project.logo.width} height={project.logo.height} />
                )}
                <When text={tx(view.when)} />
              </div>
              <p className="lead">{tx(view.summary)}</p>
              <div className="nums">
                {view.highlights.map((h, i) => (
                  <span key={i}>
                    <Rich text={tx(h)} />
                  </span>
                ))}
              </div>
              {view.stack && <TechIcons items={splitStack(view.stack)} />}
              {(view.links || project.live) && (
                <div className="plinks">
                  {project.live && (
                    <a className="live" href={project.live} target="_blank" rel="noopener noreferrer">
                      {tx(ui.live)}
                    </a>
                  )}
                  {view.links?.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                      {tx(link.label)} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </header>

          <section className="band-gray pdp-body">
            <div className="wrap">
              {project.background && (
                <section className="pdp-block" aria-labelledby="bg">
                  <h2 className="pdp-h" id="bg">
                    {tx(ui.background)}
                  </h2>
                  <div className="pdp-card">
                    <dl className="pd-rows">
                      <div className="ps">
                        <dt>{tx(ui.business)}</dt>
                        <dd>{tx(project.background.business)}</dd>
                      </div>
                      <div className="ps">
                        <dt>{tx(ui.pain)}</dt>
                        <dd>{tx(project.background.pain)}</dd>
                      </div>
                    </dl>
                  </div>
                </section>
              )}

              {view.cases && view.cases.length > 0 && (
                <section className="pdp-block" aria-labelledby="cases">
                  <h2 className="pdp-h" id="cases">
                    {tx(ui.problemsAndSolutions)}
                  </h2>
                  {view.cases.map((c, i) => (
                    <article className="pdp-card case" key={i}>
                      <h3>
                        <span className="case-n">{i + 1}</span>
                        {tx(c.title)}
                      </h3>
                      <dl className="pd-rows">
                        <div className="ps">
                          <dt>{tx(ui.problem)}</dt>
                          <dd>{tx(c.problem)}</dd>
                        </div>
                        <div className="ps">
                          <dt>{tx(role === "pm" ? ui.did : ui.solution)}</dt>
                          <dd>{tx(c.solution)}</dd>
                        </div>
                        {c.result && (
                          <div className="ps">
                            <dt>{tx(ui.result)}</dt>
                            <dd>{tx(c.result)}</dd>
                          </div>
                        )}
                      </dl>
                    </article>
                  ))}
                </section>
              )}

              {project.outcome && (
                <section className="pdp-block" aria-labelledby="outcome">
                  <h2 className="pdp-h" id="outcome">
                    {tx(ui.outcome)}
                  </h2>
                  <div className="pdp-card">
                    <ul className="wins">
                      {project.outcome.wins.map((w, i) => (
                        <li key={i}>{tx(w)}</li>
                      ))}
                    </ul>
                    {project.outcome.lesson && (
                      <p className="lesson">
                        <b>{tx(ui.lesson)}</b> {tx(project.outcome.lesson)}
                      </p>
                    )}
                  </div>
                  {project.outcome.miss && (
                    <div className="pdp-card retro">
                      <dl className="pd-rows">
                        <div className="ps">
                          <dt>{tx(ui.miss)}</dt>
                          <dd>{tx(project.outcome.miss.what)}</dd>
                        </div>
                        {project.outcome.miss.next && (
                          <div className="ps">
                            <dt>{tx(ui.nextTime)}</dt>
                            <dd>{tx(project.outcome.miss.next)}</dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  )}
                </section>
              )}

              {view.details.length > 0 && (
                <section className="pdp-block" aria-labelledby="about">
                  <h2 className="pdp-h" id="about">
                    {tx(ui.aboutProject)}
                  </h2>
                  <div className="pdp-card">
                    <dl className="pd-rows">
                      {view.details.map((d, i) => (
                        <div className="ps" key={i}>
                          <dt>{tx(d.label)}</dt>
                          <dd className={d.tbd ? "tbd" : undefined}>{tx(d.body)}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </section>
              )}

              <nav className="pager" aria-label={tx(ui.moreProjects)}>
                {prev ? (
                  <Link href={prev.href} className="pager-prev">
                    <small>{tx(ui.prevProject)}</small>
                    <span>← {prev.name}</span>
                  </Link>
                ) : (
                  <span />
                )}
                {next ? (
                  <Link href={next.href} className="pager-next">
                    <small>{tx(ui.nextProject)}</small>
                    <span>{next.name} →</span>
                  </Link>
                ) : (
                  <Link href={`${home}#work`} className="pager-next">
                    <small>{tx(ui.moreProjects)}</small>
                    <span>{tx(ui.backToList)} →</span>
                  </Link>
                )}
              </nav>
            </div>
          </section>
        </main>

        <SiteFooter lang={lang} />
      </div>
    </div>
  );
}
