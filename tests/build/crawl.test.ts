import { afterAll, beforeAll, expect, test } from "vitest";
import { projects } from "@/data/projects";
import { startServer } from "./helpers";

const ORIGIN = "https://hello-world.j606888.com";
let server: Awaited<ReturnType<typeof startServer>>;
beforeAll(async () => (server = await startServer()), 60_000);
afterAll(async () => server?.stop());

test("sitemap.xml lists home, /projects, /about and every project once", async () => {
  const res = await fetch(`${server.url}/sitemap.xml`);
  expect(res.status).toBe(200);
  expect(res.headers.get("content-type")).toContain("xml");
  const locs = [...(await res.text()).matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
  const expected = [
    ORIGIN,
    `${ORIGIN}/projects`,
    `${ORIGIN}/about`,
    ...[...projects].sort((a, b) => a.order - b.order).map((p) => `${ORIGIN}/projects/${p.slug}`),
  ];
  expect(locs).toEqual(expected);
});

test("robots.txt allows everything and points at the sitemap", async () => {
  const res = await fetch(`${server.url}/robots.txt`);
  expect(res.status).toBe(200);
  const body = await res.text();
  expect(body).toContain("User-Agent: *");
  expect(body).toContain("Allow: /");
  expect(body).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
  expect(body).not.toMatch(/^Disallow: \/\s*$/m);
});
