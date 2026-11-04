import { describe, expect, it } from "vitest";
import { loadOgFont } from "./font";

type Call = string;
function fakeFetch(responses: Array<{ status: number; body: string | ArrayBuffer }>) {
  const calls: Call[] = [];
  const impl = (async (input: RequestInfo | URL) => {
    calls.push(String(input));
    const r = responses[calls.length - 1];
    return new Response(r.body, { status: r.status });
  }) as typeof fetch;
  return { impl, calls };
}

const CSS = "@font-face { font-family: 'Noto Sans TC'; src: url(https://fonts.gstatic.com/x.ttf) format('truetype'); }";

describe("loadOgFont", () => {
  it("fetches the CSS for the weight and deduplicated text, then the font file it names", async () => {
    const font = new Uint8Array([1, 2, 3]).buffer;
    const { impl, calls } = fakeFetch([
      { status: 200, body: CSS },
      { status: 200, body: font },
    ]);
    const out = await loadOgFont("丁丁a", 900, impl);
    const first = new URL(calls[0]);
    expect(first.origin + first.pathname).toBe("https://fonts.googleapis.com/css2");
    expect(first.searchParams.get("family")).toBe("Noto Sans TC:wght@900");
    expect(first.searchParams.get("text")).toBe("丁a");
    expect(calls[1]).toBe("https://fonts.gstatic.com/x.ttf");
    expect(new Uint8Array(out)).toEqual(new Uint8Array([1, 2, 3]));
  });

  it("loads another family when asked (Overpass for Latin and station codes)", async () => {
    const { impl, calls } = fakeFetch([
      { status: 200, body: CSS },
      { status: 200, body: new ArrayBuffer(1) },
    ]);
    await loadOgFont("A01", 800, impl, "Overpass");
    expect(new URL(calls[0]).searchParams.get("family")).toBe("Overpass:wght@800");
  });

  it("rejects when the CSS request fails", async () => {
    const { impl } = fakeFetch([{ status: 500, body: "" }]);
    await expect(loadOgFont("丁", 700, impl)).rejects.toThrow("OG font load failed");
  });

  it("rejects when the CSS names no font url", async () => {
    const { impl } = fakeFetch([{ status: 200, body: "/* nothing */" }]);
    await expect(loadOgFont("丁", 700, impl)).rejects.toThrow("OG font load failed");
  });

  it("rejects when the font file request fails", async () => {
    const { impl } = fakeFetch([
      { status: 200, body: CSS },
      { status: 404, body: "" },
    ]);
    await expect(loadOgFont("丁", 700, impl)).rejects.toThrow("OG font load failed");
  });
});
