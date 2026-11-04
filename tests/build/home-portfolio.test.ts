import { expect, test } from "vitest";
import { anchors, markup, readPage } from "./helpers";

const home = markup(readPage("/"));
const start = home.indexOf('id="portfolio"');
const end = home.indexOf('id="how-i-use-ai"');
const section = home.slice(start, end);

test("portfolio section exists before the next section", () => {
  expect(start).toBeGreaterThan(-1);
  expect(end).toBeGreaterThan(start);
});

test("features the 5 featured projects in order", () => {
  const slugs = [...section.matchAll(/href="\/projects\/([a-z0-9-]+)"/g)].map((m) => m[1]);
  expect([...new Set(slugs)]).toEqual(["dance-notes", "eagletrade", "12-street", "googoocard", "sd-event"]);
});

test("links to the full list", () => {
  expect(anchors(section).some((a) => a.includes('href="/projects"') && a.includes("看全部作品"))).toBe(true);
});

test("old hard-coded copy is gone", () => {
  expect(home).not.toContain("馬太網路 後台網站");
});
