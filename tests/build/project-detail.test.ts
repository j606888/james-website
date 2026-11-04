import { afterAll, beforeAll, expect, test } from "vitest";
import { projects } from "@/data/projects";
import { anchors, esc, markup, readPage, startServer } from "./helpers";

const page = (slug: string) => markup(readPage(`projects/${slug}`));
const adjacent = (html: string) =>
  anchors(html)
    .filter((a) => a.includes("data-adjacent="))
    .map((a) => ({
      dir: a.match(/data-adjacent="(prev|next)"/)?.[1],
      href: a.match(/href="([^"]+)"/)?.[1],
    }));

test("every project has a detail page with templated title", () => {
  for (const p of projects) {
    const raw = readPage(`projects/${p.slug}`);
    expect(raw, p.slug).toContain(`<title>${esc(p.title)} | Lee 李彥增</title>`);
  }
});

test("notices render only where the data has one", () => {
  for (const p of projects) {
    const html = page(p.slug);
    if (p.notice) {
      expect(html, p.slug).toContain("data-notice");
      expect(html, p.slug).toContain(esc(p.notice));
    } else {
      expect(html, p.slug).not.toContain("data-notice");
    }
  }
});

test("spec numbers appear on their pages", () => {
  expect(page("sd-event")).toContain("174 人報名");
  expect(page("sd-event")).toContain("NT$80,900");
  const eagle = page("eagletrade");
  expect(eagle).toContain("462 家企業客戶使用中");
  const client = anchors(eagle).find((a) => a.includes('href="https://matthewpi.com/"'));
  expect(client).toContain('target="_blank"');
  expect(client).toContain('rel="noopener noreferrer"');
});

test("missing optional fields hide their sections (claude-office)", () => {
  const html = page("claude-office");
  for (const s of [">null<", "undefined", "年份", "時程", "相關連結", "客戶", "使用者怎麼說"]) {
    expect(html, s).not.toContain(s);
  }
  expect(adjacent(html)).toEqual([{ dir: "prev", href: "/projects/dance-studio-websites" }]);
});

test("testimonials and next link on dance-notes", () => {
  const html = page("dance-notes");
  const dn = projects.find((p) => p.slug === "dance-notes")!;
  for (const t of dn.testimonials ?? []) expect(html).toContain(esc(t.quote));
  expect(adjacent(html)).toEqual([{ dir: "next", href: "/projects/eagletrade" }]);
});

test("every page has the contact CTA and a way back", () => {
  for (const p of projects) {
    const links = anchors(page(p.slug));
    expect(links.some((a) => a.includes('href="/#contact"') && a.includes("免費聊聊你的需求")), p.slug).toBe(true);
    expect(links.some((a) => a.includes('href="/projects"') && a.includes("所有作品")), p.slug).toBe(true);
  }
});

let server: Awaited<ReturnType<typeof startServer>>;
beforeAll(async () => {
  server = await startServer();
}, 60_000);
afterAll(async () => {
  await server?.stop();
});

test("unknown slug is a 404", async () => {
  const res = await fetch(`${server.url}/projects/nope`);
  expect(res.status).toBe(404);
});
