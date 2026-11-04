import { afterAll, beforeAll, expect, test } from "vitest";
import { projects } from "@/data/projects";
import { head, metaContent, readPage, startServer } from "./helpers";

const ORIGIN = "https://hello-world.j606888.com";
let server: Awaited<ReturnType<typeof startServer>>;
beforeAll(async () => (server = await startServer()), 60_000);
afterAll(async () => server?.stop());

/** Fetches a PNG by its og:image URL (path + query on the local server) and reads its IHDR size. */
async function png(imageUrl: string) {
  const u = new URL(imageUrl);
  const res = await fetch(server.url + u.pathname + u.search);
  const buf = new Uint8Array(await res.arrayBuffer());
  const view = new DataView(buf.buffer);
  return {
    status: res.status,
    type: res.headers.get("content-type"),
    width: buf.length > 24 ? view.getUint32(16) : 0,
    height: buf.length > 24 ? view.getUint32(20) : 0,
  };
}

const pages = [
  { route: "/", image: "/opengraph-image" },
  ...projects.map((p) => ({ route: `/projects/${p.slug}`, image: `/projects/${p.slug}/opengraph-image` })),
];

test.each(pages)("$route shares a 1200×630 PNG of its own", async ({ route, image }) => {
  const h = head(readPage(route));
  const og = metaContent(h, "og:image");
  expect(og, "og:image").toBeDefined();
  expect(new URL(og!).origin).toBe(ORIGIN);
  expect(new URL(og!).pathname).toBe(image);
  expect(metaContent(h, "og:image:width")).toBe("1200");
  expect(metaContent(h, "og:image:height")).toBe("630");
  expect(metaContent(h, "og:image:alt")).toBeTruthy();
  const tw = metaContent(h, "twitter:image");
  expect(tw, "twitter:image").toBeDefined();

  for (const url of [og!, tw!]) {
    const img = await png(url);
    expect(img.status, url).toBe(200);
    expect(img.type, url).toBe("image/png");
    expect([img.width, img.height], url).toEqual([1200, 630]);
  }
});

test.each(["/projects", "/about"])("%s falls back to the site image", (route) => {
  const og = metaContent(head(readPage(route)), "og:image");
  expect(og && new URL(og).pathname).toBe("/opengraph-image");
});

test("an unknown project's share image is a 404, not a server error", async () => {
  const res = await fetch(`${server.url}/projects/does-not-exist/opengraph-image`);
  expect(res.status).toBe(404);
});
