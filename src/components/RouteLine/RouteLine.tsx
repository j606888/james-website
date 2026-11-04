"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { stationState, type StationState } from "./stations";

export type Station = {
  id: string;
  label: string;
  sub?: string;
  href?: string;
  extra?: ReactNode;
  /** 橫向時佔較寬的位置（例如起站要放按鈕） */
  wide?: boolean;
  /** 站碼，例如 D01 */
  code?: string;
  /** 終點站記號（較大的雙圈） */
  terminal?: boolean;
};

type Props = {
  stations: Station[];
  orientation: "horizontal" | "vertical" | "responsive";
  progress: "static-complete" | "scroll";
  /** 路線顏色（CSS 顏色）；軌道色用 trackColor。 */
  color?: string;
  trackColor?: string;
  /** 站名與說明文字的顏色 class */
  tone?: "on-board" | "on-ground";
  size?: "md" | "lg";
  className?: string;
  /** 目前所在站改變時通知（-1＝還沒進站；stations.length＝全部完成） */
  onActiveChange?: (active: number) => void;
};

const LAYOUT = {
  horizontal: { list: "flex-row", item: "flex-1 flex-col pr-4", seg: "seg-h", body: "pt-4" },
  vertical: { list: "flex-col", item: "flex-row gap-4 pb-10 last:pb-0", seg: "seg-v", body: "" },
  responsive: {
    list: "flex-col md:flex-row",
    item: "flex-row gap-4 pb-10 last:pb-0 md:flex-1 md:flex-col md:gap-0 md:pb-0 md:pr-4",
    seg: "seg-v md:seg-h",
    body: "md:pt-4",
  },
} as const;

/** 站點記號：done 實心、current 轉乘環（雙圈）、upcoming 空心。狀態用形狀表達，不靠顏色。 */
const Marker = ({ state, terminal = false }: { state: StationState; terminal?: boolean }) => (
  <span
    aria-hidden
    data-marker={state}
    className={`relative z-10 grid shrink-0 place-items-center rounded-full border-[5px] border-[var(--route)] bg-[var(--marker-bg)] transition-colors duration-300 data-[marker=done]:bg-[var(--route)] ${
      terminal ? "-ml-1 size-8 ring-4 ring-[var(--route)] ring-offset-2 ring-offset-[var(--marker-bg)]" : "size-6"
    }`}
  >
    <span className="hidden size-2 rounded-full bg-[var(--route)] [[data-marker=current]>&]:block" />
  </span>
);

const RouteLine = ({
  stations,
  orientation,
  progress,
  color = "var(--color-board)",
  trackColor = "color-mix(in srgb, currentColor 22%, transparent)",
  tone = "on-ground",
  size = "md",
  className = "",
  onActiveChange,
}: Props) => {
  const n = stations.length;
  // 伺服器輸出＝完成狀態（沒有 JS、或 reduced motion 時也維持這樣）
  const [active, setActive] = useState(n);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    onActiveChange?.(active);
  }, [active, onActiveChange]);

  useEffect(() => {
    if (progress !== "scroll") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(listRef.current?.querySelectorAll<HTMLElement>("[data-station]") ?? []);
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight * 0.55;
      let idx = -1;
      items.forEach((el, i) => {
        if (el.getBoundingClientRect().top < mid) idx = i;
      });
      setActive(idx);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [progress]);

  const layout = LAYOUT[orientation];
  const labelTone = tone === "on-board" ? "text-on-board" : "text-ink";
  const subTone = tone === "on-board" ? "text-on-board-muted" : "text-ink-muted";

  return (
    <ol
      ref={listRef}
      data-route
      className={`flex ${layout.list} ${className}`}
      style={
        {
          "--route": color,
          "--track": trackColor,
          "--marker-bg": tone === "on-board" ? "var(--color-board)" : "var(--color-ground)",
        } as React.CSSProperties
      }
    >
      {stations.map((s, i) => {
        const state = stationState(i, active, n + 1);
        const filled = i < Math.min(active, n);
        const label = s.href ? (
          <Link href={s.href} className="underline decoration-2 underline-offset-4 hover:decoration-[var(--route)]">
            {s.label}
          </Link>
        ) : (
          s.label
        );
        return (
          <li
            key={s.id}
            data-station
            data-state={state}
            className={`relative flex ${layout.item} ${s.wide ? "md:flex-[2.2]" : ""}`}
          >
            {i < n - 1 && (
              <span aria-hidden className={`route-seg ${layout.seg}`} data-filled={filled ? "true" : "false"} />
            )}
            <Marker state={state} terminal={s.terminal} />
            <div className={`flex min-w-0 flex-col gap-1 ${layout.body}`}>
              <span className={`flex items-baseline gap-3 font-black leading-snug ${labelTone} ${size === "lg" ? "text-2xl md:text-[28px]" : "text-lg"}`}>
                {label}
                {s.code && <span className="font-latin text-sm font-semibold text-[var(--route)] opacity-70">{s.code}</span>}
              </span>
              {s.sub && <span className={`leading-relaxed ${subTone} ${size === "lg" ? "text-lg" : "text-[15px]"}`}>{s.sub}</span>}
              {s.extra}
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default RouteLine;
