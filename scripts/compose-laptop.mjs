// Puts a desktop screenshot on a simple laptop (bezel + base) on the site's dark background,
// for the landscape photo slots. Output goes to assets/work/, then `yarn images`.
//   node scripts/compose-laptop.mjs <out.png> <width>x<height> <screenshot> [cropW]x[cropH]
// The optional crop takes that many pixels from the screenshot's top-left (e.g. to drop empty margins).
import sharp from "sharp";

const [out, size, shot, crop] = process.argv.slice(2);
const [W, H] = size.split("x").map(Number);
const S = Math.round(Math.min(W * 0.78, ((H * 0.78) / 1.08) * 1.6)); // screen width, 16:10 screen + base fits in 78% height
const SH = Math.round(S / 1.6), pad = Math.round(S * 0.018), padB = Math.round(S * 0.03);
const lidW = S + pad * 2, lidH = SH + pad + padB, baseW = Math.round(lidW * 1.16), baseH = Math.round(S * 0.028);
const lidX = Math.round((W - lidW) / 2), lidY = Math.round((H - lidH - baseH) / 2) - Math.round(H * 0.01);
const baseX = Math.round((W - baseW) / 2), baseY = lidY + lidH;

let img = sharp(shot);
if (crop) { const [cw, ch] = crop.split("x").map(Number); img = img.extract({ left: 0, top: 0, width: cw, height: ch }); }
const screen = await img.resize(S, SH, { fit: "cover", position: "top" }).png().toBuffer();
const r = Math.round(S * 0.022);
const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="bg" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="#1a1a21"/><stop offset="1" stop-color="#0b0b0f"/></radialGradient>
    <linearGradient id="base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a43"/><stop offset="1" stop-color="#17171c"/></linearGradient>
    <radialGradient id="shadow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="rgba(0,0,0,.7)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <ellipse cx="${W / 2}" cy="${baseY + baseH + 6}" rx="${baseW * 0.55}" ry="${baseH * 1.6}" fill="url(#shadow)"/>
  <rect x="${lidX}" y="${lidY}" width="${lidW}" height="${lidH + r}" rx="${r}" fill="#111115" stroke="rgba(255,255,255,.22)" stroke-width="2"/>
  <circle cx="${W / 2}" cy="${lidY + pad / 2}" r="${Math.max(2, pad * 0.18)}" fill="#2c2c33"/>
  <path d="M${baseX} ${baseY} H${baseX + baseW} q0 ${baseH} -${baseH * 1.4} ${baseH} H${baseX + baseH * 1.4} q-${baseH * 1.4} 0 -${baseH * 1.4} -${baseH} Z" fill="url(#base)" stroke="rgba(255,255,255,.18)" stroke-width="1.5"/>
  <rect x="${W / 2 - baseW * 0.07}" y="${baseY}" width="${baseW * 0.14}" height="${baseH * 0.35}" rx="${baseH * 0.17}" fill="#0e0e12"/>
</svg>`;
await sharp(Buffer.from(svg)).composite([{ input: screen, left: lidX + pad, top: lidY + pad }]).png().toFile(out);
console.log(`${out}  ${W}×${H}  screen ${S}×${SH}`);
