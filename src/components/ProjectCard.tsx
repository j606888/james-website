import Link from "next/link";
import type { Project } from "@/data/projects";
import { LineBadges, StationCode } from "./LineBars";
import ProjectCover from "./ProjectCover";

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Link href={`/projects/${project.slug}`} className="group flex flex-col gap-5 border-t-4 border-board pt-5">
      <ProjectCover
        project={project}
        sizes="(min-width: 1280px) 620px, (min-width: 768px) 50vw, 100vw"
        imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.02]"
      />
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <StationCode project={project} />
          <h2 className="text-2xl font-black leading-tight group-hover:underline group-hover:decoration-4 group-hover:underline-offset-8 md:text-[32px]">
            {project.title}
          </h2>
        </div>
        <p className="text-lg font-bold">{project.subtitle}</p>
        <LineBadges types={project.types} />
        <p className="max-w-[46ch] leading-relaxed text-ink-muted">{project.summary}</p>
      </div>
    </Link>
  );
};

export default ProjectCard;
