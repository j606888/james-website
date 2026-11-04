import { notFound } from "next/navigation";
import { PROJECT_TYPE_LABELS, projects, type ProjectType } from "@/data/projects";
import { stationCode } from "@/components/LineBars";
import { getProjectBySlug } from "@/lib/projects";
import { OG, OG_SIZE, publicDataUrl, renderOgCard } from "@/lib/og/Card";

/** Route colours as hex (globals.css --color-line-*). */
const LINE_HEX: Record<ProjectType, string> = {
  website: "#e3002c",
  app: "#0070bd",
  system: "#008659",
  "side-project": "#f8b61c",
};

/** Latin pair for the band (Bilingual Sign Rule). */
const TYPE_LATIN: Record<ProjectType, string> = {
  website: "Website",
  app: "App",
  system: "System",
  "side-project": "Side project",
};

export const alt = "作品介紹｜李彥增（丁丁）";
export const size = OG_SIZE;
export const contentType = "image/png";

// Image routes don't inherit the page's segment config; unknown slugs 404 instead of rendering on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();
  const main = project.types[0];
  const place = project.types.map((t) => PROJECT_TYPE_LABELS[t]).join("・");
  // Pair only the Chinese labels; App and Side project are already Latin.
  const placeLatin = project.types
    .filter((t) => PROJECT_TYPE_LABELS[t] !== TYPE_LATIN[t])
    .map((t) => TYPE_LATIN[t])
    .join("・");
  return renderOgCard({
    code: stationCode(project),
    codeBg: LINE_HEX[main],
    codeFg: main === "side-project" ? OG.board : OG.onBoard,
    place,
    placeLatin,
    title: project.title,
    sub: project.subtitle,
    lines: project.types.map((t) => LINE_HEX[t]),
    cover: project.images[0] ? await publicDataUrl(project.images[0].src) : undefined,
  });
}
