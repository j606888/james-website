import Link from "next/link";
import Arrow from "@/components/Arrow";
import { LineBadges, StationCode } from "@/components/LineBars";
import { AI_SECTION } from "@/content/home";
import { getProjectBySlug } from "@/lib/projects";

const HowIUseAI = () => {
  const office = getProjectBySlug("claude-office");
  return (
    <section id="how-i-use-ai" className="scroll-mt-20 bg-board text-on-board">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-4 py-20 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16 md:px-5 md:py-28">
        <div className="flex flex-col gap-8">
          <h2 className="text-4xl font-black md:text-6xl">{AI_SECTION.title}</h2>
          <p className="max-w-[38em] text-lg leading-[1.9] text-on-board-muted md:text-xl">{AI_SECTION.body}</p>
        </div>
        {office && (
          <Link href={`/projects/${office.slug}`} className="group flex flex-col gap-4 self-end border-t-4 border-cta pt-6">
            <div className="flex items-center gap-4">
              <StationCode project={office} size="lg" />
              <h3 className="text-[32px] font-black leading-tight md:text-[40px]">{office.title}</h3>
            </div>
            <p className="text-lg font-bold">{office.subtitle}</p>
            <LineBadges types={office.types} tone="on-board" />
            <p className="leading-relaxed text-on-board-muted">{office.summary}</p>
            <span className="mt-2 inline-flex items-center gap-2 font-bold text-cta group-hover:underline group-hover:underline-offset-4">
              看 Claude Office
              <Arrow dir="right" />
            </span>
          </Link>
        )}
      </div>
    </section>
  );
};

export default HowIUseAI;
