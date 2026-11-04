import { expect, test } from "vitest";
import { markup, readPage } from "./helpers";

const pages = { home: readPage("/"), list: readPage("projects"), jinnhorng: readPage("projects/jinnhorng") };

test("titles use the new name", () => {
  expect(pages.home).toContain("<title>李彥增（丁丁）｜台南接案工程師</title>");
  expect(pages.list).toContain("<title>作品集｜李彥增（丁丁）</title>");
  expect(pages.jinnhorng).toContain("<title>晉弘實業｜李彥增（丁丁）</title>");
});

test("old names are gone from rendered pages", () => {
  for (const [name, html] of Object.entries(pages)) {
    const m = markup(html);
    for (const s of ["James Lee", "Lee 李彥增", "晉宏"]) expect(m, `${name}: ${s}`).not.toContain(s);
  }
});

test("document language is Traditional Chinese (Taiwan)", () => {
  expect(pages.home).toContain('<html lang="zh-Hant-TW"');
});

test("meta descriptions don't use the retired name Lee", () => {
  for (const route of ["/", "projects", "about", "projects/dance-notes"]) {
    const desc = readPage(route).match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
    expect(desc, route).not.toMatch(/\bLee\b/);
  }
});
