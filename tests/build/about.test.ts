import { expect, test } from "vitest";
import { anchors, markup, readPage } from "./helpers";
import { flat, specSection } from "./spec";

const raw = readPage("about");
const page = markup(raw);

test("about page title", () => {
  expect(raw).toContain("<title>關於我｜李彥增（丁丁）</title>");
});

test("both paragraphs verbatim, with 丁丁 instead of Lee", () => {
  const paras = specSection("關於我（較正式）")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((p) => p.replace("李彥增（Lee）", "李彥增（丁丁）"));
  expect(paras).toHaveLength(2);
  for (const p of paras) expect(flat(page)).toContain(flat(p));
  expect(page).not.toContain("（Lee）");
});

test("photo placeholder and next steps", () => {
  expect(page).toContain("data-photo-placeholder");
  expect(anchors(page).some((a) => a.includes('href="/#contact"'))).toBe(true);
  expect(anchors(page).some((a) => a.includes('href="/projects"'))).toBe(true);
});
