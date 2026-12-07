import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

const BG = "#050507", INK = "#f4f2ee", DIM = "rgba(244,242,238,0.62)", GOLD = "#f5c86a";

// Static instances of the self-hosted subset (scripts/fonts.mjs); next/og can't read woff2 or variable fonts.
const font = (w: 400 | 900) => readFile(join(process.cwd(), "src/fonts", `og-noto-${w}.ttf`));

// Stars kept mostly to the side bands: LINE and other chat apps crop the image to its centre square,
// so everything that has to be read sits in the middle 630 px and the sides are only decoration.
const STARS: [x: number, y: number, r: number, o: number][] = [
  [70, 90, 3, 0.7], [180, 60, 2, 0.45], [235, 210, 2.5, 0.6], [110, 300, 2, 0.35], [60, 470, 3, 0.55],
  [200, 540, 2, 0.4], [150, 410, 1.5, 0.5], [1010, 80, 2.5, 0.6], [1130, 150, 2, 0.4], [960, 260, 2, 0.45],
  [1120, 330, 3, 0.65], [1040, 450, 2, 0.4], [1150, 540, 2.5, 0.5], [980, 570, 1.5, 0.45], [330, 70, 1.5, 0.35],
  [880, 560, 1.5, 0.35],
];

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        background: BG,
        backgroundImage: "radial-gradient(circle at 50% 46%, rgba(245,200,106,0.16), rgba(5,5,7,0) 42%)",
        color: INK,
        fontFamily: "Noto Sans TC",
        textAlign: "center",
      }}
    >
      {STARS.map(([x, y, r, o]) => (
        <div key={`${x}-${y}`} style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: INK, opacity: o }} />
      ))}
      {children}
    </div>
  );
}

/** 「丁丁」 followed by the gold star the favicon also carries. */
function Name({ size }: { size: number }) {
  const dot = Math.round(size * 0.16);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", fontSize: size, fontWeight: 900, lineHeight: 1, letterSpacing: "0.04em" }}>
      丁丁
      <div style={{ width: dot, height: dot, borderRadius: dot, background: GOLD, marginLeft: size * 0.03, marginBottom: size * 0.1 }} />
    </div>
  );
}

const render = async (node: React.ReactElement) => {
  const [regular, black] = await Promise.all([font(400), font(900)]);
  return new ImageResponse(node, {
    ...OG_SIZE,
    fonts: [
      { name: "Noto Sans TC", data: regular, weight: 400, style: "normal" },
      { name: "Noto Sans TC", data: black, weight: 900, style: "normal" },
    ],
  });
};

/** Home share image: the name is the thing a thumbnail has room for. */
export function renderSiteOg({ role, services }: { role: string; services: string }) {
  return render(
    <Frame>
      <Name size={190} />
      <div style={{ display: "flex", marginTop: 34, fontSize: 60, fontWeight: 900, letterSpacing: "0.12em" }}>{role}</div>
      <div style={{ display: "flex", marginTop: 22, fontSize: 30, color: DIM, letterSpacing: "0.04em" }}>{services}</div>
    </Frame>,
  );
}

/** Work share image: whose work, what kind, and its name. */
export function renderWorkOg({ kind, title }: { kind: string; title: string }) {
  // 「練舞筆記 Dance Notes」: the English name goes on its own smaller line instead of wrapping mid-name.
  const [, main = title, en] = title.match(/^(.+?)\s+([A-Za-z].*)$/) ?? [];
  return render(
    <Frame>
      <Name size={64} />
      <div style={{ display: "flex", marginTop: 44, fontSize: 32, color: GOLD, letterSpacing: "0.12em" }}>{kind}</div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 18, maxWidth: 620, fontSize: main.length > 8 ? 60 : main.length > 6 ? 76 : 92, fontWeight: 900, lineHeight: 1.18 }}>
        {main}
      </div>
      {en && <div style={{ display: "flex", marginTop: 14, fontSize: 36, color: DIM, letterSpacing: "0.04em" }}>{en}</div>}
    </Frame>,
  );
}
