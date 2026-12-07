import { MARQUEE_WORDS } from "@/content/site";

export default function Marquee() {
  const words = [...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div className="marq" aria-hidden="true">
      <div id="mq">
        {words.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  );
}
