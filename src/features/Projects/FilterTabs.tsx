import Link from "next/link";
import { LINE_COLOR } from "@/components/LineBars";
import { PROJECT_TYPES, PROJECT_TYPE_LABELS } from "@/data/projects";
import type { ProjectFilter } from "@/lib/projects";

const TABS: { filter: ProjectFilter; label: string }[] = [
  { filter: "all", label: "全部" },
  ...PROJECT_TYPES.map((type) => ({ filter: type, label: PROJECT_TYPE_LABELS[type] })),
];

/** 路線圖圖例：每個類型一條路線色；選取中的用轉乘環記號。 */
const FilterTabs = ({ active }: { active: ProjectFilter }) => {
  return (
    <nav aria-label="作品類型" className="flex flex-wrap gap-2">
      {TABS.map(({ filter, label }) => {
        const selected = filter === active;
        const color = filter === "all" ? "bg-board" : LINE_COLOR[filter];
        return (
          <Link
            key={filter}
            href={filter === "all" ? "/projects" : `/projects?type=${filter}`}
            scroll={false}
            aria-current={selected ? "page" : undefined}
            className={`flex h-11 items-center gap-2 whitespace-nowrap rounded-[3px] border-2 px-4 font-bold transition-colors ${
              selected ? "border-board bg-board text-on-board" : "border-ink/20 text-ink hover:border-board"
            }`}
          >
            <span
              aria-hidden
              className={`grid size-4 place-items-center rounded-full ${color} ${selected ? "ring-2 ring-on-board ring-offset-2 ring-offset-board" : ""}`}
            />
            {label}
          </Link>
        );
      })}
    </nav>
  );
};

export default FilterTabs;
