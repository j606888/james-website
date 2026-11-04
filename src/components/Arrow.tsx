/** 導視方向箭頭：統一筆畫的 SVG，取代文字字元。 */
const PATHS = {
  right: "M2 10h15M11 4l6 6-6 6",
  left: "M18 10H3M9 4l-6 6 6 6",
  out: "M5 15L15 5M7 5h8v8",
} as const;

const Arrow = ({ dir, className = "" }: { dir: keyof typeof PATHS; className?: string }) => (
  <svg aria-hidden width="1em" height="1em" viewBox="0 0 20 20" className={`inline-block shrink-0 ${className}`}>
    <path d={PATHS[dir]} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
  </svg>
);

export default Arrow;
