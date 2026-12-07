"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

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
  /** Click to view full screen, showing the uncropped <name>-full.webp that scripts/images.mjs makes. */
  zoomable?: boolean;
};

/** Grayscale, high-contrast photo frame from the design; colour returns on hover or when centred. */
export default function Photo({ src, alt, width, height, missing, className = "", litOnCentre = true, priority, zoomable }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!src || !litOnCentre || !ref.current) return;
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("lit", e.isIntersecting), { rootMargin: "-35% 0px -35% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [src, litOnCentre]);
  const canZoom = !!src && zoomable;
  return (
    <>
      <div className={`ph ${className}${canZoom ? " zoomable" : ""}`.trim()} ref={ref}>
        {src ? (
          // Already WebP at the display size (scripts/images.mjs), so no image optimiser in between.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} width={width} height={height} loading={priority ? "eager" : "lazy"} decoding="async" />
        ) : (
          <em>{missing}</em>
        )}
        {canZoom && <button type="button" className="zoom-hit" aria-label={`放大檢視：${alt}`} onClick={() => setOpen(true)} />}
      </div>
      {open && src && <Lightbox src={src.replace(/\.webp$/, "-full.webp")} alt={alt} onClose={() => setOpen(false)} />}
    </>
  );
}

/** Full-screen view of one photo, in colour. Esc, a click anywhere or the button closes it. */
function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    document.documentElement.classList.add("zoom-lock");
    close.current?.focus();
    // Capture on window so Esc closes only the photo, not the case page underneath.
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopPropagation(); onClose(); } };
    addEventListener("keydown", onKey, true);
    return () => {
      removeEventListener("keydown", onKey, true);
      document.documentElement.classList.remove("zoom-lock");
      back?.focus({ preventScroll: true });
    };
  }, [onClose]);
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
      <button ref={close} type="button" className="btn lb-close" onClick={onClose}>關閉</button>
    </div>,
    document.body,
  );
}
