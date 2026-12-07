import { OG_SIZE, renderSiteOg } from "@/lib/og";
import { SITE_OG_TITLE } from "@/lib/seo";

export const alt = SITE_OG_TITLE;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderSiteOg({ role: "接案工程師", services: "網站・後台系統・App・AI 導入" });
}
