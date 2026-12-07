import { WORKS } from "@/content/works";
import { OG_SIZE, renderOg } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "丁丁的作品";

export function generateStaticParams() {
  return WORKS.map((w) => ({ slug: w.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = WORKS.find((w) => w.slug === slug)!;
  return renderOg({ kicker: `作品｜${work.tag}`, title: work.title, sub: work.one });
}
