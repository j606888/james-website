import Link from "next/link";
import StationName from "@/components/StationName";
import { NAV_LINKS } from "./links";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-board text-on-board">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center gap-3 px-4 md:h-[72px] md:gap-6 md:px-5">
        <Link href="/" aria-label="丁丁 首頁" className="shrink-0">
          <StationName />
        </Link>
        <nav aria-label="主要" className="ml-auto hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[17px] font-bold text-on-board-muted transition-colors hover:text-on-board"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#contact"
          className="ml-auto flex h-10 shrink-0 items-center whitespace-nowrap rounded-[3px] bg-cta px-3 text-sm font-bold text-board transition-[filter] hover:brightness-95 md:ml-0 md:px-4 md:text-base"
        >
          免費聊聊你的需求
        </Link>
        <MobileMenu />
      </div>
    </header>
  );
};

export default Navbar;
