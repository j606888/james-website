import type { Project } from "@/data/projects";

/** 只有標為可公開的客戶才顯示名稱。 */
export function visibleClient(project: Project): Project["client"] | undefined {
  return project.client?.public ? project.client : undefined;
}
