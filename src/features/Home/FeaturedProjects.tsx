import Link from "next/link";
import Arrow from "@/components/Arrow";
import { LineBadges, StationCode } from "@/components/LineBars";
import ProjectCover from "@/components/ProjectCover";
import { getFeaturedProjects } from "@/lib/projects";

const FeaturedProjects = () => {
  const featured = getFeaturedProjects();
  return (
    <section id="portfolio" className="scroll-mt-20 bg-ground text-ink">
      <div className="mx-auto max-w-[1280px] px-4 pb-20 md:px-5 md:pb-28">
        <h2 className="text-4xl font-black md:text-6xl">作品</h2>
        <ul className="mt-10 border-t-4 border-board md:mt-14">
          {featured.map((project) => (
            <li key={project.slug} className="border-b border-ink/15">
              <Link
                href={`/projects/${project.slug}`}
                className="group grid gap-5 py-7 md:grid-cols-[minmax(0,1fr)_320px] md:items-start md:gap-10 md:py-9"
              >
                <div className="flex min-w-0 flex-col gap-3">
                  <div className="flex items-center gap-4">
                    <StationCode project={project} size="lg" />
                    <h3 className="text-[28px] font-black leading-tight group-hover:underline group-hover:decoration-4 group-hover:underline-offset-8 md:text-[40px]">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-lg font-bold">{project.subtitle}</p>
                  <LineBadges types={project.types} />
                  <p className="max-w-[46ch] leading-relaxed text-ink-muted">{project.summary}</p>
                </div>
                <ProjectCover project={project} sizes="(min-width: 768px) 320px, 100vw" />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/projects"
          className="mt-10 inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-[3px] bg-board px-5 font-bold text-on-board hover:bg-board-soft"
        >
          看全部作品
          <Arrow dir="right" />
        </Link>
      </div>
    </section>
  );
};

export default FeaturedProjects;
