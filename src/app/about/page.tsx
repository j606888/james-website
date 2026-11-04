import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { ABOUT_PARAGRAPHS } from "@/content/home";
import About from "@/features/About";

export const metadata: Metadata = pageMetadata({
  title: "關於我",
  description: ABOUT_PARAGRAPHS[0].split("。")[0] + "。",
  path: "/about",
});

export default function AboutPage() {
  return <About />;
}
