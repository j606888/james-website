import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/data/projects";

const ProjectGrid = ({ projects }: { projects: Project[] }) => {
  if (projects.length === 0) {
    return <p className="py-10 text-lg text-ink-muted">這個分類還沒有作品。</p>;
  }
  return (
    <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
};

export default ProjectGrid;
