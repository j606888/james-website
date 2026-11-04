import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Suspense } from "react";
import { projects } from "@/data/projects";
import { filterProjects } from "@/lib/projects";
import FilterTabs from "@/features/Projects/FilterTabs";
import ProjectGrid from "@/features/Projects/ProjectGrid";
import ProjectsBrowser from "@/features/Projects/ProjectsBrowser";

export const metadata: Metadata = pageMetadata({
  title: "作品集",
  description: "丁丁做過的網站、App、後台系統與 side project。",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main className="bg-ground text-ink">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-4 pb-24 pt-14 md:gap-14 md:px-5 md:pt-24">
        <div className="flex flex-col gap-3">
          <h1 className="text-5xl font-black md:text-7xl">作品集</h1>
          <p className="text-lg text-ink-muted md:text-xl">接案 &amp; Side Project</p>
        </div>
        <Suspense
          fallback={
            <div className="flex flex-col gap-10">
              <FilterTabs active="all" />
              <ProjectGrid projects={filterProjects(projects, "all")} />
            </div>
          }
        >
          <ProjectsBrowser projects={projects} />
        </Suspense>
      </div>
    </main>
  );
}
