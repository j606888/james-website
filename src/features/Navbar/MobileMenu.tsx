"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { NAV_LINKS } from "./links";

const MobileMenu = () => {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // 換頁（包括點 logo 或 CTA）時收起選單
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="shrink-0 md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 items-center gap-2 whitespace-nowrap rounded-[3px] border border-board-soft px-2.5 text-sm font-bold"
      >
        <svg aria-hidden width="16" height="12" viewBox="0 0 16 12" className="shrink-0">
          {open ? (
            <path d="M2 1l12 10M14 1L2 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          ) : (
            <path d="M1 1h14M1 6h14M1 11h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          )}
        </svg>
        <span>{open ? "關閉" : "選單"}</span>
      </button>
      <nav
        id={panelId}
        aria-label="主要"
        hidden={!open}
        className="absolute inset-x-0 top-16 border-t border-board-soft bg-board px-4 pb-6 pt-2"
      >
        <ul className="flex flex-col">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="border-b border-board-soft">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex h-14 items-center text-2xl font-black text-on-board"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default MobileMenu;
