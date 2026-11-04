import { expect, test } from "vitest";
import { projects } from "@/data/projects";
import { anchors, markup, readPage } from "./helpers";

const list = markup(readPage("projects"));

test("list placeholders are hidden from screen readers", () => {
  const placeholders = list.match(/<div[^>]*data-placeholder="true"[^>]*>/g) ?? [];
  expect(placeholders.length).toBeGreaterThan(0);
  for (const ph of placeholders) expect(ph).toContain('aria-hidden="true"');
});

test("list card titles are h2 under the page h1", () => {
  expect(list.match(/<h1\b/g)).toHaveLength(1);
  expect((list.match(/<h2\b/g) ?? []).length).toBeGreaterThanOrEqual(projects.length);
  expect(list).not.toMatch(/<h3\b/);
});

test("detail CTA lives in its own block", () => {
  for (const p of projects) {
    const html = markup(readPage(`projects/${p.slug}`));
    const block = html.match(/<[^>]*data-cta[^>]*>[\s\S]*?免費聊聊你的需求[\s\S]*?<\/a>/)?.[0] ?? "";
    expect(block, p.slug).toContain('href="/#contact"');
  }
});

test("notice is a sign, not a colored left border", () => {
  for (const slug of ["12-street", "sd-event"]) {
    const tag = markup(readPage(`projects/${slug}`)).match(/<[^>]*data-notice[^>]*>/)?.[0] ?? "";
    expect(tag, slug).not.toMatch(/border-l-\d/);
  }
});

test("pages no longer paint the old dark gradients", () => {
  for (const html of [list, markup(readPage("projects/dance-notes"))]) {
    expect(html).not.toContain("linear-gradient(99deg,#232323");
    expect(html).not.toContain("linear-gradient(135deg,#2A2A2A");
  }
});

test("adjacent links still present", () => {
  const html = markup(readPage("projects/googoocard"));
  expect(anchors(html).filter((a) => a.includes("data-adjacent"))).toHaveLength(2);
});
