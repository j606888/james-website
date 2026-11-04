import { PROJECT_TYPES, projects, type Project, type ProjectType } from "@/data/projects";

export type ProjectFilter = ProjectType | "all";

const byOrder = (a: Project, b: Project) => a.order - b.order;
const sorted = [...projects].sort(byOrder);

export function parseProjectType(value: string | string[] | null | undefined): ProjectFilter {
  const raw = Array.isArray(value) ? value[0] : value;
  return PROJECT_TYPES.find((type) => type === raw) ?? "all";
}

export function filterProjects(list: Project[], filter: ProjectFilter): Project[] {
  const matched = filter === "all" ? list : list.filter((p) => p.types.includes(filter));
  return [...matched].sort(byOrder);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev: Project | null; next: Project | null } {
  const index = sorted.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return { prev: sorted[index - 1] ?? null, next: sorted[index + 1] ?? null };
}

export function getFeaturedProjects(): Project[] {
  return sorted.filter((p) => p.featured);
}
