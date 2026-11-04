/**
 * Loads a font subset (only the glyphs in `text`) from Google Fonts for next/og.
 * Throws instead of falling back: a missing CJK font renders tofu boxes, which is worse than a failed build.
 */
export async function loadOgFont(
  text: string,
  weight: 400 | 500 | 600 | 700 | 800 | 900,
  fetchImpl: typeof fetch = fetch,
  family: "Noto Sans TC" | "Overpass" = "Noto Sans TC",
): Promise<ArrayBuffer> {
  const unique = [...new Set(text)].join("");
  const cssUrl = new URL("https://fonts.googleapis.com/css2");
  cssUrl.searchParams.set("family", `${family}:wght@${weight}`);
  cssUrl.searchParams.set("text", unique);

  const css = await fetchImpl(cssUrl.toString());
  if (!css.ok) throw new Error(`OG font load failed: ${family} CSS ${css.status}`);
  const src = (await css.text()).match(/src:\s*url\(([^)]+)\)/)?.[1];
  if (!src) throw new Error("OG font load failed: no font url in CSS");

  const font = await fetchImpl(src);
  if (!font.ok) throw new Error(`OG font load failed: font ${font.status}`);
  return font.arrayBuffer();
}
