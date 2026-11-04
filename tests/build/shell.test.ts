import { expect, test } from "vitest";
import { anchors, markup, readPage } from "./helpers";

const home = markup(readPage("/"));

test("navbar links to projects and services", () => {
  const links = anchors(home);
  expect(links.some((a) => a.includes('href="/projects"') && a.includes("作品"))).toBe(true);
  expect(links.some((a) => a.includes('href="/#services"') && a.includes("服務"))).toBe(true);
  expect(home).toContain('id="services"');
});

test("hero secondary button goes to /projects", () => {
  const btn = anchors(home).find((a) => a.includes("看看我做過什麼"));
  expect(btn).toContain('href="/projects"');
});

test("footer rendered exactly once", () => {
  expect(home.match(/© 2026 李彥增（丁丁）/g)).toHaveLength(1);
});
