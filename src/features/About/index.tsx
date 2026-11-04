import Link from "next/link";
import { ABOUT_PARAGRAPHS } from "@/content/home";

const About = () => {
  return (
    <main className="bg-ground text-ink">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-4 py-16 md:grid-cols-[minmax(240px,360px)_minmax(0,1fr)] md:gap-20 md:px-5 md:py-28">
        <div
          data-photo-placeholder
          aria-hidden
          className="flex aspect-[4/5] max-w-[360px] flex-col justify-between rounded-[4px] bg-board p-6 text-on-board"
        >
          <span className="font-latin text-xs font-semibold uppercase tracking-[0.18em] text-on-board-muted">Tainan</span>
          <span className="text-[140px] font-black leading-none">丁</span>
          <span className="font-latin text-sm font-semibold uppercase tracking-[0.18em]">Dingding</span>
        </div>
        <div className="flex flex-col gap-8">
          <h1 className="text-5xl font-black md:text-7xl">關於我</h1>
          <div className="flex max-w-[36em] flex-col gap-6 text-lg leading-[1.9] md:text-xl">
            {ABOUT_PARAGRAPHS.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-4">
            <Link
              href="/#contact"
              className="flex h-12 items-center whitespace-nowrap rounded-[3px] bg-cta px-5 font-black text-board hover:brightness-95"
            >
              免費聊聊你的需求
            </Link>
            <Link
              href="/projects"
              className="flex h-12 items-center whitespace-nowrap rounded-[3px] border-2 border-board px-5 font-bold hover:bg-board hover:text-on-board"
            >
              看看我做過什麼
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default About;
