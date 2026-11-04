import type { Metadata } from "next";
import { Noto_Sans_TC, Overpass } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "@/features/Navbar";
import SiteFooter from "@/components/SiteFooter";

const notoTC = Noto_Sans_TC({
  variable: "--font-noto-tc",
  weight: ["400", "500", "700", "900"],
  display: "swap",
  preload: false,
});

const overpass = Overpass({
  variable: "--font-overpass",
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hello-world.j606888.com"),
  title: {
    default: "李彥增（丁丁）｜台南接案工程師",
    template: "%s｜李彥增（丁丁）",
  },
  description:
    "台南全端工程師丁丁（李彥增），用 AI 加速，用一人工作室的預算做出 App 等級的品質。App、網站、後台系統、LINE 機器人，從需求討論、設計到上線一手包辦。",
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
      className={`${notoTC.variable} ${overpass.variable}`}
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
