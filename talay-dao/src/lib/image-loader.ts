import widths from "../content/image-widths.json";

/* Maps each srcset width next/image asks for to the nearest pre-sized copy
   at or above it (scripts/size-images.mjs). Above the largest copy, or for an
   image with no copies, it returns the untouched original. */

const LADDERS: Record<string, number[]> = widths;

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const w = LADDERS[src]?.find((candidate) => candidate >= width);
  if (!w) return src;
  const name = src.slice(src.lastIndexOf("/") + 1, src.lastIndexOf("."));
  return `/images/sized/${name}-${w}.jpg`;
}
