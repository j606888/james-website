import { HERO } from "@/content/site";
import { OG_SIZE, renderOg } from "@/lib/og";
import { SITE_OG_DESCRIPTION, SITE_OG_TITLE } from "@/lib/seo";

export const alt = SITE_OG_TITLE;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ kicker: HERO.hi, title: HERO.title, sub: SITE_OG_DESCRIPTION });
}
