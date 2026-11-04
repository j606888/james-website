import type { Metadata } from "next";
import { Suspense } from "react";
import { projects } from "@/data/projects";
import { filterProjects } from "@/lib/projects";
import FilterTabs from "@/features/Projects/FilterTabs";
import ProjectGrid from "@/features/Projects/ProjectGrid";
import ProjectsBrowser from "@/features/Projects/ProjectsBrowser";

export const metadata: Metadata = {
  title: "作品集",
  description: "Lee 做過的網站、App、後台系統與 side project。",
};

export default function ProjectsPage() {
  return (
    <main className="px-5 pt-12 pb-20 md:pt-20">
      <div className="max-w-[1280px] w-full mx-auto flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col gap-2 items-center">
          <h1 className="text-[28px] font-semibold text-[#F2F2F2] md:text-[36px]">作品集</h1>
          <p className="text-sm text-[#C2C2C2] md:text-base lg:text-lg">接案 & Side Project</p>
        </div>
        <Suspense
          fallback={
            <div className="flex flex-col gap-8">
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
