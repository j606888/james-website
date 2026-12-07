"use client";
import { useEffect, useRef } from "react";

/**
 * three.js starts downloading as soon as the page hydrates, but the scene is only built once the
 * headline has begun its fade-in (~0.7 s), so the text still paints first; the canvas then fades
 * in (.ready) on its first frame. Fully shown around 2.5–3 s.
 */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let dispose: (() => void) | undefined, cancelled = false, raf = 0;
    const scene = import("./scene");
    const mount = () =>
      scene.then(({ mountHero }) => {
        const canvas = ref.current, hero = canvas?.closest<HTMLElement>(".hero");
        if (cancelled || !canvas || !hero) return;
        dispose = mountHero(canvas, hero);
      });
    const h1 = ref.current?.closest(".hero")?.querySelector("h1");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Two frames after the headline's animation starts, so its first visible frame is already on screen.
    const afterPaint = () => { raf = requestAnimationFrame(() => { raf = requestAnimationFrame(mount); }); };
    const fallback = window.setTimeout(afterPaint, reduce ? 0 : 1000);
    const onStart = (e: Event) => { if (e.target === h1) { window.clearTimeout(fallback); afterPaint(); } };
    h1?.addEventListener("animationstart", onStart);
    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
      cancelAnimationFrame(raf);
      h1?.removeEventListener("animationstart", onStart);
      dispose?.();
    };
  }, []);
  return <canvas id="gl" ref={ref} aria-hidden="true" />;
}
