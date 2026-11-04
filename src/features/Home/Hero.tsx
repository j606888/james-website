import Link from "next/link";
import RouteLine, { type Station } from "@/components/RouteLine/RouteLine";
import { HERO, PROCESS_STEPS } from "@/content/home";

const Buttons = () => (
  <div className="mt-3 flex flex-col items-start gap-2">
    <Link
      href={HERO.primary.href}
      className="flex h-12 items-center whitespace-nowrap rounded-[3px] bg-cta px-5 text-base font-black text-board transition-[filter] hover:brightness-95"
    >
      {HERO.primary.label}
    </Link>
    <Link
      href={HERO.secondary.href}
      className="flex h-11 items-center whitespace-nowrap rounded-[3px] border-2 border-board px-4 text-[15px] font-bold text-ink hover:bg-board hover:text-on-board"
    >
      {HERO.secondary.label}
    </Link>
  </div>
);

// 桌機：起站＋合作流程前六站（「保固」留給合作流程區），終點「上線」
const desktopStations: Station[] = [
  { id: "idea", label: "你的點子", wide: true, extra: <Buttons /> },
  ...PROCESS_STEPS.slice(0, 5).map((s) => ({ id: s.title, label: s.title })),
  { id: "launch", label: "上線" },
];

const mobileStations: Station[] = [
  { id: "idea", label: "你的點子", extra: <Buttons /> },
  { id: "process", label: `合作流程 ${PROCESS_STEPS.length} 站`, href: "#process" },
  { id: "launch", label: "上線" },
];

const Hero = () => {
  return (
    <section data-hero className="bg-ground text-ink">
      <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-12 md:px-5 md:pb-20 md:pt-20">
        <div className="grid gap-10 md:grid-cols-[1fr_minmax(220px,300px)] md:items-end">
          <div className="flex flex-col gap-6">
            <h1 className="text-[40px] font-black leading-[1.08] tracking-[-0.01em] sm:text-[56px] md:text-[72px] lg:text-[84px]">
              {HERO.title.split("？").map((part, i, arr) =>
                i < arr.length - 1 ? (
                  <span key={i} className="block">
                    {part}？
                  </span>
                ) : (
                  <span key={i} className="block">
                    {part}
                  </span>
                ),
              )}
            </h1>
            <p className="max-w-[34ch] text-lg leading-relaxed text-ink-muted md:text-xl">{HERO.sub}</p>
          </div>
          <div
            data-photo-placeholder
            aria-hidden
            className="hidden aspect-[4/5] flex-col justify-between rounded-[4px] bg-board p-5 text-on-board md:flex"
          >
            <span className="font-latin text-xs font-semibold uppercase tracking-[0.18em] text-on-board-muted">
              Tainan
            </span>
            <span className="text-[120px] font-black leading-none">丁</span>
            <span className="font-latin text-sm font-semibold uppercase tracking-[0.18em]">Dingding</span>
          </div>
        </div>
        <div className="mt-12 md:mt-16">
          <div className="hidden md:block">
            <RouteLine stations={desktopStations} orientation="horizontal" progress="static-complete" />
          </div>
          <div className="md:hidden">
            <RouteLine stations={mobileStations} orientation="vertical" progress="static-complete" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
