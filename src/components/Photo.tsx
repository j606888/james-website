"use client";
import { useEffect, useRef } from "react";

type Props = {
  src?: string | null;
  alt: string;
  width: number;
  height: number;
  /** Shown in the dashed pill while the photo is missing. */
  missing: string;
  className?: string;
  /** Turn colour back on when the photo reaches the middle of the screen (cards in the work strip handle this themselves). */
  litOnCentre?: boolean;
  priority?: boolean;
};

/** Grayscale, high-contrast photo frame from the design; colour returns on hover or when centred. */
export default function Photo({ src, alt, width, height, missing, className = "", litOnCentre = true, priority }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!src || !litOnCentre || !ref.current) return;
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("lit", e.isIntersecting), { rootMargin: "-35% 0px -35% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [src, litOnCentre]);
  return (
    <div className={`ph ${className}`.trim()} ref={ref}>
      {src ? (
        // Already WebP at the display size (scripts/images.mjs), so no image optimiser in between.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} width={width} height={height} loading={priority ? "eager" : "lazy"} decoding="async" />
      ) : (
        <em>{missing}</em>
      )}
    </div>
  );
}
