import { SERVICES } from "@/content/home";

/** 三個出口：黃底出口牌＋服務內容，印在同一塊板面上，不切卡片。 */
const Services = () => {
  return (
    <section id="services" className="scroll-mt-20 bg-ground text-ink">
      <div className="mx-auto max-w-[1280px] px-4 py-20 md:px-5 md:py-28">
        <h2 className="text-4xl font-black md:text-6xl">服務</h2>
        <ul className="mt-10 border-t-4 border-board md:mt-14">
          {SERVICES.map((service, i) => (
            <li
              key={service.id}
              className="grid gap-4 border-b border-ink/15 py-8 md:grid-cols-[120px_minmax(0,1fr)_minmax(0,1.3fr)] md:gap-10 md:py-10"
            >
              <span className="flex h-11 w-fit items-center gap-2 self-start rounded-[3px] bg-cta px-3 text-board md:h-12">
                <span className="text-sm font-bold md:text-base">出口</span>
                <span className="font-latin text-2xl font-extrabold leading-none md:text-[28px]">{i + 1}</span>
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-black md:text-[32px]">{service.title}</h3>
                {service.price && (
                  <p className="font-latin text-lg font-semibold text-ink-muted md:text-xl">{service.price}</p>
                )}
              </div>
              <p className="max-w-[40ch] text-lg leading-relaxed text-ink-muted">{service.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
