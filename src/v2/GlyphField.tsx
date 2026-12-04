"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "01+/·@#";

/**
 * A slow field of small glyphs behind the hero: a grid of characters that flicker and brighten near the pointer.
 * Drawn on one canvas, at a capped frame rate, and frozen when the person prefers less motion.
 */
export default function GlyphField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cell = 22;
    let w = 0, h = 0, cols = 0, rows = 0, dpr = 1;
    let grid: { g: string; a: number; t: number }[] = [];
    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      cols = Math.ceil(w / cell) + 1;
      rows = Math.ceil(h / cell) + 1;
      grid = Array.from({ length: cols * rows }, () => ({
        g: GLYPHS[Math.floor(Math.random() * GLYPHS.length)]!,
        a: 0.05 + Math.random() * 0.12,
        t: Math.random() * 1000,
      }));
    };

    const draw = (time: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.font = "500 12px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const c = grid[y * cols + x]!;
          const px = x * cell + (y % 2 ? cell / 2 : 0);
          const py = y * cell;
          const d = Math.hypot(px - pointer.x, py - pointer.y);
          const near = Math.max(0, 1 - d / 180);
          const wave = 0.5 + 0.5 * Math.sin(time / 1400 + c.t + x * 0.15 - y * 0.1);
          const a = c.a * (0.55 + wave * 0.6) + near * 0.55;
          ctx.fillStyle = near > 0.25 ? `rgba(214,255,58,${a})` : `rgba(255,255,255,${a})`;
          ctx.fillText(c.g, px, py);
        }
      }
    };

    let raf = 0, last = 0, tick = 0;
    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      if (time - last < 66) return; // about 15 fps is plenty for a background
      last = time;
      if (++tick % 20 === 0) {
        for (let i = 0; i < grid.length / 40; i++) {
          const c = grid[Math.floor(Math.random() * grid.length)]!;
          c.g = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]!;
        }
      }
      draw(time);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => { pointer.x = pointer.y = -9999; };

    resize();
    draw(0);
    const ro = new ResizeObserver(() => { resize(); draw(performance.now()); });
    ro.observe(canvas);
    if (!still) {
      raf = requestAnimationFrame(loop);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
