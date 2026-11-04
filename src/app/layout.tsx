import type { Metadata } from "next";
// Self-hosted via Fontsource: next/font/google fetches from Google at build time,
// and Google serves extensionless font URLs to Vercel's build machines, which crashes its loader.
import "@fontsource/noto-sans-tc/400.css";
import "@fontsource/noto-sans-tc/500.css";
import "@fontsource/noto-sans-tc/700.css";
import "@fontsource/noto-sans-tc/900.css";
import "@fontsource/overpass/latin-400.css";
import "@fontsource/overpass/latin-600.css";
import "@fontsource/overpass/latin-800.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "@/features/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s｜${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-Hant-TW"
      data-scroll-behavior="smooth"
    >
      <body
        className="antialiased"
      >
        <Navbar />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
