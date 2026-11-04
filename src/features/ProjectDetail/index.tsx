import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import ProjectCover from "@/components/ProjectCover";
import { PROJECT_TYPE_LABELS, type Project } from "@/data/projects";

const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="flex flex-col gap-3">
    <h2 className="text-lg font-semibold text-[#F2F2F2] md:text-xl">{title}</h2>
    {children}
  </section>
);

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="flex flex-col gap-2 text-[#C2C2C2] leading-[160%] md:text-lg">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <span aria-hidden className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#FB923C]" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Meta = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex flex-col gap-1">
    <dt className="text-sm text-[#A1A1A1]">{label}</dt>
    <dd className="text-[#F2F2F2]">{children}</dd>
  </div>
);

type Props = { project: Project; prev: Project | null; next: Project | null };

const ProjectDetail = ({ project, prev, next }: Props) => {
  const { client, year, duration, testimonials, links, notice } = project;
  return (
    <main className="px-5 pt-10 pb-20 md:pt-16">
      <article className="max-w-[880px] w-full mx-auto flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <Link href="/projects" className="self-start text-sm text-[#A1A1A1] hover:text-[#F2F2F2]">
            ← 所有作品
          </Link>
          <div className="flex flex-wrap gap-2">
            {project.types.map((type) => (
              <span
                key={type}
                className="bg-[#3F3F3F]/60 text-[#F2F2F2] text-xs rounded-sm h-[24px] px-2 flex items-center"
              >
                {PROJECT_TYPE_LABELS[type]}
              </span>
            ))}
          </div>
          <h1 className="text-[28px] font-semibold text-[#F2F2F2] leading-tight md:text-[40px]">
            {project.title}
          </h1>
          <p className="text-lg text-[#C2C2C2] md:text-xl">{project.subtitle}</p>
          {notice && (
            <p
              data-notice
              className="border-l-4 border-[#FB923C] bg-[#FB923C]/10 px-4 py-3 text-[#F2F2F2] rounded-r-sm"
            >
              {notice}
            </p>
          )}
          {(client || year || duration) && (
            <dl className="grid gap-4 pt-2 sm:grid-cols-3">
              {client && (
                <Meta label="客戶">
                  {client.url ? (
                    <a href={client.url} {...EXTERNAL} className="underline underline-offset-4 hover:text-[#FB923C]">
                      {client.name}
                    </a>
                  ) : (
                    client.name
                  )}
                </Meta>
              )}
              {year && <Meta label="年份">{year}</Meta>}
              {duration && <Meta label="時程">{duration}</Meta>}
            </dl>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <ProjectCover project={project} sizes="(min-width: 920px) 880px, 100vw" priority />
          {project.images.slice(1).map((img) => (
            <div key={img.src} className="relative aspect-[909/600] w-full overflow-hidden rounded-[10px]">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 920px) 880px, 100vw" className="object-cover" />
            </div>
          ))}
        </div>

        <Section title="我負責什麼">
          <p className="text-[#C2C2C2] leading-[160%] md:text-lg">{project.role}</p>
        </Section>
        <Section title="遇到的問題">
          <p className="text-[#C2C2C2] leading-[160%] md:text-lg">{project.problem}</p>
        </Section>
        <Section title="怎麼解決">
          <BulletList items={project.solution} />
        </Section>
        <Section title="使用技術">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="bg-[#3F3F3F]/60 text-[#F2F2F2] text-sm rounded-sm h-[28px] px-3 flex items-center">
                {t}
              </span>
            ))}
          </div>
        </Section>
        <Section title="成果">
          <BulletList items={project.results} />
        </Section>
        {testimonials && testimonials.length > 0 && (
          <Section title="使用者怎麼說">
            <div className="flex flex-col gap-4">
              {testimonials.map((t) => (
                <figure key={t.quote} className="rounded-[10px] bg-[linear-gradient(99deg,#232323_9.67%,#161616_84.56%)] p-5">
                  <blockquote className="text-[#F2F2F2] leading-[160%] md:text-lg">「{t.quote}」</blockquote>
                  <figcaption className="mt-3 text-sm text-[#A1A1A1]">— {t.author}</figcaption>
                </figure>
              ))}
            </div>
          </Section>
        )}
        {links.length > 0 && (
          <Section title="相關連結">
            <div className="flex flex-wrap gap-3">
              {links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  {...EXTERNAL}
                  className="h-[40px] px-4 border border-[#F2F2F2] text-white rounded-sm flex items-center whitespace-nowrap hover:bg-white/10"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </Section>
        )}

        <div className="flex flex-col items-center gap-4 rounded-[10px] bg-[linear-gradient(99deg,#232323_9.67%,#161616_84.56%)] px-5 py-8 text-center">
          <p className="text-lg text-[#F2F2F2] md:text-xl">有類似的想法嗎？</p>
          <Link
            href="/#contact"
            className="h-[40px] px-6 bg-[#FFFFFF]/90 rounded-sm text-black font-medium flex items-center whitespace-nowrap"
          >
            免費聊聊你的需求
          </Link>
        </div>

        {(prev || next) && (
          <nav aria-label="其他作品" className="grid gap-4 sm:grid-cols-2">
            {prev && (
              <Link
                href={`/projects/${prev.slug}`}
                data-adjacent="prev"
                className="flex flex-col gap-1 rounded-[10px] border border-[#3F3F3F] p-4 hover:border-[#777]"
              >
                <span className="text-sm text-[#A1A1A1]">← 上一件</span>
                <span className="text-[#F2F2F2]">{prev.title}</span>
              </Link>
            )}
            {next && (
              <Link
                href={`/projects/${next.slug}`}
                data-adjacent="next"
                className="flex flex-col gap-1 rounded-[10px] border border-[#3F3F3F] p-4 text-right hover:border-[#777] sm:col-start-2"
              >
                <span className="text-sm text-[#A1A1A1]">下一件 →</span>
                <span className="text-[#F2F2F2]">{next.title}</span>
              </Link>
            )}
          </nav>
        )}
      </article>
    </main>
  );
};

export default ProjectDetail;
