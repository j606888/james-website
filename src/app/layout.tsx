import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/seo";
import "./globals.css";

// Subsets made by scripts/fonts.mjs (only the characters the site uses). Run `yarn fonts` after changing copy.
const noto = localFont({
  src: "../fonts/noto-sans-tc.woff2",
  weight: "400 900",
  display: "swap",
  variable: "--noto",
  fallback: ["PingFang TC", "Microsoft JhengHei", "system-ui", "sans-serif"],
});
const inter = localFont({
  src: "../fonts/inter-tight.woff2",
  weight: "500 800",
  display: "swap",
  variable: "--inter",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s｜${SITE_NAME}` },
  description: SITE_DESCRIPTION,
};

export const viewport: Viewport = { themeColor: "#050507" };

export default function RootLayout({ children, modal }: { children: React.ReactNode; modal: React.ReactNode }) {
  return (
    <html lang="zh-Hant" data-scroll-behavior="smooth" className={`${noto.variable} ${inter.variable}`}>
      <body>
        {children}
        {modal}
        <Analytics />
      </body>
    </html>
  );
}
