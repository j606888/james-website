import Link from "next/link";
import ProjectCover from "@/components/ProjectCover";
import { getFeaturedProjects } from "@/lib/projects";

const Portfolio = () => {
  const featured = getFeaturedProjects();
  return (
    <div className="relative px-5 scroll-mt-[80px]" id="portfolio">
      <div className="max-w-[1280px] w-full mx-auto">
        <div className="flex flex-col gap-6 md:gap-10">
          <div className="flex flex-col gap-2 items-center">
            <h3 className="text-xl font-semibold text-[#F2F2F2] md:text-[28px]">
              作品集
            </h3>
            <p className="text-sm text-[#C2C2C2] md:text-base lg:text-lg">
              接案 & Side Project
            </p>
          </div>
          <div className="flex flex-col gap-6">
            {featured.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col gap-4 p-4 bg-[linear-gradient(180deg,#3A3A3A_9.79%,#181818_89.02%)] rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB923C] md:flex-row-reverse md:p-6 md:bg-[linear-gradient(99deg,#232323_9.67%,#161616_84.56%)]"
              >
                <div className="md:w-[45%]">
                  <ProjectCover
                    project={project}
                    sizes="(min-width: 768px) 45vw, 100vw"
                    imageClassName="transition-transform duration-1000 group-hover:scale-103"
                  />
                </div>
                <div className="flex flex-col gap-4 md:py-3 md:pr-4 md:flex-1">
                  <h4 className="text-xl font-semibold text-[#F2F2F2] md:text-[24px]">
                    {project.title}
                  </h4>
                  <p className="text-[#C2C2C2] md:text-lg">{project.subtitle}</p>
                  <p className="text-[#D3D3D3] leading-[160%] md:text-lg">
                    {project.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <Link
            href="/projects"
            className="self-center h-[40px] px-6 border border-[#F2F2F2] text-white rounded-sm flex items-center whitespace-nowrap hover:bg-white/10 md:font-medium"
          >
            看全部作品 →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
