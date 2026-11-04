import { expect, test } from "vitest";
import { projects } from "@/data/projects";
import { readPage } from "./helpers";

/** All JSON-LD blocks in a page, parsed. Throws if any isn't valid JSON. */
function jsonLd(route: string): Record<string, unknown>[] {
  const html = readPage(route);
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
}

test("home has Person and ProfessionalService in one graph", () => {
  const blocks = jsonLd("/");
  expect(blocks).toHaveLength(1);
  expect(blocks[0]["@context"]).toBe("https://schema.org");
  const types = (blocks[0]["@graph"] as { "@type": string }[]).map((n) => n["@type"]);
  expect(types).toEqual(["Person", "ProfessionalService"]);
});

test.each(projects)("project $slug has one CreativeWork", (p) => {
  const blocks = jsonLd(`/projects/${p.slug}`);
  expect(blocks).toHaveLength(1);
  expect(blocks[0]).toMatchObject({ "@context": "https://schema.org", "@type": "CreativeWork", name: p.title });
});

test.each(["/projects", "/about"])("%s has no JSON-LD", (route) => {
  expect(jsonLd(route)).toHaveLength(0);
});
