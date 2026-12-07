"use client";
import { useEffect, useRef } from "react";
import { NUMBERS } from "@/content/site";

/** Experience numbers that count up once they scroll into view. */
export default function Numbers() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          const b = e.target as HTMLElement, n = Number(b.dataset.n), s = b.dataset.s ?? "", t0 = performance.now();
          const step = (now: number) => {
            const k = Math.min((now - t0) / 1200, 1);
            b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + s;
            if (k < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }),
      { threshold: 0.6 },
    );
    ref.current?.querySelectorAll(".nm b").forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);
  return (
    <div className="nums" id="nums" ref={ref}>
      {NUMBERS.map((x) => (
        <div className="nm" key={x.label}>
          <b data-n={x.n} data-s={x.suffix}>0{x.suffix}</b>
          <span>{x.label}</span>
        </div>
      ))}
    </div>
  );
}
