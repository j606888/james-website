import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { ABOUT } from "@/content/site";
import { WORKS } from "@/content/works";
import { siteChars } from "../scripts/font-chars.mjs";

function files(dir: string, re: RegExp): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(join(dir, e.name), re) : re.test(e.name) ? [join(dir, e.name)] : [],
  );
}
const sources = files("src", /\.(tsx?|css|mjs)$/).map((f) => [f, readFileSync(f, "utf8")] as const);

describe("works", () => {
  it("have unique slugs and the three case sections", () => {
    expect(new Set(WORKS.map((w) => w.slug)).size).toBe(WORKS.length);
    for (const w of WORKS) {
      expect(w.problem.length, w.slug).toBeGreaterThan(0);
      expect(w.how.length, w.slug).toBeGreaterThan(0);
    }
  });

  it("only point at photos that exist, each with its uncropped -full version", () => {
    for (const w of WORKS)
      for (const src of [w.images.card, w.images.hero, ...w.images.details].filter(Boolean)) {
        expect(existsSync(join("public", src!)), src).toBe(true);
        expect(existsSync(join("public", src!.replace(/\.webp$/, "-full.webp"))), src).toBe(true);
      }
  });
});

describe("photos", () => {
  const photos = existsSync("public/work") ? files("public/work", /./) : [];
  if (ABOUT.photo) photos.push(join("public", ABOUT.photo));

  it("are WebP, at most 1600 px wide and 200 KB, in the agreed ratios", async () => {
    expect(photos.length).toBeGreaterThan(0);
    for (const p of photos) {
      expect(p, p).toMatch(/\.webp$/);
      expect(statSync(p).size, p).toBeLessThanOrEqual(200 * 1024);
      const { width = 0, height = 0, format } = await sharp(p).metadata();
      expect(format, p).toBe("webp");
      expect(width, p).toBeLessThanOrEqual(1600);
      if (/-full\.webp$/.test(p)) continue; // uncropped originals for the full-screen view
      const ratio = /hero\.webp$/.test(p) ? 16 / 9 : /me\.webp$/.test(p) ? 4 / 5 : 4 / 3;
      expect(Math.abs(width / height - ratio), p).toBeLessThan(0.01);
    }
  });
});

describe("copy", () => {
  it("has no emoji", () => {
    for (const [f, text] of sources) expect(text.match(/\p{Extended_Pictographic}/u), f).toBeNull();
  });

  it("calls the site 丁丁, never the old names", () => {
    for (const [f, text] of sources) expect(text, f).not.toMatch(/李彥增|James Lee|jlUfHWWDkF/);
  });
});

describe("fonts", () => {
  it("cover every character the site uses (run `yarn fonts` after changing copy)", async () => {
    const subset = new Set(readFileSync("src/fonts/chars.txt", "utf8"));
    const missing = [...(await siteChars())].filter((c) => !subset.has(c));
    expect(missing.join("")).toBe("");
  });
});
