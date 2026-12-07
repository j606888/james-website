"use client";
import { useEffect } from "react";

/** Buttons lean towards the mouse (fine pointers only, never with reduced motion). */
export default function Magnetic() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const b = (e.target as Element | null)?.closest?.<HTMLElement>(".btn") ?? null;
      document.querySelectorAll<HTMLElement>(".mag.pulled").forEach((x) => {
        if (x !== b) { x.style.transform = ""; x.classList.remove("pulled"); }
      });
      if (!b) return;
      b.classList.add("mag", "pulled");
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    };
    document.addEventListener("pointermove", move);
    return () => document.removeEventListener("pointermove", move);
  }, []);
  return null;
}
