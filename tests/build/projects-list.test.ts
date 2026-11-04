import { expect, test } from "vitest";
import { projects } from "@/data/projects";
import { anchors, markup, readPage } from "./helpers";

const html = readPage("projects");
const page = markup(html);
const links = anchors(page);

test("lists all 8 projects in the static html", () => {
  for (const p of projects) {
    expect(links.some((a) => a.includes(`href="/projects/${p.slug}"`)), p.slug).toBe(true);
  }
});

test("has the five filter tabs", () => {
  const tabs: [string, string][] = [
    ["/projects", "全部"],
    ["/projects?type=website", "網站"],
    ["/projects?type=app", "App"],
    ["/projects?type=system", "系統"],
    ["/projects?type=side-project", "Side project"],
  ];
  for (const [href, label] of tabs) {
    expect(
      links.some((a) => a.includes(`href="${href}"`) && a.replace(/<[^>]+>/g, "").trim() === label),
      href,
    ).toBe(true);
  }
});

test("title uses the site template", () => {
  expect(html).toContain("<title>作品集 | Lee 李彥增</title>");
});

test("projects without images show a placeholder", () => {
  const withoutImages = projects.filter((p) => p.images.length === 0).length;
  expect(page.match(/data-placeholder="true"/g)?.length ?? 0).toBeGreaterThanOrEqual(withoutImages);
});
