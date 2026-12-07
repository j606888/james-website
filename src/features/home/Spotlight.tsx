"use client";
import type { PointerEvent, ReactNode } from "react";

/** Service grid: a soft light follows the pointer inside each card. */
export default function Spotlight({ children, ...rest }: { children: ReactNode; className: string; id: string }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const c = (e.target as Element).closest<HTMLElement>(".sv");
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--x", `${e.clientX - r.left}px`);
    c.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div {...rest} onPointerMove={move}>
      {children}
    </div>
  );
}
