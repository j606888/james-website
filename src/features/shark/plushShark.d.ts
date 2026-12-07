export type SpeciesId = "hammer" | "white" | "whale" | "thresher" | "chubby";
export type SkinId = "taupe" | "ocean" | "strawberry" | "mint" | "spots" | "tiger" | "cow" | "rainbow" | "starry";
export type Skin = { id: SkinId; zh: string; c: string; c2: string; b: string; p: number };

export type PlushSharkOptions = {
  species?: SpeciesId;
  skin?: SkinId | Omit<Skin, "id" | "zh">;
  furLength?: number;
  stuffing?: number;
  tailBeat?: number;
  background?: string | null;
  shadow?: boolean;
  interactive?: boolean;
  shells?: number;
  maxPixelRatio?: number;
};

export type PlushShark = {
  canvas: HTMLCanvasElement;
  readonly options: Required<PlushSharkOptions>;
  set(p: PlushSharkOptions): void;
  destroy(): void;
};

export const SPECIES: Record<SpeciesId, { en: [string, string]; zh: string }>;
export const SKINS: Skin[];
export function createPlushShark(container: HTMLElement, options?: PlushSharkOptions): PlushShark;
