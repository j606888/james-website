import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

// Static instances of the self-hosted subset (scripts/fonts.mjs); next/og can't read woff2 or variable fonts.
const font = (w: 400 | 900) => readFile(join(process.cwd(), "src/fonts", `og-noto-${w}.ttf`));

/** Share image in the site's look: ink background, white type, a soft glow from below. */
export async function renderOg({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  const [regular, black] = await Promise.all([font(400), font(900)]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#050507",
          backgroundImage: "radial-gradient(circle at 50% 120%, rgba(244,242,238,0.16), rgba(5,5,7,0) 60%)",
          color: "#f4f2ee",
          fontFamily: "Noto Sans TC",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 900, letterSpacing: "0.12em" }}>丁丁</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", fontSize: 26, color: "rgba(244,242,238,0.58)", letterSpacing: "0.08em" }}>{kicker}</div>
          <div style={{ display: "flex", fontSize: title.length > 14 ? 64 : 80, fontWeight: 900, lineHeight: 1.12, letterSpacing: "0.03em" }}>{title}</div>
          <div style={{ display: "flex", fontSize: 30, color: "rgba(244,242,238,0.72)", lineHeight: 1.5, maxWidth: 980 }}>{sub}</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Noto Sans TC", data: regular, weight: 400, style: "normal" },
        { name: "Noto Sans TC", data: black, weight: 900, style: "normal" },
      ],
    },
  );
}
