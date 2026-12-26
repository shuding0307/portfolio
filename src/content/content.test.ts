import { describe, expect, it } from "vitest";
import { plain } from "@/components/Rich";
import { pathFor, projectPath, ROLES } from "@/lib/i18n";
import { byStartDesc, featured, findProject, projectOrder, projects, projectsFor } from "./projects";
import { splitWhen } from "@/lib/when";
import * as site from "./site";

const HANGUL = /[ㄱ-ㆎ가-힣]/;

/** Every { en, ko } pair anywhere in the content. */
function localizedPairs(value: unknown, at = "root"): { at: string; en: string; ko: string }[] {
  if (value === null || typeof value !== "object") return [];
  const keys = Object.keys(value);
  if (keys.length === 2 && keys.includes("en") && keys.includes("ko")) {
    const v = value as { en: unknown; ko: unknown };
    return [{ at, en: String(v.en), ko: String(v.ko) }];
  }
  return keys.flatMap((k) => localizedPairs((value as Record<string, unknown>)[k], `${at}.${k}`));
}

const allContent = { site, projects };
const pairs = localizedPairs(allContent);

describe("content", () => {
  it("has both languages filled in for every string", () => {
    expect(pairs.length).toBeGreaterThan(100);
    for (const p of pairs) {
      expect(p.en.trim(), `${p.at}.en`).not.toBe("");
      expect(p.ko.trim(), `${p.at}.ko`).not.toBe("");
    }
  });

  it("keeps Korean out of the English version", () => {
    for (const p of pairs) expect(HANGUL.test(p.en), `${p.at}.en: ${p.en}`).toBe(false);
  });

  it("resolves every project in each version's order, without duplicates", () => {
    for (const role of ROLES) {
      expect(() => projectsFor(role)).not.toThrow();
      expect(new Set(projectOrder[role]).size).toBe(projectOrder[role].length);
    }
  });

  it("leads the PM version with Augu and the Douzone scope work, and features neither uni-pass nor 똑똑이", () => {
    expect(projectOrder.pm.slice(0, 2)).toEqual(["augu", "baeugo"]);
    expect(featured.pm).toEqual(["augu", "baeugo", "tripick", "planu"]);
  });

  it("features VSGG, Douzone, Tripick and PlanU in the developer version and keeps FatePet in the full list, without Augu", () => {
    expect(featured.frontend).toEqual(["vsgg", "baeugo", "tripick", "planu"]);
    expect(projectOrder.frontend).toContain("fatepet");
    expect(projectOrder.frontend).not.toContain("augu");
  });

  it("does not mention GA4 or React.memo anywhere", () => {
    const text = JSON.stringify(allContent);
    expect(text).not.toMatch(/GA4/i);
    expect(text).not.toMatch(/React\.memo|useMemo|memoiz/i);
  });

  it("marks unknown results as to-be-added instead of inventing them", () => {
    const tbd = projects.flatMap((p) => Object.values(p.views).flatMap((v) => v?.details.filter((d) => d.tbd) ?? []));
    for (const d of tbd) {
      expect(d.body).toMatchObject({ en: expect.stringMatching(/^To be added/), ko: expect.stringMatching(/^추가 예정/) });
    }
  });
});

describe("project pages", () => {
  it("finds every listed project and nothing else", () => {
    for (const role of ROLES) for (const id of projectOrder[role]) expect(findProject(role, id)).not.toBeNull();
    expect(findProject("frontend", "uni-pass")).toBeNull();
    expect(findProject("pm", "nope")).toBeNull();
  });

  it("only features projects the version actually lists", () => {
    for (const role of ROLES) for (const id of featured[role]) expect(projectOrder[role]).toContain(id);
  });

  it("sorts the full list newest first with unknown dates last", () => {
    const ids = byStartDesc(projectsFor("pm")).map((x) => x.project.id);
    expect(ids).toEqual(["augu", "baeugo", "tripick", "uni-pass", "ttokttok", "planu", "vsgg"]);
  });

  it("starts every project's period line with a year, so the date can sit on top", () => {
    for (const p of projects)
      for (const v of Object.values(p.views)) {
        for (const lang of ["en", "ko"] as const) {
          const when = typeof v.when === "string" ? v.when : v.when[lang];
          expect(splitWhen(when).date, `${p.id} ${lang}`).toMatch(/20\d\d/);
        }
      }
  });

  it("serves the Problem Solver version with the Tech PM projects", () => {
    expect([...projectOrder.problemSolver].sort()).toEqual([...projectOrder.pm].sort());
    expect(featured.problemSolver).toEqual(["augu", "baeugo", "vsgg", "tripick", "planu"]);
    expect(findProject("problemSolver", "augu")?.view).toBe(findProject("pm", "augu")?.view);
    expect(site.roles.problemSolver.strengths[0]).toBe(site.roles.pm.strengths[0]);
    expect(site.roles.problemSolver.strengths[1].title).toMatchObject({ ko: "핵심 문제에 집중해 실행 가능한 MVP를 설계합니다" });
    expect(projectPath("problemSolver", "ko", "augu")).toBe("/problemSolver/projects/augu");
    expect(pathFor("problemSolver", "en")).toBe("/problemSolver");
    expect(pathFor("problemSolver", "ko")).toBe("/problemSolver");
  });

  it("serves the AI version with its own views, falling back to the frontend view", () => {
    expect(projectOrder.ai).toEqual(["collapia", "augu", "baeugo", "uni-pass", "vsgg", "planu"]);
    expect(findProject("ai", "augu")?.view).toBe(projects.find((p) => p.id === "augu")?.views.ai);
    expect(findProject("ai", "baeugo")?.view).toBe(findProject("frontend", "baeugo")?.view);
    expect(pathFor("ai", "ko")).toBe("/ai");
    expect(projectPath("ai", "ko", "collapia")).toBe("/ai/projects/collapia");
  });

  it("keeps COLLAPIA in the AI version only, without a repo link", () => {
    for (const role of ROLES) expect(projectOrder[role].includes("collapia")).toBe(role === "ai");
    expect(JSON.stringify(findProject("ai", "collapia"))).not.toMatch(/github\.com/);
  });

  it("builds project paths under each version", () => {
    expect(projectPath("pm", "ko", "tripick")).toBe("/ko/pm/projects/tripick");
    expect(projectPath("frontend", "en", "vsgg")).toBe("/frontend/projects/vsgg");
  });
});

describe("helpers", () => {
  it("strips rich-text markup for metadata", () => {
    expect(plain("a **b** ==c==")).toBe("a b c");
  });

  it("puts English at the root and Korean under /ko", () => {
    expect(pathFor("pm", "en")).toBe("/pm");
    expect(pathFor("frontend", "ko")).toBe("/ko/frontend");
  });
});
