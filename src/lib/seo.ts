import type { Metadata } from "next";

export const SITE_URL = "https://hello-world.j606888.com";
export const SITE_NAME = "李彥增（丁丁）";
export const SITE_TITLE = "李彥增（丁丁）｜台南接案工程師";
export const SITE_DESCRIPTION =
  "台南全端工程師丁丁（李彥增），用 AI 加速，用一人工作室的預算做出 App 等級的品質。App、網站、後台系統、LINE 機器人，從需求討論、設計到上線一手包辦。";

/** Absolute URL on the site. The home page is the bare origin, matching what Next emits for canonical/og:url. */
export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : new URL(path, SITE_URL).toString();
}

/**
 * Per-page metadata. Next replaces (not merges) a parent's openGraph/twitter,
 * so every page builds the whole block through here.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title}｜${SITE_NAME}` : SITE_TITLE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "zh_TW",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
