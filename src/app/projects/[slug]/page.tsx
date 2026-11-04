import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import ProjectDetail from "@/features/ProjectDetail";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { projectJsonLd } from "@/lib/jsonld";
import { getAdjacentProjects, getProjectBySlug } from "@/lib/projects";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${slug}`,
    image: { url: `/projects/${slug}/opengraph-image`, alt: `${project.title}：${project.subtitle}` },
  });
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const { prev, next } = getAdjacentProjects(slug);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...projectJsonLd(project) }} />
      <ProjectDetail project={project} prev={prev} next={next} />
    </>
  );
}
