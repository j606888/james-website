import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_URL } from "@/lib/seo";
import { loadOgFont } from "./font";

/** Hex values of the design tokens in globals.css (next/og can't read CSS variables). */
export const OG = {
  ground: "#f3f5f4",
  board: "#15181b",
  ink: "#15181b",
  inkMuted: "#4a5258",
  onBoard: "#ffffff",
  onBoardMuted: "#b9c0c4",
  cta: "#f8b61c",
} as const;

export const OG_SIZE = { width: 1200, height: 630 };

export type OgCardProps = {
  /** Station-code plate in the sign's top band, e.g. "D00" or "A01". */
  code: string;
  /** Plate colour and its text colour. */
  codeBg: string;
  codeFg: string;
  /** Chinese name on the band, and its Latin pair (Bilingual Sign Rule). */
  place: string;
  placeLatin: string;
  title: string;
  sub: string;
  /** Route-line colours drawn along the bottom of the sign. */
  lines: string[];
  /** Screenshot as a data URL. */
  cover?: string;
};

const NOTO = "Noto Sans TC";
const LATIN = "Overpass";
const SIGNATURE = "丁丁｜李彥增";
const DOMAIN = new URL(SITE_URL).host;

/** 1200×630 station sign: enamel ground, white plate with a 2px board border, board top band. */
export function OgCard(p: OgCardProps) {
  const long = p.title.length > 14;
  const titleSize = p.cover ? (long ? 52 : 68) : long ? 64 : 84;
  return (
    <div style={{ display: "flex", width: "100%", height: "100%", background: OG.ground, padding: 40, fontFamily: NOTO }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          background: "#ffffff",
          border: `2px solid ${OG.board}`,
          borderRadius: 6,
          overflow: "hidden",
        }}
      >
        {/* 站牌頂帶 */}
        <div style={{ display: "flex", alignItems: "center", gap: 18, background: OG.board, color: OG.onBoard, padding: "18px 40px" }}>
          <div
            style={{
              display: "flex",
              background: p.codeBg,
              color: p.codeFg,
              borderRadius: 3,
              padding: "4px 12px 2px",
              fontFamily: LATIN,
              fontWeight: 800,
              fontSize: 26,
            }}
          >
            {p.code}
          </div>
          <div style={{ display: "flex", fontWeight: 700, fontSize: 30 }}>{p.place}</div>
          {p.placeLatin && (
            <div style={{ display: "flex", fontFamily: LATIN, fontWeight: 600, fontSize: 20, letterSpacing: "0.18em", color: OG.onBoardMuted }}>
              {p.placeLatin.toUpperCase()}
            </div>
          )}
        </div>

        {/* 牌面 */}
        <div style={{ display: "flex", flex: 1, gap: 40, padding: "44px 40px 0" }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 22 }}>
            <div style={{ display: "flex", flexDirection: "column", fontWeight: 900, fontSize: titleSize, lineHeight: 1.12, color: OG.ink }}>
              {splitTitle(p.title).map((line) => (
                <div key={line} style={{ display: "flex" }}>
                  {line}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", fontWeight: 500, fontSize: 28, lineHeight: 1.5, color: OG.inkMuted, maxWidth: 820, textWrap: "balance" }}>{p.sub}</div>
          </div>
          {p.cover && (
            // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
            <img
              src={p.cover}
              width={420}
              height={280}
              style={{ objectFit: "cover", borderRadius: 4, border: `2px solid ${OG.board}` }}
            />
          )}
        </div>

        {/* 路線與署名 */}
        <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "0 40px 34px" }}>
          <div style={{ display: "flex", flex: 1, alignItems: "center" }}>
            {p.lines.map((c, i) => (
              <div key={i} style={{ display: "flex", flex: 1, height: 8, background: c }} />
            ))}
            <div style={{ display: "flex", width: 28, height: 28, borderRadius: 999, border: `6px solid ${OG.board}`, background: "#ffffff" }} />
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <div style={{ display: "flex", fontWeight: 900, fontSize: 28, color: OG.ink }}>{SIGNATURE}</div>
            <div style={{ display: "flex", fontFamily: LATIN, fontWeight: 600, fontSize: 18, color: OG.inkMuted }}>{DOMAIN}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Break a headline after its question mark, as the Hero does; other titles wrap on their own. */
function splitTitle(title: string): string[] {
  return title.split(/(?<=？)/).filter(Boolean);
}

/** Renders a card to PNG with only the glyphs it uses. */
export async function renderOgCard(p: OgCardProps): Promise<ImageResponse> {
  const latin = [p.code, p.placeLatin.toUpperCase(), DOMAIN].join("");
  const [black, medium, bold, latinBold, latinSemi] = await Promise.all([
    loadOgFont(p.title + SIGNATURE, 900),
    loadOgFont(p.sub, 500),
    loadOgFont(p.place, 700),
    loadOgFont(latin, 800, fetch, "Overpass"),
    loadOgFont(latin, 600, fetch, "Overpass"),
  ]);
  return new ImageResponse(<OgCard {...p} />, {
    ...OG_SIZE,
    fonts: [
      { name: NOTO, data: black, weight: 900, style: "normal" },
      { name: NOTO, data: medium, weight: 500, style: "normal" },
      { name: NOTO, data: bold, weight: 700, style: "normal" },
      { name: LATIN, data: latinBold, weight: 800, style: "normal" },
      { name: LATIN, data: latinSemi, weight: 600, style: "normal" },
    ],
  });
}

/** A file under public/ as a data URL, for embedding in the image. */
/** Formats Satori decodes; anything else fails the build loudly instead of rendering broken. */
const COVER_MIME: Record<string, string> = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg" };

export async function publicDataUrl(src: string): Promise<string> {
  const buf = await readFile(join(process.cwd(), "public", src));
  const ext = src.split(".").pop()?.toLowerCase() ?? "";
  const mime = COVER_MIME[ext];
  if (!mime) throw new Error(`Share image cover must be PNG or JPEG, got "${src}"`);
  return `data:${mime};base64,${buf.toString("base64")}`;
}
