// Builds the site's WebP photos from the originals in assets/.
//   assets/work/<slug>.(jpg|png|webp)          → public/work/<slug>/card.webp (4:3) + hero.webp (16:9)
//   assets/work/<slug>-card.* / <slug>-hero.*  → override one of the two above (e.g. composed phone shots)
//   assets/work/<slug>-detail-<n>.(jpg|png|…)  → public/work/<slug>/detail-<n>.webp (4:3)
//   assets/me.(jpg|png|webp)                   → public/me.webp (4:5)
// Each also gets <name>-full.webp: the whole original, uncropped, for the full-screen view.
// Max 1600px wide (never upscaled), each file ≤ 200 KB. Run: yarn images
import { readdirSync } from "node:fs";
import { mkdir, readdir, stat } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const MAX_W = 1600;
const MAX_BYTES = 200 * 1024;
const IMG = /\.(jpe?g|png|webp)$/i;

/** focusY: where to crop vertically, 0 = keep the top, 0.5 = centre. */
async function write(src, out, ratio, focusY = 0.5) {
  // Apply the camera's EXIF orientation first, so portraits stay upright (output carries no EXIF/GPS).
  const upright = await sharp(src).rotate().toBuffer();
  const meta = await sharp(upright).metadata();
  // Largest crop of the requested ratio (centred across, focusY down), then cap the width.
  if (ratio === null) ratio = meta.width / meta.height; // uncropped
  let w = meta.width, h = Math.round(w / ratio);
  if (h > meta.height) { h = meta.height; w = Math.round(h * ratio); }
  const outW = Math.min(w, MAX_W), outH = Math.round(outW / ratio);
  const left = Math.round((meta.width - w) / 2), top = Math.round((meta.height - h) * focusY);
  for (let q = 82; q >= 30; q -= 6) {
    const buf = await sharp(upright).extract({ left, top, width: w, height: h }).resize(outW, outH).webp({ quality: q }).toBuffer();
    if (buf.length <= MAX_BYTES || q - 6 < 30) {
      await sharp(buf).toFile(out);
      console.log(`${out}  ${outW}×${outH}  q${q}  ${(buf.length / 1024).toFixed(0)} KB`);
      if (buf.length > MAX_BYTES) throw new Error(`${out} is still over 200 KB`);
      if (!out.endsWith("-full.webp") && !out.endsWith("me.webp")) await write(src, out.replace(/\.webp$/, "-full.webp"), null);
      return;
    }
  }
}

const workDir = "assets/work";
for (const f of (await readdir(workDir)).filter((f) => IMG.test(f)).sort()) {
  const { name } = parse(f);
  const m = name.match(/^(.+?)(?:-(card|hero)|-detail-(\d+))?$/);
  const [, slug, only, detail] = m;
  const outDir = join("public/work", slug);
  await mkdir(outDir, { recursive: true });
  const src = join(workDir, f);
  if (detail) await write(src, join(outDir, `detail-${detail}.webp`), 4 / 3);
  else if (only) await write(src, join(outDir, `${only}.webp`), only === "card" ? 4 / 3 : 16 / 9);
  else {
    // A plain <slug>.jpg feeds both, unless a dedicated -card / -hero file exists.
    const has = (v) => readdirSync(workDir).some((g) => parse(g).name === `${slug}-${v}` && IMG.test(g));
    if (!has("card")) await write(src, join(outDir, "card.webp"), 4 / 3);
    if (!has("hero")) await write(src, join(outDir, "hero.webp"), 16 / 9);
  }
}

for (const ext of ["jpg", "jpeg", "png", "webp"]) {
  const src = `assets/me.${ext}`;
  // Portrait: keep the head, trim more of the legs than the sky.
  if (await stat(src).catch(() => null)) { await write(src, "public/me.webp", 4 / 5, 0.25); break; }
}
