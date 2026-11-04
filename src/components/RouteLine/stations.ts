export type StationState = "done" | "current" | "upcoming";

/** 某站相對於目前所在站的狀態。count 有給時，activeIndex 會被夾在 [-1, count-1]。 */
export function stationState(index: number, activeIndex: number, count?: number): StationState {
  const active = count === undefined ? activeIndex : Math.max(-1, Math.min(activeIndex, count - 1));
  if (index < active) return "done";
  if (index === active) return "current";
  return "upcoming";
}
