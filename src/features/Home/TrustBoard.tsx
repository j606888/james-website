import Link from "next/link";
import { TRUST_ITEMS } from "@/content/home";
import { getProjectBySlug } from "@/lib/projects";

/** 月台資訊板：每個數字都掛著出處作品。 */
const TrustBoard = () => {
  return (
    <section id="trust" aria-label="做過的事，用數字說" className="bg-board text-on-board">
      <ul className="mx-auto grid max-w-[1280px] px-4 md:grid-cols-2 md:px-5 lg:grid-cols-4">
        {TRUST_ITEMS.map((item) => {
          const project = getProjectBySlug(item.projectSlug);
          return (
            <li
              key={item.projectSlug}
              className="flex flex-col gap-3 border-b border-board-soft py-8 md:border-b-0 md:py-10 md:pr-6 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <p className="flex flex-col gap-2">
                <span className="font-latin text-[52px] font-extrabold leading-none tracking-[-0.02em] text-cta md:text-[64px]">
                  {item.value}
                </span>
                <span className="text-lg font-bold leading-snug">{item.label}</span>
              </p>
              {project && (
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-auto text-sm text-on-board-muted underline decoration-board-soft underline-offset-4 hover:text-on-board"
                >
                  出處：{project.title}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default TrustBoard;
