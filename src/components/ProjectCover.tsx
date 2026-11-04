import Image from "next/image";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  sizes: string;
  priority?: boolean;
  /** Extra classes for the image or placeholder (e.g. a hover zoom). */
  imageClassName?: string;
};

const ProjectCover = ({ project, sizes, priority = false, imageClassName = "" }: Props) => {
  const cover = project.images[0];
  return (
    <div className="relative aspect-[909/600] w-full overflow-hidden rounded-[10px]">
      {cover ? (
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${imageClassName}`}
        />
      ) : (
        <div
          data-placeholder="true"
          className={`absolute inset-0 flex items-center justify-center p-6 bg-[linear-gradient(135deg,#2A2A2A_0%,#161616_100%)] ${imageClassName}`}
        >
          <span className="text-center text-lg font-semibold text-[#F2F2F2]/40 md:text-2xl">
            {project.title}
          </span>
        </div>
      )}
    </div>
  );
};

export default ProjectCover;
