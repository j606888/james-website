import { PROJECT_TYPE_LABELS, type ProjectType } from "@/data/projects";

export const LINE_COLOR: Record<ProjectType, string> = {
  website: "bg-line-website",
  app: "bg-line-app",
  system: "bg-line-system",
  "side-project": "bg-line-side",
};

/** 作品類型＝路線色：圓點＋路線名，像站牌上的轉乘標示。 */
export const LineBadges = ({ types, tone = "on-ground" }: { types: ProjectType[]; tone?: "on-ground" | "on-board" }) => (
  <ul className="flex flex-wrap gap-x-4 gap-y-1">
    {types.map((type) => (
      <li key={type} className={`flex items-center gap-1.5 text-sm font-bold ${tone === "on-board" ? "text-on-board-muted" : "text-ink-muted"}`}>
        <span aria-hidden className={`size-3 rounded-full ${LINE_COLOR[type]}`} />
        {PROJECT_TYPE_LABELS[type]}
      </li>
    ))}
  </ul>
);

/** 站牌左緣的路線色條，多類型時並排。 */
export const LineStripe = ({ types }: { types: ProjectType[] }) => (
  <span aria-hidden className="flex w-3 shrink-0 gap-0.5 self-stretch">
    {types.map((type) => (
      <span key={type} className={`flex-1 rounded-[1px] ${LINE_COLOR[type]}`} />
    ))}
  </span>
);
