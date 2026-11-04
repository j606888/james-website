import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Arrow from "@/components/Arrow";
import { LineBadges, StationCode } from "@/components/LineBars";
import ProjectCover from "@/components/ProjectCover";
import type { Project } from "@/data/projects";
import { EXTERNAL } from "@/features/Navbar/links";
import { visibleClient } from "./visibleClient";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid gap-4 border-t border-ink/15 pt-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
    <h2 className="text-xl font-black md:text-2xl">{title}</h2>
    <div>{children}</div>
  </section>
);

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="flex flex-col gap-3 text-lg leading-relaxed">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <span aria-hidden className="mt-[0.55em] size-2.5 shrink-0 rounded-full border-[3px] border-board" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Meta = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex flex-col gap-1">
    <dt className="text-sm font-bold text-ink-muted">{label}</dt>
    <dd className="text-lg font-bold">{children}</dd>
  </div>
);

type Props = { project: Project; prev: Project | null; next: Project | null };

const ProjectDetail = ({ project, prev, next }: Props) => {
  const { year, duration, testimonials, links, notice } = project;
  const client = visibleClient(project);
  return (
    <main className="bg-ground text-ink">
      <article className="mx-auto flex max-w-[1080px] flex-col gap-12 px-4 pb-24 pt-10 md:px-5 md:pt-16">
        <header className="flex flex-col gap-6">
          <Link href="/projects" className="inline-flex items-center gap-2 self-start font-bold text-ink-muted hover:text-ink">
            <Arrow dir="left" />
            所有作品
          </Link>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <StationCode project={project} size="lg" />
              <h1 className="text-[40px] font-black leading-[1.1] md:text-[64px]">{project.title}</h1>
            </div>
            <p className="text-xl font-bold md:text-2xl">{project.subtitle}</p>
            <LineBadges types={project.types} />
          </div>
          {notice && (
            <p data-notice className="flex items-start gap-3 rounded-[3px] border-2 border-board px-4 py-3 font-bold text-ink">
              <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" className="mt-0.5 shrink-0">
                <path d="M10 1.5 19 18H1z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M10 7.5v5M10 14.5v1.5" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span>{notice}</span>
            </p>
          )}
          {(client || year || duration) && (
            <dl className="grid gap-6 border-t-4 border-board pt-5 sm:grid-cols-3">
              {client && (
                <Meta label="客戶">
                  {client.url ? (
                    <a href={client.url} {...EXTERNAL} className="underline decoration-2 underline-offset-4 hover:text-line-website">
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
        </header>

        <div className="flex flex-col gap-4">
          <ProjectCover project={project} sizes="(min-width: 1120px) 1040px, 100vw" priority />
          {project.images.slice(1).map((img) => (
            <div key={img.src} className="relative aspect-[909/600] w-full overflow-hidden rounded-[4px]">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1120px) 1040px, 100vw" className="object-cover" />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-10">
          <Section title="我負責什麼">
            <p className="max-w-[40em] text-lg leading-relaxed">{project.role}</p>
          </Section>
          <Section title="遇到的問題">
            <p className="max-w-[40em] text-lg leading-relaxed">{project.problem}</p>
          </Section>
          <Section title="怎麼解決">
            <BulletList items={project.solution} />
          </Section>
          <Section title="使用技術">
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="rounded-[3px] bg-board px-3 py-1.5 text-sm font-bold text-on-board">
                  {t}
                </li>
              ))}
            </ul>
          </Section>
          <Section title="成果">
            <BulletList items={project.results} />
          </Section>
          {testimonials && testimonials.length > 0 && (
            <Section title="使用者怎麼說">
              <div className="flex flex-col gap-8">
                {testimonials.map((t) => (
                  <figure key={t.quote} className="flex flex-col gap-3">
                    <blockquote className="text-2xl font-black leading-snug md:text-[28px]">「{t.quote}」</blockquote>
                    <figcaption className="font-bold text-ink-muted">— {t.author}</figcaption>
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
                    className="flex h-11 items-center gap-2 whitespace-nowrap rounded-[3px] border-2 border-board px-4 font-bold hover:bg-board hover:text-on-board"
                  >
                    {link.label}
                    <Arrow dir="out" />
                  </a>
                ))}
              </div>
            </Section>
          )}
        </div>

        <div data-cta className="flex flex-col items-start gap-5 rounded-[4px] bg-board px-6 py-8 text-on-board md:flex-row md:items-center md:justify-between md:px-10">
          <p className="text-2xl font-black">有類似的想法嗎？</p>
          <Link
            href="/#contact"
            className="flex h-12 items-center whitespace-nowrap rounded-[3px] bg-cta px-5 font-black text-board hover:brightness-95"
          >
            免費聊聊你的需求
          </Link>
        </div>

        {(prev || next) && (
          <nav aria-label="其他作品" className="grid gap-4 border-t-4 border-board pt-6 sm:grid-cols-2">
            {prev && (
              <Link href={`/projects/${prev.slug}`} data-adjacent="prev" className="group flex flex-col gap-1">
                <span className="inline-flex items-center gap-2 font-bold text-ink-muted"><Arrow dir="left" />上一件</span>
                <span className="text-xl font-black group-hover:underline group-hover:underline-offset-4">{prev.title}</span>
              </Link>
            )}
            {next && (
              <Link
                href={`/projects/${next.slug}`}
                data-adjacent="next"
                className="group flex flex-col gap-1 sm:col-start-2 sm:items-end sm:text-right"
              >
                <span className="inline-flex items-center gap-2 font-bold text-ink-muted">下一件<Arrow dir="right" /></span>
                <span className="text-xl font-black group-hover:underline group-hover:underline-offset-4">{next.title}</span>
              </Link>
            )}
          </nav>
        )}
      </article>
    </main>
  );
};

export default ProjectDetail;
