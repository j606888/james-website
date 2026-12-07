"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import JellyCard from "./JellyCard";
import PlushCard from "./PlushCard";

const CARDS = [
  { id: "plush", name: "毛絨鯊魚", Card: PlushCard },
  { id: "jelly", name: "果凍海豚", Card: JellyCard },
] as const;

/** Full-screen toy page. Each card is its own little 3D toy; the buttons on either side (or ← →) flip between them. */
export default function SharkPlayground() {
  const [at, setAt] = useState(0);
  const n = CARDS.length;

  // /shark#jelly opens straight on that card
  useEffect(() => {
    const i = CARDS.findIndex((c) => c.id === location.hash.slice(1));
    if (i > 0) setAt(i);
  }, []);

  const go = useCallback((step: number) => {
    setAt((cur) => {
      const next = (cur + step + n) % n;
      // after this render, so the router isn't updated while React is rendering
      queueMicrotask(() => history.replaceState(null, "", next ? `#${CARDS[next].id}` : location.pathname));
      return next;
    });
  }, [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return; // arrows move the sliders
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const { id, Card } = CARDS[at];
  const prev = CARDS[(at - 1 + n) % n], next = CARDS[(at + 1) % n];

  return (
    <main className="shark-page" data-card={id}>
      <div key={id} className="shark-card">
        <Card />
      </div>
      <Link className="shark-back" href="/">← 回首頁</Link>
      <button type="button" className="shark-side shark-prev" onClick={() => go(-1)} aria-label={`上一張：${prev.name}`}>
        <i aria-hidden>←</i><span>{prev.name}</span>
      </button>
      <button type="button" className="shark-side shark-next" onClick={() => go(1)} aria-label={`下一張：${next.name}`}>
        <i aria-hidden>→</i><span>{next.name}</span>
      </button>
    </main>
  );
}
