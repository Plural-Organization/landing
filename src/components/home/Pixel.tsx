import { FIGURES } from "@/lib/logo";
import { cn } from "@/lib/lime/utils";

// The upright person from the logo, cropped to its own pixels: the page's mascots.
const CELLS = FIGURES.top.cells;
const X0 = Math.min(...CELLS.map((c) => c[0]));
const Y0 = Math.min(...CELLS.map((c) => c[1]));
const W = Math.max(...CELLS.map((c) => c[0])) + 1 - X0;
const H = Math.max(...CELLS.map((c) => c[1])) + 1 - Y0;
const PATH = CELLS.map(([x, y]) => `M${x - X0} ${y - Y0}h1v1h-1z`).join("");

/** Mascot colours, all tokens: ink, a deep accent ("olive"), the accent ("lime") with an outline, grey. */
export type Tone = "ink" | "olive" | "lime" | "grey";
const FILL: Record<Tone, string> = { ink: "var(--fg)", olive: "var(--accent-active)", lime: "var(--accent)", grey: "var(--control)" };

export function PixelPerson({ tone = "ink", size = 40, bob = false, delay = 0, className }: { tone?: Tone; size?: number; bob?: boolean; delay?: number; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox={`-0.5 -0.5 ${W + 1} ${H + 1}`} shapeRendering="crispEdges" width={(size * (W + 1)) / (H + 1)} height={size}
      className={cn(bob && "pixel-bob", className)} style={{ "--bob-delay": `${delay}s` } as React.CSSProperties}>
      <path d={PATH} fill={FILL[tone]} stroke={tone === "lime" ? "var(--accent-line)" : "none"} strokeWidth={0.18} />
    </svg>
  );
}

export function Sparkle({ size = 14, tone = "olive", className }: { size?: number; tone?: Tone; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 5 5" width={size} height={size} shapeRendering="crispEdges" className={className}>
      <path d="M2 0h1v2h2v1h-2v2h-1v-2h-2v-1h2z" fill={FILL[tone]} />
    </svg>
  );
}
