import { expect, test } from "vitest";
import { projects } from "@/data/projects";
import {
  filterProjects,
  getAdjacentProjects,
  getFeaturedProjects,
  getProjectBySlug,
  parseProjectType,
  type ProjectFilter,
} from "./projects";

test("parseProjectType accepts known types only", () => {
  expect(parseProjectType("app")).toBe("app");
  expect(parseProjectType("side-project")).toBe("side-project");
  for (const v of [null, undefined, "", "foo", "APP", "all"]) expect(parseProjectType(v)).toBe("all");
  expect(parseProjectType(["system", "app"])).toBe("system");
  expect(parseProjectType([])).toBe("all");
});

test("filterProjects by type", () => {
  const slugs = (f: ProjectFilter) => filterProjects(projects, f).map((p) => p.slug);
  expect(slugs("all")).toHaveLength(8);
  expect(slugs("app")).toEqual(["dance-notes"]);
  expect(slugs("website")).toEqual(["12-street", "jinnhorng", "dance-studio-websites"]);
  expect(slugs("system")).toEqual(["eagletrade", "12-street", "googoocard", "sd-event"]);
  expect(slugs("side-project")).toEqual(["dance-notes", "googoocard", "sd-event", "claude-office"]);
});

test("filterProjects sorts by order without mutating input", () => {
  const reversed = [...projects].reverse();
  expect(filterProjects(reversed, "all").map((p) => p.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  expect(reversed[0].order).toBe(8);
});

test("getAdjacentProjects has no wrap-around", () => {
  expect(getAdjacentProjects("dance-notes")).toMatchObject({ prev: null, next: { slug: "eagletrade" } });
  expect(getAdjacentProjects("claude-office")).toMatchObject({
    prev: { slug: "dance-studio-websites" },
    next: null,
  });
  expect(getAdjacentProjects("googoocard")).toMatchObject({
    prev: { slug: "12-street" },
    next: { slug: "jinnhorng" },
  });
});

test("getFeaturedProjects", () => {
  expect(getFeaturedProjects().map((p) => p.slug)).toEqual([
    "dance-notes",
    "eagletrade",
    "12-street",
    "googoocard",
    "sd-event",
  ]);
});

test("getProjectBySlug", () => {
  expect(getProjectBySlug("sd-event")?.title).toBe("SD Event");
  expect(getProjectBySlug("nope")).toBeUndefined();
});
