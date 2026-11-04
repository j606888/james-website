import Link from "next/link";
import StationName from "@/components/StationName";
import { CONTACT, EXTERNAL, NAV_LINKS } from "@/features/Navbar/links";

const ROWS = [
  { label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, external: false },
  { label: "Instagram", value: CONTACT.instagram.label, href: CONTACT.instagram.url, external: true },
  { label: "LINE", value: CONTACT.line.label, href: CONTACT.line.url, external: true },
];

const SiteFooter = () => {
  return (
    <footer className="bg-board text-on-board">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 md:grid-cols-[1fr_auto] md:px-5 md:py-16">
        <div className="flex flex-col gap-4">
          <StationName size="lg" />
          <p className="max-w-[28ch] text-on-board-muted">台南的接案工程師。有點子嗎？我幫你把它做出來。</p>
          <nav aria-label="頁尾" className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="font-bold text-on-board-muted hover:text-on-board">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <ul className="flex min-w-[min(100%,320px)] flex-col">
          {ROWS.map((row) => (
            <li key={row.label} className="border-b border-board-soft first:border-t">
              <a
                href={row.href}
                {...(row.external ? EXTERNAL : {})}
                className="flex items-baseline justify-between gap-6 py-4 hover:text-cta"
              >
                <span className="font-latin text-sm font-semibold uppercase tracking-[0.14em] text-on-board-muted">
                  {row.label}
                </span>
                <span className="font-bold">{row.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-board-soft">
        <p className="mx-auto max-w-[1280px] px-4 py-5 text-sm text-on-board-muted md:px-5">© 2026 李彥增（丁丁）</p>
      </div>
    </footer>
  );
};

export default SiteFooter;
