"use client";
import { useEffect, useRef, useState } from "react";
import { LINE_ID } from "@/content/site";

export default function CopyLineButton() {
  const [label, setLabel] = useState("複製 ID");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(LINE_ID);
      setLabel("已複製");
    } catch {
      setLabel(`ID：${LINE_ID}`);
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLabel("複製 ID"), 1800);
  };
  return (
    <button className="btn copy" id="copyLine" type="button" onClick={copy}>
      {label}
    </button>
  );
}
