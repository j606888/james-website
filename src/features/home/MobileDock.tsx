"use client";
import { useEffect, useRef } from "react";
import { CONTACT } from "@/content/site";

/** Phone-only bar: appears after the hero, hides again at the contact section. */
export default function MobileDock() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const top = document.getElementById("top"), contact = document.getElementById("contact");
    if (!top || !contact) return;
    let pastHero = false, atContact = false;
    const upd = () => ref.current?.classList.toggle("on", pastHero && !atContact);
    const a = new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; upd(); }, { threshold: 0.25 });
    const b = new IntersectionObserver(([e]) => { atContact = e.isIntersecting; upd(); }, { threshold: 0.2 });
    a.observe(top);
    b.observe(contact);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);
  return (
    <div className="dock" id="dock" ref={ref}>
      <a className="btn solid" href={CONTACT.line.url} target="_blank" rel="noopener">LINE 詢問丁丁</a>
      <a className="btn" href="#work">作品</a>
    </div>
  );
}
