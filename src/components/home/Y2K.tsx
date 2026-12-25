"use client";

import { Dithering, DotGrid, GrainGradient, MeshGradient, Warp } from "@paper-design/shaders-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/lime/utils";
import { useTheme } from "./theme";

// A Y2K backdrop that moves like a looping video without being one: liquid chrome-and-lime stripes
// (Warp). The colours are Lime's tokens, read at run time.
// Reduced motion freezes it. The "ink" tone keeps only dark stops (each 3.9:1 or more on white), for
// letters that show the liquid through them.

type Palette = { page: string; wash: string; accent: string; grey: string; olive: string; ink: string; inkSoft: string; surface: string; surface2: string };

function usePalette(ref: React.RefObject<HTMLElement | null>) {
  const [p, setP] = useState<Palette | null>(null);
  const theme = useTheme();
  useEffect(() => {
    if (!ref.current) return;
    const css = getComputedStyle(ref.current);
    const t = (name: string) => css.getPropertyValue(name).trim();
    setP({ page: t("--page"), wash: t("--accent-wash"), accent: t("--accent"), grey: t("--surface-3"), olive: t("--accent-line"), ink: t("--ink"), inkSoft: t("--ink-active"), surface: t("--surface"), surface2: t("--surface-2") });
  }, [ref, theme]);
  return p;
}

function useStill() {
  const [still, setStill] = useState(false);
  useEffect(() => setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return still;
}

export type Backdrop = "liquid" | "chrome" | "mesh" | "orb" | "dither" | "dots";

// The desktop app's Violet accent (plural-code src/state/appearance.ts), so the site and the app share one
// colour: the light-mode step, a deeper and a lighter step on the same hue, and a pale wash.
// In hex because the shaders read only hex and rgb: oklch(0.4 0.19 293), (0.52 0.22 293), (0.62 0.2 293), (0.9 0.05 293).
export const VIOLET = { deep: "#173fb0", base: "#346bf1", light: "#74a1ff", wash: "#d6e2ff" };

// NEXT_PUBLIC_BACKDROP picks the default, so several dev servers can each show one option side by side.
const DEFAULT = (process.env.NEXT_PUBLIC_BACKDROP as Backdrop | undefined) ?? "liquid";

export function Y2KBackdrop({ className, tone = "lime", variant = DEFAULT }: { className?: string; tone?: "lime" | "ink"; variant?: Backdrop }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = usePalette(ref);
  const still = useStill();
  const speed = (v: number) => (still ? 0 : v);
  const fill = "size-full";
  let art: React.ReactNode = null;
  if (p && tone === "ink") {
    art = <Warp className={fill} colors={[p.ink, VIOLET.base, VIOLET.deep, VIOLET.base, p.ink]} proportion={0.42} softness={1} distortion={0.25} swirl={0.85} swirlIterations={10} shape="stripes" shapeScale={0.12} scale={1.2} rotation={12} speed={speed(0.5)} />;
  } else if (p && variant === "liquid") {
    art = <Warp className={fill} colors={["#16255e", "#0f1a45", "#1e3a8a", "#11142b", "#0b0c10", "#0f1a45"]} proportion={0.42} softness={1} distortion={0.25} swirl={0.85} swirlIterations={10} shape="stripes" shapeScale={0.12} scale={1.2} rotation={12} speed={speed(0.5)} />;
  } else if (p && variant === "chrome") {
    // Brushed chrome: silver bands with a thin lime glint.
    art = <Warp className={fill} colors={[p.page, p.grey, p.inkSoft, p.surface2, p.page, p.grey, p.wash]} proportion={0.45} softness={1} distortion={0.2} swirl={0.6} swirlIterations={8} shape="stripes" shapeScale={0.18} scale={1.4} rotation={20} speed={speed(0.3)} />;
  } else if (p && variant === "mesh") {
    // A soft lime-and-silver haze with film grain.
    art = <MeshGradient className={fill} colors={[p.wash, p.page, p.accent, p.surface2, p.page]} distortion={0.8} swirl={0.3} grainOverlay={0.15} speed={speed(0.25)} />;
  } else if (p && variant === "orb") {
    // A grainy glowing orb, the CD-and-screensaver kind.
    art = <GrainGradient className={fill} colorBack={p.page} colors={[p.wash, p.accent, p.olive]} softness={0.8} intensity={0.3} noise={0.35} shape="sphere" speed={speed(0.4)} />;
  } else if (p && variant === "dither") {
    // A pixel dither, like an early-web GIF.
    art = <Dithering className={fill} colorBack={p.page} colorFront={p.grey} shape="warp" type="4x4" size={3} speed={speed(0.3)} />;
  } else if (p && variant === "dots") {
    // A still halftone grid of lime dots.
    art = <DotGrid className={fill} colorBack={p.page} colorFill={p.olive} colorStroke={p.olive} size={2} gapX={22} gapY={22} strokeWidth={0} sizeRange={0.6} opacityRange={0.4} shape="circle" />;
  }
  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none", className)}>
      {art}
    </div>
  );
}
