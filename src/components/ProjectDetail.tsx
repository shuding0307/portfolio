import Link from "next/link";
import { findProject, projectOrder, projects } from "@/content/projects";
import { ui } from "@/content/site";
import { pathFor, projectPath, t, type Lang, type Role, type Text } from "@/lib/i18n";
import { Rich } from "./Rich";
import { SiteFooter } from "./SiteFooter";
import { SiteNav } from "./SiteNav";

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
                <h1 className={project.tone === "navy" ? "pill solo" : "pill"}>{tx(project.name)}</h1>
                <span className="when">{tx(view.when)}</span>
              </div>
              <p className="lead">{tx(view.summary)}</p>
              <div className="nums">
                {view.highlights.map((h, i) => (
                  <span key={i}>
                    <Rich text={tx(h)} />
                  </span>
                ))}
              </div>
              {view.stack && <div className="stack">{view.stack}</div>}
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
              {view.cases?.map((c, i) => (
                <article className="pdp-card case" key={i}>
                  <h2>
                    <span className="case-n">{i + 1}</span>
                    {tx(c.title)}
                  </h2>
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

              {view.details.length > 0 && (
                <article className="pdp-card">
                  {view.cases && view.cases.length > 0 && <h2>{tx(ui.aboutProject)}</h2>}
                  <dl className="pd-rows">
                    {view.details.map((d, i) => (
                      <div className="ps" key={i}>
                        <dt>{tx(d.label)}</dt>
                        <dd className={d.tbd ? "tbd" : undefined}>{tx(d.body)}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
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
