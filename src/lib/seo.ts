import type { Metadata } from "next";

export const SITE_URL = "https://hello-world.j606888.com";
export const SITE_NAME = "丁丁";
export const SITE_TITLE = "丁丁｜接案做網站、系統和 App";
export const SITE_OG_TITLE = "丁丁｜接案做網站、系統和 App";
export const SITE_DESCRIPTION = "丁丁｜接案的全端工程師。網站、後台系統、iOS App、AI 導入，從設計到上線一個人包辦。";
// LINE shows about two short lines of this, so it stays under ~30 characters.
export const SITE_OG_DESCRIPTION = "從設計到上線一個人包辦，先聊不收費。";

/** Absolute URL on the site. The home page is the bare origin, matching what Next emits for canonical/og:url. */
export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : new URL(path, SITE_URL).toString();
}

/**
 * Per-page metadata. Next replaces (not merges) a parent's openGraph/twitter,
 * so every page builds the whole block through here. The share image comes from
 * the route's own opengraph-image file, which Next adds by itself.
 */
export function pageMetadata({
  title,
  ogTitle,
  description,
  ogDescription,
  path,
}: {
  /** <title>; the layout's template adds 「｜丁丁」. Omit for the home page. */
  title?: string;
  ogTitle: string;
  description: string;
  ogDescription?: string;
  path: string;
}): Metadata {
  const og = { title: ogTitle, description: ogDescription ?? description };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "zh_TW", siteName: SITE_NAME, url: path, ...og },
    twitter: { card: "summary_large_image", ...og },
  };
}
