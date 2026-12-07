// Lays portrait phone screenshots side by side on the site's dark background, so app screens
// fit the landscape photo slots (4:3 card, 16:9 hero). Output goes to assets/work/, then `yarn images`.
//   node scripts/compose-phones.mjs <out.png> <width>x<height> <shot1.png> [shot2.png …]
import sharp from "sharp";

const [out, size, ...shots] = process.argv.slice(2);
const [W, H] = size.split("x").map(Number);
const phoneH = Math.round(H * 0.84);
const meta = await sharp(shots[0]).metadata();
const phoneW = Math.round((phoneH * meta.width) / meta.height);
const r = Math.round(phoneW * 0.09), gap = Math.round(phoneW * 0.12);
const total = shots.length * phoneW + (shots.length - 1) * gap;
const x0 = Math.round((W - total) / 2), y0 = Math.round((H - phoneH) / 2);

const mask = Buffer.from(`<svg width="${phoneW}" height="${phoneH}"><rect width="${phoneW}" height="${phoneH}" rx="${r}" fill="#fff"/></svg>`);
const frame = Buffer.from(`<svg width="${phoneW}" height="${phoneH}"><rect x="1" y="1" width="${phoneW - 2}" height="${phoneH - 2}" rx="${r}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2"/></svg>`);
const layers = [];
for (const [i, s] of shots.entries()) {
  const phone = await sharp(s).resize(phoneW, phoneH, { fit: "cover", position: "top" }).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  const left = x0 + i * (phoneW + gap);
  layers.push({ input: phone, left, top: y0 }, { input: frame, left, top: y0 });
}
const bg = Buffer.from(`<svg width="${W}" height="${H}"><defs><radialGradient id="g" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#1a1a21"/><stop offset="1" stop-color="#0b0b0f"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/></svg>`);
await sharp(bg).composite(layers).png().toFile(out);
console.log(`${out}  ${W}×${H}  ${shots.length} phones`);
