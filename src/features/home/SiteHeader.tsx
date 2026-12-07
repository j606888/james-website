"use client";
import { useEffect, useRef } from "react";

/** Fixed header; gets a backdrop once the hero is mostly scrolled away. */
export default function SiteHeader() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const top = document.getElementById("top");
    if (!top) return;
    const io = new IntersectionObserver(([e]) => ref.current?.classList.toggle("scrolled", !e.isIntersecting), { threshold: 0.25 });
    io.observe(top);
    return () => io.disconnect();
  }, []);
  return (
    <header id="hdr" ref={ref}>
      <a className="logo" href="#top">丁丁<span className="logo-sub">接案工程師</span></a>
      <nav>
        <a className="nl" href="#services">服務</a>
        <a className="nl" href="#work">作品</a>
        <a className="nl" href="#about">經歷</a>
        <a className="nl" href="#plans">合作方式</a>
        <a className="btn" href="#contact">聯絡我</a>
      </nav>
    </header>
  );
}
