import Link from "next/link";
import { HERO, PROCESS_STEPS } from "@/content/home";

const code = (i: number) => `D${String(i).padStart(2, "0")}`;
const LAST_LAUNCH = PROCESS_STEPS.findIndex((s) => s.title === "驗收上線");

/** 起站牌＝主按鈕：路線從這塊黃色站名牌出發。 */
const StartPlate = () => (
  <Link
    href={HERO.primary.href}
    className="relative z-10 flex h-14 shrink-0 items-center gap-3 whitespace-nowrap rounded-[4px] bg-cta px-5 text-board transition-[filter] hover:brightness-95"
  >
    <span className="font-latin text-sm font-extrabold">{code(0)}</span>
    <span className="text-lg font-black">{HERO.primary.label}</span>
  </Link>
);

const Mark = ({ terminal = false }: { terminal?: boolean }) => (
  <span
    aria-hidden
    className={`relative z-10 grid shrink-0 place-items-center rounded-full border-[5px] border-board bg-white ${terminal ? "size-8" : "size-6"}`}
  >
    {terminal && <span className="size-2.5 rounded-full bg-board" />}
  </span>
);

const Hero = () => {
  return (
    <section data-hero className="bg-ground text-ink">
      <div className="mx-auto max-w-[1280px] px-4 pb-14 pt-8 md:px-5 md:pb-20 md:pt-14">
        <div className="overflow-hidden rounded-[6px] border-2 border-board bg-white">
          {/* 站牌頂帶 */}
          <div className="flex items-center gap-3 bg-board px-5 py-3 text-on-board md:px-8">
            <span className="rounded-[3px] bg-cta px-2 py-0.5 font-latin text-sm font-extrabold text-board">{code(0)}</span>
            <span className="font-bold">台南</span>
            <span className="font-latin text-sm font-semibold uppercase tracking-[0.18em] text-on-board-muted">Tainan</span>
          </div>

          <div className="grid gap-10 px-5 pb-10 pt-10 md:grid-cols-[1fr_minmax(200px,260px)] md:items-end md:px-8 md:pt-14">
            <div className="flex flex-col gap-6">
              <h1 className="text-[40px] font-black leading-[1.08] tracking-[-0.01em] sm:text-[56px] md:text-[72px] lg:text-[84px]">
                {HERO.title.split("？").map((part, i, arr) => (
                  <span key={i} className="block text-balance">
                    {part}
                    {i < arr.length - 1 ? "？" : ""}
                  </span>
                ))}
              </h1>
              <p className="max-w-[34ch] text-lg leading-relaxed text-ink-muted md:text-xl">{HERO.sub}</p>
              <Link
                href={HERO.secondary.href}
                className="flex h-11 items-center self-start whitespace-nowrap rounded-[3px] border-2 border-board px-4 text-[15px] font-bold hover:bg-board hover:text-on-board"
              >
                {HERO.secondary.label}
              </Link>
            </div>
            <div
              data-photo-placeholder
              aria-hidden
              className="hidden aspect-[4/5] flex-col justify-between rounded-[4px] bg-board p-5 text-on-board md:flex"
            >
              <span className="font-latin text-xs font-semibold uppercase tracking-[0.18em] text-on-board-muted">
                Dingding
              </span>
              <span className="text-[112px] font-black leading-none">丁</span>
              <span className="text-sm font-bold text-on-board-muted">照片準備中</span>
            </div>
          </div>

          {/* 路線：桌機完整七站，手機三站 */}
          <div className="border-t-2 border-board/10 px-5 pb-8 pt-8 md:px-8 md:pb-10">
            <ol aria-label="合作流程" className="relative hidden items-start md:flex">
              {/* 實線：起站→驗收上線；虛線：上線後的保固 */}
              <span aria-hidden className="absolute left-0 top-[26px] h-1.5 w-[calc(700%/9+14px)] bg-board" />
              <span
                aria-hidden
                className="absolute left-[calc(700%/9+14px)] top-[26px] w-[calc(100%/9)] border-t-[6px] border-dashed border-board"
              />
              <li className="relative flex flex-[2] flex-col gap-2">
                <StartPlate />
                <span className="text-sm font-bold text-ink-muted">你的點子</span>
              </li>
              {PROCESS_STEPS.map((step, i) => (
                <li
                  key={step.title}
                  className={`relative flex flex-1 flex-col items-start gap-2 ${i === LAST_LAUNCH ? "pt-3" : "pt-4"}`}
                >
                  <Mark terminal={i === LAST_LAUNCH} />
                  <span className="text-base font-black leading-tight lg:text-lg">{step.title}</span>
                  <span className="font-latin text-xs font-semibold text-ink-muted">{code(i + 1)}</span>
                </li>
              ))}
            </ol>
            <div className="flex flex-col md:hidden">
              <span className="pb-2 text-sm font-bold text-ink-muted">你的點子</span>
              <StartPlate />
              {/* 路線從起站牌下緣開始，不壓到任何文字 */}
              <ol aria-label="合作流程" className="relative flex flex-col">
                <span aria-hidden className="absolute bottom-4 left-[9px] top-0 w-1.5 bg-board" />
                <li className="relative flex items-center gap-4 pt-7">
                  <Mark />
                  <a href="#process" className="text-lg font-black underline decoration-2 underline-offset-4">
                    合作流程 {PROCESS_STEPS.length} 站
                  </a>
                </li>
                <li className="relative flex items-center gap-4 pt-7">
                  <Mark terminal />
                  <span className="text-lg font-black">上線</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
