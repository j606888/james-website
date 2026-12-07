// Self-hosted, subset fonts. Scans src/ (not code comments) for the characters the site uses and cuts
// Noto Sans TC down to just those glyphs, so visitors download tens of KB instead of megabytes.
//   src/fonts/noto-sans-tc.woff2   variable wght 400–900, used by the site
//   src/fonts/inter-tight.woff2    variable wght 500–800, Latin only
//   src/fonts/og-noto-{400,900}.ttf static instances for the share image (next/og can't read woff2)
//   src/fonts/chars.txt            the characters in the subset (a test checks src/ against it)
// Run after changing any Chinese copy: yarn fonts
import { mkdir, readFile, writeFile, stat } from "node:fs/promises";
import { ASCII, siteChars } from "./font-chars.mjs";
import { join } from "node:path";
import subsetFont from "subset-font";

const SOURCES = {
  noto: { file: "assets/fonts/NotoSansTC[wght].ttf", url: "https://github.com/google/fonts/raw/main/ofl/notosanstc/NotoSansTC%5Bwght%5D.ttf" },
  inter: { file: "assets/fonts/InterTight[wght].ttf", url: "https://github.com/google/fonts/raw/main/ofl/intertight/InterTight%5Bwght%5D.ttf" },
};

async function source({ file, url }) {
  if (!(await stat(file).catch(() => null))) {
    console.log(`downloading ${url}`);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    await mkdir("assets/fonts", { recursive: true });
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
  }
  return readFile(file);
}

const chars = await siteChars();

const noto = await source(SOURCES.noto), inter = await source(SOURCES.inter);
await mkdir("src/fonts", { recursive: true });
const out = async (name, buf) => { await writeFile(join("src/fonts", name), buf); console.log(`src/fonts/${name}  ${(buf.length / 1024).toFixed(0)} KB`); };

await out("noto-sans-tc.woff2", await subsetFont(noto, chars, { targetFormat: "woff2", variationAxes: { wght: { min: 400, max: 900 } } }));
await out("inter-tight.woff2", await subsetFont(inter, ASCII + "–—…’“”·", { targetFormat: "woff2", variationAxes: { wght: { min: 500, max: 800 } } }));
await out("og-noto-400.ttf", await subsetFont(noto, chars, { targetFormat: "truetype", variationAxes: { wght: 400 } }));
await out("og-noto-900.ttf", await subsetFont(noto, chars, { targetFormat: "truetype", variationAxes: { wght: 900 } }));
await writeFile("src/fonts/chars.txt", chars);
console.log(`${chars.length} characters`);
