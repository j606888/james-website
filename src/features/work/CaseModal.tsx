"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Work } from "@/content/works";
import CaseView from "./CaseView";

/**
 * Case page as a sheet over the dimmed home page (the design's #case overlay, made to read as a layer).
 * While open, html.lock stops page scrolling and pauses the hero animation.
 */
export default function CaseModal({ work }: { work: Work }) {
  const router = useRouter();
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const html = document.documentElement, lastFocus = document.activeElement as HTMLElement | null;
    html.classList.add("lock");
    const raf = requestAnimationFrame(() => setOn(true));
    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("lock");
      lastFocus?.focus({ preventScroll: true });
    };
  }, []);

  // A new work inside the overlay: back to the top and focus the dialog.
  useEffect(() => {
    if (!ref.current) return;
    ref.current.scrollTop = 0;
    ref.current.focus({ preventScroll: true });
  }, [work.slug]);

  const close = () => router.push("/#work", { scroll: false });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  return (
    // Clicking the dimmed home page around the sheet closes it, like any modal.
    <section
      ref={ref}
      className={`case case-overlay${on ? " on" : ""}`}
      id="case"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
      tabIndex={-1}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="case-sheet">
        <CaseView work={work} onClose={close} />
      </div>
    </section>
  );
}
