import { HERO } from "@/content/home";
import { SITE_IMAGE_ALT } from "@/lib/seo";
import { OG, OG_SIZE, renderOgCard } from "@/lib/og/Card";

export const alt = SITE_IMAGE_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    code: "D00",
    codeBg: OG.cta,
    codeFg: OG.board,
    place: "台南",
    placeLatin: "Tainan",
    title: HERO.title,
    sub: "App、網站、後台系統、LINE 機器人，從需求討論、設計到上線一手包辦。",
    lines: [OG.board],
  });
}
