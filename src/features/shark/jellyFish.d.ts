export type JellySpeciesId = "dolphin" | "whale" | "puffer" | "manta";
export type FlavorId = "soda" | "melon" | "peach" | "grape" | "lemon" | "cola";
export type Flavor = { id: FlavorId; zh: string; c: string; bg: string };

export type JellyFishOptions = {
  species?: JellySpeciesId;
  flavor?: FlavorId | Omit<Flavor, "id" | "zh">;
  firmness?: number;
  interactive?: boolean;
  maxPixelRatio?: number;
};

export type JellyFish = {
  canvas: HTMLCanvasElement;
  readonly options: Required<JellyFishOptions>;
  set(p: JellyFishOptions): void;
  /** Throw it up in the air with a bit of spin. */
  toss(): void;
  /** Flick the tail (or flap the wings). */
  kick(): void;
  /** Drop a fresh one from above. */
  reset(): void;
  destroy(): void;
};

export const SPECIES: Record<JellySpeciesId, { zh: string; kick: "tail" | "wings" }>;
export const FLAVORS: Flavor[];
export function createJellyFish(container: HTMLElement, options?: JellyFishOptions): JellyFish;
