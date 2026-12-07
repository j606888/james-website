// The characters the site can show: every non-ASCII character in src/ outside code comments,
// plus all printable ASCII and common CJK punctuation. Shared by scripts/fonts.mjs and its test.
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

export const ASCII = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join("");
const EXTRA = "，。、：；！？「」『』（）《》〈〉…—–·・｜／＋％　‘’“”×";

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(tsx?|mjs|css)$/.test(e.name) && !/\.test\.ts$/.test(e.name)) yield p;
  }
}

/** Drops /* … *\/ blocks and // line comments (a // right after ":" is a URL, so it stays). */
export function stripComments(code) {
  return code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/.*$/gm, "$1");
}

export async function siteChars(root = "src") {
  const set = new Set(ASCII + EXTRA);
  for await (const f of walk(root)) for (const ch of stripComments(await readFile(f, "utf8"))) if (ch.codePointAt(0) > 0x7f) set.add(ch);
  return [...set].filter((c) => !/\s/.test(c) || c === " " || c === "　").sort().join("");
}
