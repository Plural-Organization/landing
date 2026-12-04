import { FIGURES } from "../lib/logo";

// The upright person from the logo, cropped to its own pixels. The site's mascots are this figure in each person's colour.
const CELLS = FIGURES.top.cells;
const X0 = Math.min(...CELLS.map((c) => c[0]));
const Y0 = Math.min(...CELLS.map((c) => c[1]));
const W = Math.max(...CELLS.map((c) => c[0])) + 1 - X0;
const H = Math.max(...CELLS.map((c) => c[1])) + 1 - Y0;
const PATH = CELLS.map(([x, y]) => `M${x - X0} ${y - Y0}h1v1h-1z`).join("");

export const PEOPLE_COLORS = {
  alia: "oklch(0.7 0.17 35)",
  bek: "oklch(0.78 0.13 165)",
  cleo: "oklch(0.68 0.17 260)",
  host: "oklch(0.97 0 0)",
} as const;

/** One pixel person. `bob` makes it hop gently, offset by `delay` seconds so a group does not move in step. */
export function PixelPerson({ color, size = 40, bob = false, delay = 0, className = "" }: { color: string; size?: number; bob?: boolean; delay?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      shapeRendering="crispEdges"
      width={(size * W) / H}
      height={size}
      className={`${bob ? "pixel-bob" : ""} ${className}`}
      style={{ animationDelay: `${delay}s`, filter: `drop-shadow(0 0 14px ${color.replace(")", " / .45)")})` }}
    >
      <path d={PATH} fill={color} />
    </svg>
  );
}

/** A four-point pixel sparkle, for the playful bits around headlines. */
export function Sparkle({ size = 14, color = "oklch(0.97 0 0)", className = "" }: { size?: number; color?: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 5 5" width={size} height={size} shapeRendering="crispEdges" className={className}>
      <path d="M2 0h1v2h2v1h-2v2h-1v-2h-2v-1h2z" fill={color} />
    </svg>
  );
}
