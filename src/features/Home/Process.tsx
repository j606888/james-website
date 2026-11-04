import RouteLine from "@/components/RouteLine/RouteLine";
import { PROCESS_STEPS } from "@/content/home";

/** 合作流程：捲動時路線一路畫到目前這一站（合約的 Memorable moment）。 */
const Process = () => {
  return (
    <section id="process" className="scroll-mt-20 bg-ground text-ink">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-4 py-20 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-16 md:px-5 md:py-28">
        <div className="md:sticky md:top-28 md:self-start">
          <h2 className="text-4xl font-black md:text-6xl">合作流程</h2>
        </div>
        <RouteLine
          orientation="vertical"
          progress="scroll"
          stations={PROCESS_STEPS.map((step) => ({ id: step.title, label: step.title, sub: step.body }))}
        />
      </div>
    </section>
  );
};

export default Process;
