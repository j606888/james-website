import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Magnetic from "@/components/Magnetic";
import { WORKS } from "@/content/works";
import CaseView from "@/features/work/CaseView";
import { workJsonLd } from "@/lib/jsonld";
import { SITE_NAME, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return WORKS.map((w) => ({ slug: w.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = WORKS.find((w) => w.slug === slug);
  if (!work) return {};
  return pageMetadata({ title: work.title, ogTitle: `${work.title}｜${SITE_NAME}`, description: work.one, path: `/work/${work.slug}` });
}

/** Opened directly (shared link, reload): a normal page instead of the overlay. */
export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const work = WORKS.find((w) => w.slug === slug);
  if (!work) notFound();
  return (
    <main className="case case-page" aria-labelledby="case-title">
      <JsonLd data={{ "@context": "https://schema.org", ...workJsonLd(work) }} />
      <CaseView work={work} />
      <Magnetic />
    </main>
  );
}
