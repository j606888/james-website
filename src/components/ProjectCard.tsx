import Link from "next/link";
import { PROJECT_TYPE_LABELS, type Project } from "@/data/projects";
import ProjectCover from "./ProjectCover";

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col gap-4 p-4 rounded-[10px] bg-[linear-gradient(99deg,#232323_9.67%,#161616_84.56%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB923C] md:p-5"
    >
      <ProjectCover
        project={project}
        sizes="(min-width: 768px) 50vw, 100vw"
        imageClassName="transition-transform duration-1000 group-hover:scale-103"
      />
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          {project.types.map((type) => (
            <span
              key={type}
              className="bg-[#3F3F3F]/60 text-[#F2F2F2] text-xs rounded-sm h-[24px] px-2 flex items-center"
            >
              {PROJECT_TYPE_LABELS[type]}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-semibold text-[#F2F2F2] md:text-[22px]">{project.title}</h3>
        <p className="text-[#C2C2C2]">{project.subtitle}</p>
        <p className="text-[#A1A1A1] leading-[160%]">{project.summary}</p>
      </div>
    </Link>
  );
};

export default ProjectCard;
