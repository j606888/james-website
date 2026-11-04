import Image from "next/image";
import type { Project } from "@/data/projects";
import { LINE_COLOR, stationCode } from "./LineBars";

type Props = {
  project: Project;
  sizes: string;
  priority?: boolean;
  /** Extra classes for the image (e.g. a hover zoom). */
  imageClassName?: string;
};

/** 作品封面；沒有截圖時是一塊淺色琺瑯站牌（裝飾用，對螢幕報讀器隱藏），高度只有截圖的一半。 */
const ProjectCover = ({ project, sizes, priority = false, imageClassName = "" }: Props) => {
  const cover = project.images[0];
  if (!cover) {
    return (
      <div
        data-placeholder="true"
        aria-hidden="true"
        className="flex aspect-[909/300] w-full flex-col justify-between overflow-hidden rounded-[4px] border-2 border-ink/15 bg-white"
      >
        <div className="flex h-2">
          {project.types.map((type) => (
            <span key={type} className={`flex-1 ${LINE_COLOR[type]}`} />
          ))}
        </div>
        <div className="flex items-end justify-between gap-4 px-5 pb-4">
          <span className="font-latin text-3xl font-extrabold text-ink/25 md:text-4xl">{stationCode(project)}</span>
          <span className="text-sm font-bold text-ink-muted">截圖整理中</span>
        </div>
      </div>
    );
  }
  return (
    <div className="relative aspect-[909/600] w-full overflow-hidden rounded-[4px] bg-board">
      <Image src={cover.src} alt={cover.alt} fill sizes={sizes} priority={priority} className={`object-cover ${imageClassName}`} />
    </div>
  );
};

export default ProjectCover;
