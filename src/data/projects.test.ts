import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { projects } from "./projects";

const bySlug = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`missing project ${slug}`);
  return p;
};

test("has the 8 projects from the spec in order", () => {
  expect(projects.map((p) => p.slug)).toEqual([
    "dance-notes",
    "eagletrade",
    "12-street",
    "googoocard",
    "jinnhorng",
    "sd-event",
    "dance-studio-websites",
    "claude-office",
  ]);
  expect(projects.map((p) => p.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
});

test("slugs are url-safe and unique", () => {
  for (const p of projects) expect(p.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
});

test("featured defaults match spec", () => {
  expect(projects.filter((p) => p.featured).map((p) => p.slug)).toEqual([
    "dance-notes",
    "eagletrade",
    "12-street",
    "googoocard",
    "sd-event",
  ]);
});

test("notices only on 12-street and sd-event", () => {
  expect(projects.filter((p) => p.notice).map((p) => p.slug)).toEqual(["12-street", "sd-event"]);
  expect(bySlug("12-street").notice).toContain("不是測試站");
  expect(bySlug("sd-event").notice).toContain("沒有串金流");
});

test("numbers match the spec", () => {
  expect(bySlug("eagletrade").results).toContain("462 家企業客戶使用中");
  const sd = bySlug("sd-event").results;
  expect(sd[0]).toContain("174 人報名");
  expect(sd[0]).toContain("入場率 86%");
  expect(sd[1]).toContain("NT$80,900");
});

test("claude-office lives in the AI section", () => {
  expect(bySlug("claude-office").section).toBe("how-i-use-ai");
});

test("temporary covers point at moved files", () => {
  expect(bySlug("eagletrade").images[0]?.src).toBe("/projects/eagletrade/cover.jpg");
  expect(bySlug("jinnhorng").images[0]?.src).toBe("/projects/jinnhorng/cover.jpg");
  for (const p of projects) {
    if (p.slug === "eagletrade" || p.slug === "jinnhorng") continue;
    expect(p.images, p.slug).toEqual([]);
  }
  for (const p of projects)
    for (const img of p.images) expect(existsSync(join("public", img.src)), img.src).toBe(true);
});

test("company name is 晉弘實業", () => {
  expect(bySlug("jinnhorng").title).toBe("晉弘實業");
  expect(JSON.stringify(projects)).not.toContain("晉宏");
});
