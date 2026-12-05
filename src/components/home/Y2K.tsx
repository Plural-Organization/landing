"use client";

import { Warp } from "@paper-design/shaders-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/lime/utils";

// A Y2K backdrop that moves like a looping video without being one: liquid chrome-and-lime stripes
// (Warp). The colours are Lime's tokens, read at run time.
// Reduced motion freezes it. The "ink" tone keeps only dark stops (each 3.9:1 or more on white), for
// letters that show the liquid through them.

type Palette = { page: string; wash: string; accent: string; grey: string; olive: string; ink: string; inkSoft: string };

function usePalette(ref: React.RefObject<HTMLElement | null>) {
  const [p, setP] = useState<Palette | null>(null);
  useEffect(() => {
    if (!ref.current) return;
    const css = getComputedStyle(ref.current);
    const t = (name: string) => css.getPropertyValue(name).trim();
    setP({ page: t("--page"), wash: t("--accent-wash"), accent: t("--accent"), grey: t("--surface-3"), olive: t("--accent-line"), ink: t("--ink"), inkSoft: t("--ink-active") });
  }, [ref]);
  return p;
}

function useStill() {
  const [still, setStill] = useState(false);
  useEffect(() => setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return still;
}

export function Y2KBackdrop({ className, tone = "lime" }: { className?: string; tone?: "lime" | "ink" }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = usePalette(ref);
  const still = useStill();
  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none", className)}>
      {p && (
        <Warp
          className="size-full"
          colors={tone === "ink" ? [p.ink, p.olive, p.inkSoft, p.olive, p.ink] : [p.accent, p.olive, p.wash, p.accent, p.grey, p.olive]}
          proportion={0.42}
          softness={1}
          distortion={0.25}
          swirl={0.85}
          swirlIterations={10}
          shape="stripes"
          shapeScale={0.12}
          scale={1.2}
          rotation={12}
          speed={still ? 0 : 0.5}
        />
      )}
    </div>
  );
}
