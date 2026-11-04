import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "@/features/Navbar";
import SiteFooter from "@/components/SiteFooter";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hello-world.j606888.com"),
  title: {
    default: "Lee 李彥增｜接案全端工程師",
    template: "%s | Lee 李彥增",
  },
  description:
    "台南全端工程師 Lee，用 AI 加速，用一人工作室的預算做出 App 等級的品質。App、網站、後台系統、LINE 機器人，從需求討論、設計到上線一手包辦。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW" data-scroll-behavior="smooth">
      <body
        className={`${roboto.variable} antialiased`}
      >
        <Navbar />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
