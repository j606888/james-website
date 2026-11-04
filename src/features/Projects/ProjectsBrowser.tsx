"use client";

import { useSearchParams } from "next/navigation";
import type { Project } from "@/data/projects";
import { filterProjects, parseProjectType } from "@/lib/projects";
import FilterTabs from "./FilterTabs";
import ProjectGrid from "./ProjectGrid";

const ProjectsBrowser = ({ projects }: { projects: Project[] }) => {
  const filter = parseProjectType(useSearchParams().getAll("type"));
  return (
    <div className="flex flex-col gap-10">
      <FilterTabs active={filter} />
      <ProjectGrid projects={filterProjects(projects, filter)} />
    </div>
  );
};

export default ProjectsBrowser;
