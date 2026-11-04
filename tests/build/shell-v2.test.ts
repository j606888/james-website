import { expect, test } from "vitest";
import { anchors, markup, readPage } from "./helpers";

const home = markup(readPage("/"));
const links = anchors(home);
const has = (href: string, text?: string) => links.some((a) => a.includes(`href="${href}"`) && (!text || a.includes(text)));

test("navbar has the three station links and the CTA", () => {
  expect(has("/projects", "作品")).toBe(true);
  expect(has("/#services", "服務")).toBe(true);
  expect(has("/about", "關於我")).toBe(true);
  expect(has("/#contact", "免費聊聊你的需求")).toBe(true);
});

test("mobile menu button is wired for assistive tech", () => {
  const btn = home.match(/<button[^>]*aria-controls="[^"]+"[^>]*>/)?.[0] ?? "";
  expect(btn).toContain('aria-expanded="false"');
});

test("footer lists email, IG and LINE", () => {
  expect(has("mailto:j606888@gmail.com")).toBe(true);
  for (const url of ["https://www.instagram.com/damn.dingding/", "https://line.me/ti/p/jlUfHWWDkF"]) {
    const a = links.filter((x) => x.includes(`href="${url}"`));
    expect(a.length, url).toBeGreaterThan(0);
    for (const x of a) expect(x, url).toContain('rel="noopener noreferrer"');
  }
  expect(home).toContain("© 2026 李彥增（丁丁）");
});
