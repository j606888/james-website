import { describe, expect, it } from "vitest";
import { WORKS } from "@/content/works";
import { personJsonLd, professionalServiceJsonLd, serializeJsonLd, workJsonLd } from "./jsonld";

describe("personJsonLd", () => {
  it("uses only the site name 丁丁", () => {
    expect(personJsonLd()).toMatchObject({ "@type": "Person", name: "丁丁", email: "mailto:j606888@gmail.com" });
    expect(JSON.stringify(personJsonLd())).not.toContain("alternateName");
  });
});

describe("professionalServiceJsonLd", () => {
  it("lists every service and no prices", () => {
    const s = professionalServiceJsonLd();
    expect(s.hasOfferCatalog.itemListElement).toHaveLength(5);
    expect(JSON.stringify(s)).not.toMatch(/price/i);
  });
});

describe("workJsonLd", () => {
  it("points at the /work URL and includes the hero image when there is one", () => {
    const eagle = WORKS.find((w) => w.slug === "eagletrade")!;
    expect(workJsonLd(eagle)).toMatchObject({
      url: "https://hello-world.j606888.com/work/eagletrade",
      image: "https://hello-world.j606888.com/work/eagletrade/hero.webp",
    });
    const noHero = { ...eagle, images: { ...eagle.images, hero: undefined } };
    expect("image" in workJsonLd(noHero)).toBe(false);
  });
});

describe("serializeJsonLd", () => {
  it("cannot close the script tag, and still parses back", () => {
    const json = serializeJsonLd({ a: "</script><script>" });
    expect(json).not.toContain("</");
    expect(JSON.parse(json)).toEqual({ a: "</script><script>" });
  });
});
