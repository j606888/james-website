// Builds the site's WebP photos from the originals in assets/.
//   assets/work/<slug>.(jpg|png|webp)          → public/work/<slug>/card.webp (4:3) + hero.webp (16:9)
//   assets/work/<slug>-detail-<n>.(jpg|png|…)  → public/work/<slug>/detail-<n>.webp (4:3)
//   assets/me.(jpg|png|webp)                   → public/me.webp (4:5)
// Max 1600px wide (never upscaled), each file ≤ 200 KB. Run: yarn images
import { mkdir, readdir, stat } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const MAX_W = 1600;
const MAX_BYTES = 200 * 1024;
const IMG = /\.(jpe?g|png|webp)$/i;

async function write(src, out, ratio) {
  const meta = await sharp(src).metadata();
  // Largest centred crop of the requested ratio, then cap the width.
  let w = meta.width, h = Math.round(w / ratio);
  if (h > meta.height) { h = meta.height; w = Math.round(h * ratio); }
  const outW = Math.min(w, MAX_W), outH = Math.round(outW / ratio);
  const left = Math.round((meta.width - w) / 2), top = Math.round((meta.height - h) / 2);
  for (let q = 82; q >= 30; q -= 6) {
    const buf = await sharp(src).extract({ left, top, width: w, height: h }).resize(outW, outH).webp({ quality: q }).toBuffer();
    if (buf.length <= MAX_BYTES || q - 6 < 30) {
      await sharp(buf).toFile(out);
      console.log(`${out}  ${outW}×${outH}  q${q}  ${(buf.length / 1024).toFixed(0)} KB`);
      if (buf.length > MAX_BYTES) throw new Error(`${out} is still over 200 KB`);
      return;
    }
  }
}

const workDir = "assets/work";
for (const f of (await readdir(workDir)).filter((f) => IMG.test(f)).sort()) {
  const { name } = parse(f);
  const detail = name.match(/^(.+)-detail-(\d+)$/);
  const slug = detail ? detail[1] : name;
  const outDir = join("public/work", slug);
  await mkdir(outDir, { recursive: true });
  const src = join(workDir, f);
  if (detail) await write(src, join(outDir, `detail-${detail[2]}.webp`), 4 / 3);
  else {
    await write(src, join(outDir, "card.webp"), 4 / 3);
    await write(src, join(outDir, "hero.webp"), 16 / 9);
  }
}

for (const ext of ["jpg", "jpeg", "png", "webp"]) {
  const src = `assets/me.${ext}`;
  if (await stat(src).catch(() => null)) { await write(src, "public/me.webp", 4 / 5); break; }
}
