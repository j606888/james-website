import Link from "next/link";
import { PROJECT_TYPES, PROJECT_TYPE_LABELS } from "@/data/projects";
import type { ProjectFilter } from "@/lib/projects";

const TABS: { filter: ProjectFilter; label: string }[] = [
  { filter: "all", label: "全部" },
  ...PROJECT_TYPES.map((type) => ({ filter: type, label: PROJECT_TYPE_LABELS[type] })),
];

const FilterTabs = ({ active }: { active: ProjectFilter }) => {
  return (
    <nav aria-label="作品類型" className="flex flex-wrap justify-center gap-2">
      {TABS.map(({ filter, label }) => {
        const selected = filter === active;
        return (
          <Link
            key={filter}
            href={filter === "all" ? "/projects" : `/projects?type=${filter}`}
            scroll={false}
            aria-current={selected ? "page" : undefined}
            className={`h-[36px] px-4 rounded-full flex items-center whitespace-nowrap text-sm md:text-base transition-colors ${
              selected
                ? "bg-[#FFFFFF]/90 text-black font-medium"
                : "border border-[#3F3F3F] text-[#C2C2C2] hover:text-[#F2F2F2] hover:border-[#777]"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
};

export default FilterTabs;
