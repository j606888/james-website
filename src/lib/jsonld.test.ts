import { describe, expect, it } from "vitest";
import { SERVICES } from "@/content/home";
import { projects } from "@/data/projects";
import { personJsonLd, professionalServiceJsonLd, projectJsonLd, serializeJsonLd } from "./jsonld";

const project = (slug: string) => projects.find((p) => p.slug === slug)!;
type Offer = { itemOffered: { name: string }; priceSpecification?: Record<string, unknown> };

describe("personJsonLd", () => {
  it("names 李彥增 with 丁丁 as the alternate name, based in Tainan", () => {
    const p = personJsonLd();
    expect(p).toMatchObject({
      "@type": "Person",
      "@id": "https://hello-world.j606888.com/#person",
      name: "李彥增",
      alternateName: "丁丁",
      email: "mailto:j606888@gmail.com",
      address: { addressLocality: "台南市", addressCountry: "TW" },
      sameAs: ["https://www.instagram.com/damn.dingding/"],
    });
  });
});

describe("professionalServiceJsonLd", () => {
  const s = professionalServiceJsonLd() as {
    areaServed: { name: string };
    founder: { "@id": string };
    hasOfferCatalog: { itemListElement: Offer[] };
  };
  const offers = s.hasOfferCatalog.itemListElement;

  it("serves Tainan and is founded by the person", () => {
    expect(s.areaServed.name).toBe("台南市");
    expect(s.founder["@id"]).toBe("https://hello-world.j606888.com/#person");
  });

  it("prices come from the service copy", () => {
    expect(offers.map((o) => o.itemOffered.name)).toEqual(SERVICES.map((x) => x.title));
    expect(offers[0].priceSpecification).toMatchObject({ minPrice: 20000, priceCurrency: "TWD" });
    expect(offers[1].priceSpecification).toMatchObject({
      "@type": "UnitPriceSpecification",
      minPrice: 1200,
      maxPrice: 2000,
      priceCurrency: "TWD",
      unitCode: "HUR",
    });
    expect(offers[2].priceSpecification).toBeUndefined();
  });

  const withPrice = (id: string, price: string) => SERVICES.map((x) => (x.id === id ? { ...x, price } : x));
  const specOf = (services: typeof SERVICES, id: string) =>
    (professionalServiceJsonLd(services) as unknown as { hasOfferCatalog: { itemListElement: Offer[] } })
      .hasOfferCatalog.itemListElement[services.findIndex((x) => x.id === id)].priceSpecification;

  it("reads decimal 萬 amounts", () => {
    expect(specOf(withPrice("dev", "NT$1.5 萬起"), "dev")).toMatchObject({ minPrice: 15000 });
  });

  it("applies 萬 only to the number it follows", () => {
    expect(specOf(withPrice("dev", "NT$5,000–10 萬"), "dev")).toMatchObject({ minPrice: 5000, maxPrice: 100000 });
    expect(specOf(withPrice("dev", "NT$1–2 萬"), "dev")).toMatchObject({ minPrice: 10000, maxPrice: 20000 });
  });

  it("leaves maxPrice out of an hourly price with no upper bound", () => {
    expect(specOf(withPrice("ai-coaching", "時薪 NT$1,500 起"), "ai-coaching")).not.toHaveProperty("maxPrice");
  });

  it("derives priceRange from the development service's starting price", () => {
    expect((professionalServiceJsonLd() as { priceRange: string }).priceRange).toBe("NT$20,000+");
    expect((professionalServiceJsonLd(withPrice("dev", "NT$3 萬起")) as { priceRange: string }).priceRange).toBe(
      "NT$30,000+",
    );
  });

  it("throws when a price can't be read from the copy, instead of publishing a wrong one", () => {
    const changed = SERVICES.map((x) => (x.id === "dev" ? { ...x, price: "面議" } : x));
    expect(() => professionalServiceJsonLd(changed)).toThrow();
  });
});

describe("projectJsonLd", () => {
  it("describes a project as a CreativeWork by the person", () => {
    const w = projectJsonLd(project("dance-notes"));
    expect(w).toMatchObject({
      "@type": "CreativeWork",
      "@id": "https://hello-world.j606888.com/projects/dance-notes#work",
      name: "練舞筆記 Dance Notes",
      url: "https://hello-world.j606888.com/projects/dance-notes",
      creator: { "@id": "https://hello-world.j606888.com/#person" },
      dateCreated: "2026",
    });
    expect(w).not.toHaveProperty("image");
  });

  it("omits dateCreated when the year is unknown or a range", () => {
    expect(projectJsonLd(project("eagletrade"))).not.toHaveProperty("dateCreated");
    expect(projectJsonLd(project("dance-studio-websites"))).not.toHaveProperty("dateCreated");
  });

  it("includes the cover as an absolute image URL when there is one", () => {
    expect(projectJsonLd(project("eagletrade"))).toMatchObject({
      image: "https://hello-world.j606888.com/projects/eagletrade/cover.jpg",
    });
  });
});

describe("serializeJsonLd", () => {
  it("cannot close the script tag, and still parses back", () => {
    const out = serializeJsonLd({ a: "</script><b>", b: "Baila'more" });
    expect(out).not.toContain("</script");
    expect(JSON.parse(out)).toEqual({ a: "</script><b>", b: "Baila'more" });
  });
});

it("never uses the retired name Lee", () => {
  const all = [personJsonLd(), professionalServiceJsonLd(), ...projects.map(projectJsonLd)];
  expect(JSON.stringify(all)).not.toMatch(/\bLee\b/);
});
