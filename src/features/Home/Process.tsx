"use client";

import { useState } from "react";
import RouteLine from "@/components/RouteLine/RouteLine";
import { PROCESS_STEPS } from "@/content/home";

const code = (i: number) => `D${String(i + 1).padStart(2, "0")}`;
const LAUNCH = PROCESS_STEPS.findIndex((s) => s.title === "驗收上線");

const stations = PROCESS_STEPS.map((step, i) => ({
  id: step.title,
  label: step.title,
  sub: step.body,
  code: code(i),
  terminal: i === LAUNCH,
}));

/** 合作流程：捲動時路線一路畫到目前這一站；左邊的「本站」牌跟著換。 */
const Process = () => {
  const [active, setActive] = useState(PROCESS_STEPS.length);
  const n = PROCESS_STEPS.length;
  const shown = Math.max(0, Math.min(active, n - 1));
  const label = active < 0 ? "下一站" : "本站";

  return (
    <section id="process" className="scroll-mt-20 bg-ground text-ink">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-4 py-20 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-16 md:px-5 md:py-28">
        <div className="flex flex-col gap-10 md:sticky md:top-28 md:self-start">
          <h2 className="text-4xl font-black md:text-6xl">合作流程</h2>
          <div aria-hidden className="hidden overflow-hidden rounded-[6px] border-2 border-board bg-white md:block">
            <div className="flex items-center justify-between bg-board px-5 py-2.5 text-on-board">
              <span className="font-bold">{label}</span>
              <span className="font-latin text-sm font-extrabold text-cta">{code(shown)}</span>
            </div>
            <div className="flex flex-col gap-2 px-5 py-6">
              <span className="text-5xl font-black">{PROCESS_STEPS[shown].title}</span>
              <span className="text-ink-muted">{PROCESS_STEPS[shown].body}</span>
            </div>
          </div>
        </div>
        <RouteLine orientation="vertical" progress="scroll" size="lg" stations={stations} onActiveChange={setActive} />
      </div>
    </section>
  );
};

export default Process;
