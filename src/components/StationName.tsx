/** 站名牌：中文大字＋英文小字，像月台上的站名。 */
const StationName = ({ size = "md" }: { size?: "md" | "lg" }) => (
  <span className="flex flex-col leading-none">
    <span className={`font-black tracking-[0.04em] ${size === "lg" ? "text-4xl" : "text-[22px] md:text-2xl"}`}>丁丁</span>
    <span
      className={`font-latin font-semibold uppercase tracking-[0.18em] text-on-board-muted ${size === "lg" ? "mt-2 text-xs" : "mt-1 text-[10px]"}`}
    >
      Dingding
    </span>
  </span>
);

export default StationName;
