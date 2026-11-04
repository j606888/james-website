import { expect, test } from "vitest";
import { projects } from "@/data/projects";
import { canonical, esc, head, metaContent, readPage } from "./helpers";

const ORIGIN = "https://hello-world.j606888.com";
const routes = ["/", "/projects", "/about", ...projects.map((p) => `/projects/${p.slug}`)];

test.each(routes)("%s has canonical, Open Graph and Twitter tags", (route) => {
  const h = head(readPage(route));
  const url = `${ORIGIN}${route === "/" ? "" : route}`;
  expect(canonical(h)).toBe(url);
  expect(metaContent(h, "og:url")).toBe(url);
  expect(metaContent(h, "og:title")).toBeTruthy();
  expect(metaContent(h, "og:description")).toBeTruthy();
  expect(metaContent(h, "og:site_name")).toBe("李彥增（丁丁）");
  expect(metaContent(h, "og:locale")).toBe("zh_TW");
  expect(metaContent(h, "og:type")).toBe("website");
  expect(metaContent(h, "twitter:card")).toBe("summary_large_image");
  expect(h).not.toMatch(/\bLee\b/);
});

test.each(projects)("project $slug shares its title and summary", (p) => {
  const h = head(readPage(`/projects/${p.slug}`));
  expect(metaContent(h, "og:title")).toBe(esc(`${p.title}｜李彥增（丁丁）`));
  expect(metaContent(h, "og:description")).toBe(esc(p.summary));
  expect(metaContent(h, "twitter:title")).toBe(esc(`${p.title}｜李彥增（丁丁）`));
});

test("home shares the default site title", () => {
  expect(metaContent(head(readPage("/")), "og:title")).toBe("李彥增（丁丁）｜台南接案工程師");
});
