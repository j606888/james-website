import { CONTACT, EXTERNAL } from "@/features/Navbar/links";
import InquiryForm from "./InquiryForm";

const DIRECT = [
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, external: false },
  { label: "Instagram", value: CONTACT.instagram.label, href: CONTACT.instagram.url, external: true },
  { label: "LINE", value: CONTACT.line.label, href: CONTACT.line.url, external: true },
];

/** 終點站：需求表單＋直接聯絡。 */
const Contact = () => {
  return (
    <section id="contact" className="relative scroll-mt-20 border-t-8 border-cta bg-ground text-ink">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-4 py-20 md:px-5 md:py-28 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="text-4xl font-black md:text-6xl">免費聊聊你的需求</h2>
            <p className="max-w-[36em] text-lg leading-relaxed text-ink-muted">
              還沒想清楚也沒關係，先聊聊你想做什麼。報價和諮詢都免費。
            </p>
          </div>
          <InquiryForm />
        </div>
        <aside className="flex flex-col gap-4 lg:pt-28">
          <h3 className="text-xl font-black">也可以直接找我</h3>
          <ul className="border-t-4 border-board">
            {DIRECT.map((row) => (
              <li key={row.label} className="border-b border-ink/15">
                <a
                  href={row.href}
                  {...(row.external ? EXTERNAL : {})}
                  className="flex items-baseline justify-between gap-4 py-4 font-bold hover:text-line-website"
                >
                  <span className="font-latin text-sm font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    {row.label}
                  </span>
                  <span>{row.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
};

export default Contact;
