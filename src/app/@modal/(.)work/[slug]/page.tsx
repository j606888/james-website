import { notFound } from "next/navigation";
import { WORKS } from "@/content/works";
import CaseModal from "@/features/work/CaseModal";

export const dynamicParams = false;

export function generateStaticParams() {
  return WORKS.map((w) => ({ slug: w.slug }));
}

/** Clicking a work card on the home page lands here: the case opens over the home page. */
export default async function InterceptedWork({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const work = WORKS.find((w) => w.slug === slug);
  if (!work) notFound();
  return <CaseModal work={work} />;
}
