export function cn(...inputs: Array<string | undefined | null | false>): string {
  return inputs.filter(Boolean).join(" ");
}

export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Deterministic pseudo-random helper so SSR/client renders and 3D particles
 * never suffer hydration mismatches or per-render jitter.
 */
export function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export type PhotoAspect = "portrait" | "landscape" | "square" | "tall";

export function getAspectRatioClass(aspect: PhotoAspect): string {
  switch (aspect) {
    case "landscape":
      return "aspect-[4/3]";
    case "square":
      return "aspect-square";
    case "tall":
      return "aspect-[9/16]";
    case "portrait":
    default:
      return "aspect-[3/4]";
  }
}

export function getAspectDimensions(aspect: PhotoAspect): [number, number] {
  switch (aspect) {
    case "landscape":
      return [2.15, 1.55];
    case "square":
      return [1.75, 1.75];
    case "tall":
      return [1.32, 2.34];
    case "portrait":
    default:
      return [1.5, 2.15];
  }
}
