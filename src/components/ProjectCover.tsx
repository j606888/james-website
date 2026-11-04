import Image from "next/image";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  sizes: string;
  priority?: boolean;
  /** Extra classes for the image or placeholder (e.g. a hover zoom). */
  imageClassName?: string;
};

/** 作品封面；沒有圖時是一塊深色站名牌（裝飾用，對螢幕報讀器隱藏）。 */
const ProjectCover = ({ project, sizes, priority = false, imageClassName = "" }: Props) => {
  const cover = project.images[0];
  return (
    <div className="relative aspect-[909/600] w-full overflow-hidden rounded-[4px] bg-board">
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
          aria-hidden="true"
          className={`absolute inset-0 flex flex-col justify-end gap-2 p-5 text-on-board md:p-6 ${imageClassName}`}
        >
          <span className="text-2xl font-black leading-tight text-on-board/80 md:text-3xl">{project.title}</span>
          <span className="text-sm font-bold text-on-board-muted">截圖整理中</span>
        </div>
      )}
    </div>
  );
};

export default ProjectCover;
