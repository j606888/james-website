import { PROJECT_TYPE_LABELS, type Project, type ProjectType } from "@/data/projects";

export const LINE_COLOR: Record<ProjectType, string> = {
  website: "bg-line-website",
  app: "bg-line-app",
  system: "bg-line-system",
  "side-project": "bg-line-side",
};

const LINE_CODE: Record<ProjectType, string> = {
  website: "W",
  app: "A",
  system: "S",
  "side-project": "P",
};

/** 站碼：主要類型的路線代號＋順序，例如 A01。 */
export function stationCode(project: Project): string {
  return `${LINE_CODE[project.types[0]]}${String(project.order).padStart(2, "0")}`;
}

/** 站碼牌：主要路線色底、白字，像高捷的站號。 */
export const StationCode = ({ project, size = "md" }: { project: Project; size?: "md" | "lg" }) => (
  <span
    className={`inline-flex shrink-0 items-center justify-center rounded-[4px] font-latin font-extrabold leading-none text-white ${LINE_COLOR[project.types[0]]} ${
      size === "lg" ? "h-12 min-w-16 px-2.5 text-2xl" : "h-9 min-w-12 px-2 text-lg"
    } ${project.types[0] === "side-project" ? "!text-board" : ""}`}
  >
    {stationCode(project)}
  </span>
);

/** 類型（路線）資訊列：放在標題下方。 */
export const LineBadges = ({ types, tone = "on-ground" }: { types: ProjectType[]; tone?: "on-ground" | "on-board" }) => (
  <ul className="flex flex-wrap gap-x-4 gap-y-1">
    {types.map((type) => (
      <li
        key={type}
        className={`flex items-center gap-1.5 text-sm font-bold ${tone === "on-board" ? "text-on-board-muted" : "text-ink-muted"}`}
      >
        <span aria-hidden className={`size-3 rounded-full ${LINE_COLOR[type]}`} />
        {PROJECT_TYPE_LABELS[type]}
      </li>
    ))}
  </ul>
);
