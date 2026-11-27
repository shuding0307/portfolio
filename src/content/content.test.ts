import { describe, expect, it } from "vitest";
import { plain } from "@/components/Rich";
import { pathFor, projectPath, ROLES } from "@/lib/i18n";
import { byStartDesc, featured, findProject, projectOrder, projects, projectsFor } from "./projects";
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

  it("leads the PM version with the Douzone scope work and the course project", () => {
    expect(projectOrder.pm.slice(0, 2)).toEqual(["baeugo", "uni-pass"]);
  });

  it("does not mention GA4 or React.memo anywhere", () => {
    const text = JSON.stringify(allContent);
    expect(text).not.toMatch(/GA4/i);
    expect(text).not.toMatch(/React\.memo|useMemo|memoiz/i);
  });

  it("marks unknown results as to-be-added instead of inventing them", () => {
    const tbd = projects.flatMap((p) =>
      Object.values(p.views).flatMap((v) => v?.details.filter((d) => d.tbd).map(() => p.id) ?? []),
    );
    expect(tbd).toEqual(expect.arrayContaining(["ttokttok"]));
  });
});

describe("project pages", () => {
  it("finds every listed project and nothing else", () => {
    for (const role of ROLES) for (const id of projectOrder[role]) expect(findProject(role, id)).not.toBeNull();
    expect(findProject("frontend", "baeugo")).toBeNull();
    expect(findProject("pm", "nope")).toBeNull();
  });

  it("only features projects the version actually lists", () => {
    for (const role of ROLES) for (const id of featured[role]) expect(projectOrder[role]).toContain(id);
  });

  it("sorts the full list newest first with unknown dates last", () => {
    const ids = byStartDesc(projectsFor("pm")).map((x) => x.project.id);
    expect(ids).toEqual(["baeugo", "augu", "tripick", "uni-pass", "ttokttok", "planu", "vsgg"]);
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
