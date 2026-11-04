import { expect, test } from "vitest";
import { BUDGETS, PROJECT_TYPES, TIMELINES } from "@/lib/inquiry/schema";
import { anchors, markup, readPage } from "./helpers";

const home = markup(readPage("/"));
const section = home.slice(home.indexOf('id="contact"'), home.indexOf("<footer"));
const form = section.match(/<form[\s\S]*?<\/form>/)?.[0] ?? "";

test("contact section has a form with the spec's fields", () => {
  expect(form).not.toBe("");
  for (const [name, label] of [
    ["name", "稱呼"],
    ["email", "Email"],
    ["projectType", "專案類型"],
    ["budget", "預算區間"],
    ["timeline", "希望時程"],
    ["message", "需求描述"],
  ]) {
    expect(form, name).toMatch(new RegExp(`name="${name}"`));
    expect(form, label).toContain(label);
  }
  for (const req of ["name", "email", "message"]) {
    const el = form.match(new RegExp(`<(input|textarea)\\b[^>]*name="${req}"[^>]*>`))?.[0] ?? "";
    expect(el, req).toMatch(/\brequired\b/);
  }
  for (const opt of [...PROJECT_TYPES, ...BUDGETS, ...TIMELINES]) expect(form, opt).toContain(`>${opt}<`);
  expect(form).toContain("想做什麼、給誰用、有沒有參考的網站或 App");
});

test("honeypot is present but hidden from people", () => {
  const hp = form.match(/<input[^>]*name="company_website"[^>]*>/)?.[0] ?? "";
  expect(hp).toContain('tabindex="-1"');
  expect(hp.toLowerCase()).toContain('autocomplete="off"');
});

test("direct contacts beside the form, no phone number", () => {
  const links = anchors(section);
  expect(links.some((a) => a.includes('href="mailto:j606888@gmail.com"'))).toBe(true);
  expect(links.some((a) => a.includes('href="https://www.instagram.com/j606888/"'))).toBe(true);
  expect(links.some((a) => a.includes('href="https://line.me/ti/p/jlUfHWWDkF"'))).toBe(true);
  expect(home).not.toContain("tel:");
  expect(home).not.toContain("0968313044");
});
