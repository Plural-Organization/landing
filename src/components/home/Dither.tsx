"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/lime/utils";
import { useTheme } from "./theme";

// A pixel landscape drawn with 4x4 ordered dithering, in Lime's colours read from the tokens at run time:
// page white, lime wash, lime, olive, then ink at the bottom. The hills drift slowly; it stops when
// off screen or when the person asks for reduced motion.
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]].map((r) => r.map((v) => v / 16 - 0.5));

function hex(v: string): [number, number, number] {
  const h = v.trim().replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h.slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export default function Dither({ className, pixel = 4 }: { className?: string; pixel?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const css = getComputedStyle(canvas);
    const palette = ["--page", "--accent-wash", "--accent", "--accent-hover", "--accent-line", "--fg"].map((t) => hex(css.getPropertyValue(t) || "#ffffff"));
    const n = palette.length - 1;
    let w = 0, h = 0, raf = 0, visible = true, last = 0;
    const start = performance.now();
    const draw = (time: number) => {
      const img = ctx.createImageData(w, h);
      const t = time * 0.35;
      for (let y = 0; y < h; y++) {
        const ny = y / h;
        for (let x = 0; x < w; x++) {
          const nx = x / w;
          const far = 0.42 + 0.06 * Math.sin(nx * 4.6 + 0.6 + t * 0.2);
          const mid = 0.6 + 0.07 * Math.sin(nx * 3.4 - t * 0.35 + 1.2);
          const near = 0.8 + 0.05 * Math.sin(nx * 5.1 + t * 0.5 + 2.4);
          let tone = ny * 0.15;
          if (ny > far) tone = 0.25 + (ny - far) * 0.9;
          if (ny > mid) tone = 0.5 + (ny - mid) * 1.1;
          if (ny > near) tone = 0.78 + (ny - near) * 1.2;
          const v = Math.min(n, Math.max(0, Math.round(Math.min(1, tone) * n + BAYER[y & 3]![x & 3]! * 0.9)));
          const c = palette[v]!;
          const i = (y * w + x) * 4;
          img.data[i] = c[0]; img.data[i + 1] = c[1]; img.data[i + 2] = c[2]; img.data[i + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(60, Math.floor(r.width / pixel));
      h = Math.max(40, Math.floor(r.height / pixel));
      canvas.width = w; canvas.height = h;
      draw((performance.now() - start) / 1000);
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e?.isIntersecting ?? false; }); io.observe(canvas);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The hills drift slowly, so they skip frames while the page scrolls and catch up once it stops.
    let scrolled = 0;
    const onScroll = () => { scrolled = performance.now(); };
    addEventListener("scroll", onScroll, { passive: true });
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden || now - last < 90 || now - scrolled < 200) return;
      last = now;
      draw((now - start) / 1000);
    };
    if (!still) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener("scroll", onScroll); };
  }, [pixel, theme]);
  return <canvas ref={ref} aria-hidden="true" className={cn("block size-full [image-rendering:pixelated]", className)} />;
}
