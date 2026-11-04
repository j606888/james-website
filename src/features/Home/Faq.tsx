import { FAQS } from "@/content/home";

const Faq = () => {
  return (
    <section id="faq" className="scroll-mt-20 bg-ground text-ink">
      <div className="mx-auto max-w-[1280px] px-4 pb-20 md:px-5 md:pb-28">
        <h2 className="text-4xl font-black md:text-6xl">常見問題</h2>
        <div className="mt-10 border-t-4 border-board md:mt-14">
          {FAQS.map((faq) => (
            <details key={faq.q} className="group border-b border-ink/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-black md:text-2xl [&::-webkit-details-marker]:hidden">
                {faq.q}
                <svg
                  aria-hidden
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  className="shrink-0 transition-transform duration-200 group-open:rotate-45"
                >
                  <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="3" />
                </svg>
              </summary>
              <p className="max-w-[40em] pb-7 text-lg leading-relaxed text-ink-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
