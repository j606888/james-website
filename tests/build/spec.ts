import { readFileSync } from "node:fs";

const SPEC = readFileSync("docs/superpowers/specs/2026-11-04-cursor-implementation-spec.md", "utf8");

/** 規格第 4 節中某個 ### 小節的內容（到下一個 ### 或 ## 為止）。 */
export function specSection(heading: string): string {
  const start = SPEC.indexOf(`### ${heading}`);
  if (start === -1) throw new Error(`spec section not found: ${heading}`);
  const rest = SPEC.slice(start + heading.length + 4);
  const end = rest.search(/\n##/);
  return end === -1 ? rest : rest.slice(0, end);
}

/** 小節中以 "- " 或 "1. " 開頭的條列，去掉前綴。 */
export function specItems(heading: string): string[] {
  return specSection(heading)
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => /^(- |\d+\. )/.test(l))
    .map((l) => l.replace(/^(- |\d+\. )/, ""));
}

/** 比對用：去標籤、解 HTML 實體、去所有空白。 */
export function flat(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, "");
}
