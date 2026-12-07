import type { Metadata } from "next";
import SharkPlayground from "@/features/shark/SharkPlayground";
import { SITE_NAME, pageMetadata } from "@/lib/seo";
import "@/features/shark/shark.css";

export const metadata: Metadata = pageMetadata({
  title: "毛絨鯊魚",
  ogTitle: `毛絨鯊魚｜${SITE_NAME}`,
  description: "一隻會游來游去的毛絨鯊魚，和一隻可以抓起來拉、拋起來摔的果凍海豚。沒有用任何 3D 模型，全部用 Three.js 即時算出來。",
  path: "/shark",
});

export default function SharkPage() {
  return <SharkPlayground />;
}
