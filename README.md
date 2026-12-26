# Suhyeon Lee · Portfolio

One site, several versions:

| Path | Version |
| --- | --- |
| `/frontend` · `/ko/frontend` | Frontend developer: measure, improve, prove it with numbers |
| `/pm` · `/ko/pm` | Technical PM: define the real problem, scope it, close it out |
| `/ai` | AI development, for applications. Korean only, not linked from the other versions |

Each project also has its own page: `/<version>/projects/<id>` (e.g. `/ko/pm/projects/tripick`). The home page lists projects as one-line rows that link there.

`/` redirects to `/frontend`, `/ko` to `/ko/frontend`. English lives at the root, Korean under `/ko`.

## Editing content

All copy lives in two files. Each string has `en` and `ko`.

- `src/content/projects.ts`: project cards. Each project has a `frontend`, `pm` and/or `ai` view (`/ai` falls back to the `frontend` view); `projectOrder` sets which projects each version shows, in what order, and which project pages get built. Use `cases` for problem → solution stories (as many as needed). Mark unknown facts with `tbd: true` instead of guessing.
- `src/content/site.ts`: hero, strengths, skills, awards, teaching, path, links. Set `profile.resume` to `"/resume.pdf"` (file in `public/`) to show the résumé buttons.

Rich text: `**bold**`, `==highlight==`.

## Commands

```bash
npm run dev     # http://localhost:3000
npm test        # content checks: both languages filled, no Korean in EN, project order resolves
npm run build
```

Built with Next.js (App Router, static), TypeScript and plain CSS. Design: A+C mix mockup (pink + navy).
