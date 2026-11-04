import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createServer } from "node:net";

/** Reads the statically generated HTML for a route from the last `yarn build`. */
export function readPage(route: string): string {
  const name = route === "/" ? "index" : route.replace(/^\//, "");
  return readFileSync(join(".next/server/app", `${name}.html`), "utf8");
}

/** Rendered markup only: drops <script> blocks (they carry the RSC payload, which repeats text). */
export function markup(html: string): string {
  return html.replace(/<script\b[\s\S]*?<\/script>/g, "");
}

/** Escapes text the way React does in rendered HTML, for comparing data strings with markup. */
export function esc(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

/** All <a ...>...</a> elements in the HTML. */
export function anchors(html: string): string[] {
  return html.match(/<a\b[^>]*>[\s\S]*?<\/a>/g) ?? [];
}

/** A port the OS says is free right now (test files run in parallel, so each server needs its own). */
function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const srv = createServer();
    srv.once("error", reject);
    srv.listen(0, () => {
      const { port } = srv.address() as { port: number };
      srv.close(() => resolve(port));
    });
  });
}

/** Runs `next start` on a free port against the last build. */
export async function startServer(): Promise<{ url: string; stop: () => Promise<void> }> {
  const port = await freePort();
  const url = `http://localhost:${port}`;
  const child = spawn("npx", ["next", "start", "-p", String(port)], { stdio: "ignore" });
  let exited = false;
  child.once("exit", () => (exited = true));
  let up = false;
  for (let i = 0; i < 120 && !exited; i++) {
    try {
      await fetch(url);
      up = true;
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 250));
    }
  }
  if (!up) {
    child.kill();
    throw new Error(exited ? "next start exited early" : `next start did not come up on ${url}`);
  }
  return {
    url,
    stop: () =>
      new Promise<void>((resolve) => {
        child.once("exit", () => resolve());
        child.kill();
      }),
  };
}

/** The <head> element of a rendered page. */
export function head(html: string): string {
  return html.match(/<head\b[\s\S]*?<\/head>/)?.[0] ?? "";
}

/** content of <meta property|name="key">, regardless of attribute order; undefined if absent. */
export function metaContent(html: string, key: string): string | undefined {
  for (const tag of html.match(/<meta\b[^>]*>/g) ?? []) {
    const k = tag.match(/\b(?:property|name)="([^"]*)"/)?.[1];
    if (k === key) return tag.match(/\bcontent="([^"]*)"/)?.[1];
  }
  return undefined;
}

/** href of <link rel="canonical">, regardless of attribute order. */
export function canonical(html: string): string | undefined {
  const tag = (html.match(/<link\b[^>]*>/g) ?? []).find((t) => /\brel="canonical"/.test(t));
  return tag?.match(/\bhref="([^"]*)"/)?.[1];
}
