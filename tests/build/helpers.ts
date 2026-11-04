import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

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

const PORT = 3199;

/** Runs `next start` on a fixed port against the last build. */
export async function startServer(): Promise<{ url: string; stop: () => Promise<void> }> {
  const url = `http://localhost:${PORT}`;
  const child = spawn("npx", ["next", "start", "-p", String(PORT)], { stdio: "ignore" });
  for (let i = 0; i < 120; i++) {
    try {
      await fetch(url);
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 250));
    }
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
