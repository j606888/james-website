export const BLOB_VARIANTS = {
  a1: { amp: 0.22, freq: 0.85, detail: 0.06, speed: 1, breath: 0.03, dot: 26, shell: 0 },
  a4: { amp: 0.2, freq: 0.85, detail: 0.06, speed: 1, breath: 0.03, dot: 22, shell: 1 },
} as const;

export type BlobKey = keyof typeof BLOB_VARIANTS;

/** `?blob=a1` / `?blob=a4` forces a variant; anything else picks one at random. */
export function pickBlob(search: string, random: () => number = Math.random): BlobKey {
  const forced = new URLSearchParams(search).get("blob");
  if (forced === "a1" || forced === "a4") return forced;
  return random() < 0.5 ? "a1" : "a4";
}
