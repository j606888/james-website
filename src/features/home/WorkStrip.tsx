"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Photo from "@/components/Photo";
import { WORKS } from "@/content/works";

/** Swipeable work cards: prev/next buttons, arrow keys, and the centred card gets its colour back. */
export default function WorkStrip() {
  const strip = useRef<HTMLDivElement>(null);
  const go = (d: number) => {
    const s = strip.current, first = s?.firstElementChild;
    if (!s || !first) return;
    s.scrollBy({ left: d * (first.getBoundingClientRect().width + 14), behavior: "smooth" });
  };
  useEffect(() => {
    const s = strip.current;
    if (!s) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("lit", e.intersectionRatio > 0.85)), {
      root: s,
      threshold: [0, 0.85, 1],
    });
    [...s.children].forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);
  return (
    <section className="band" id="work">
      <div className="wk-head">
        <div>
          <h2 className="reveal">做過的東西</h2>
          <p className="lead reveal" style={{ marginBottom: 0 }}>左右滑動看看，從 App、系統到網站。</p>
        </div>
        <div className="wk-nav">
          <button className="btn" type="button" aria-label="上一個作品" onClick={() => go(-1)}>上一個</button>
          <button className="btn" type="button" aria-label="下一個作品" onClick={() => go(1)}>下一個</button>
        </div>
      </div>
      <div style={{ height: 26 }} />
      <div
        className="strip"
        id="strip"
        ref={strip}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { go(1); e.preventDefault(); }
          if (e.key === "ArrowLeft") { go(-1); e.preventDefault(); }
        }}
      >
        {WORKS.map((w) => (
          <Link className="wk" href={`/work/${w.slug}`} scroll={false} key={w.slug}>
            <Photo src={w.images.card} alt={w.images.alt} width={800} height={600} missing="圖片待補" litOnCentre={false} />
            <div className="tx">
              <span className="tag">{w.tag}</span>
              <h3>{w.title}</h3>
              <p>{w.one}</p>
              <span className="more">看細節</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
