"use client";

import { useEffect, useRef } from "react";
import { usePause } from "@/components/fx/dot-cut/runtime/use-pause";
import type { Slug } from "@/content/pages/types";
import { cn } from "@/lib/lime/utils";
import { FIELDS, type Place } from "./story-fields";
import { useTheme } from "./theme";

// The field behind a product page: small marks on a grid, in the page's accent, whose drawing (story-fields.ts) says
// what the page is about. It steps back behind the words, wakes a little under the mouse, and rests off screen. With
// reduced motion it is one still picture.

const FRAME = 1000 / 24;
const LEVELS = 8;
/** How much is left of the field behind words, and how far from them it comes back. */
const HUSH = 0.12, FEATHER = 56;
const REACH = 130;

const smooth = (v: number) => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t); };
const away = (x: number, y: number, r: DOMRect) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));

export default function StoryField({ slug, strength = 1, className }: { slug: Slug; strength?: number; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const loop = useRef<{ start(): void; stop(): void } | null>(null);
  const running = usePause(canvas, (run) => (run ? loop.current?.start() : loop.current?.stop()), { threshold: 0 });
  const theme = useTheme();

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    const host = el?.parentElement;
    if (!el || !ctx || !host) return;
    const { cell, mark, tone } = FIELDS[slug];
    const accent = getComputedStyle(el).getPropertyValue("--accent").trim();
    const peak = (theme === "dark" ? 0.62 : 0.5) * strength;
    let cols = 0, rows = 0, raf = 0, last = 0;
    let hush = new Float32Array(0);
    let place: Place = { w: 0, h: 0, x: 0, y: 0, halfW: 0, halfH: 0 };
    let mouse: { x: number; y: number } | null = null;

    const measure = () => {
      const box = el.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      el.width = Math.round(box.width * dpr);
      el.height = Math.round(box.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(box.width / cell);
      rows = Math.ceil(box.height / cell);
      const stage = host.querySelector("[data-stage]")?.getBoundingClientRect();
      place = stage
        ? { w: box.width, h: box.height, x: stage.left + stage.width / 2 - box.left, y: stage.top + stage.height / 2 - box.top, halfW: stage.width / 2, halfH: stage.height / 2 }
        : { w: box.width, h: box.height, x: box.width / 2, y: box.height / 2, halfW: box.width / 6, halfH: box.height / 6 };
      const words = [...host.querySelectorAll("h1, h2, h3, p, a, button")].map((e) => e.getBoundingClientRect());
      hush = new Float32Array(cols * rows);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = box.left + (i + 0.5) * cell, y = box.top + (j + 0.5) * cell;
        let d = FEATHER;
        for (const r of words) d = Math.min(d, away(x, y, r));
        hush[j * cols + i] = HUSH + (1 - HUSH) * smooth(d / FEATHER);
      }
    };

    const draw = (now: number) => {
      const t = now / 1000;
      const paths = Array.from({ length: LEVELS }, () => new Path2D());
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = (i + 0.5) * cell, y = (j + 0.5) * cell;
        let v = 0.07 + 0.93 * Math.min(1, Math.max(0, tone(x, y, t, place, i, j)));
        if (mouse) v += 0.45 * smooth(1 - Math.hypot(x - mouse.x, y - mouse.y) / REACH);
        v = Math.min(1, v) * hush[j * cols + i]!;
        const level = Math.min(LEVELS - 1, Math.floor(v * LEVELS));
        const r = cell * (0.09 + 0.27 * v);
        const p = paths[level]!;
        if (mark === "dot") { p.moveTo(x + r, y); p.arc(x, y, r, 0, Math.PI * 2); }
        else if (mark === "square") p.rect(x - r, y - r, r * 2, r * 2);
        else if (mark === "dash") p.rect(x - cell * 0.42, y - r * 0.55, cell * 0.84, r * 1.1);
        else { p.rect(x - r * 1.25, y - 0.6, r * 2.5, 1.2); p.rect(x - 0.6, y - r * 1.25, 1.2, r * 2.5); }
      }
      ctx.clearRect(0, 0, place.w, place.h);
      ctx.fillStyle = accent;
      paths.forEach((p, k) => { ctx.globalAlpha = peak * ((k + 0.6) / LEVELS); ctx.fill(p); });
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < FRAME) return;
      last = now;
      draw(now);
    };
    loop.current = {
      start: () => { if (!raf) raf = requestAnimationFrame(tick); },
      stop: () => { cancelAnimationFrame(raf); raf = 0; },
    };
    // Off screen or at rest nothing redraws it, so a new size does.
    const lay = () => { measure(); draw(performance.now()); };
    lay();
    if (running.current) loop.current.start();
    const size = new ResizeObserver(lay);
    size.observe(host);
    let gone = false;
    void document.fonts.ready.then(() => { if (!gone) lay(); });

    const onMove = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      mouse = e.clientY < box.bottom + REACH && e.clientY > box.top - REACH ? { x: e.clientX - box.left, y: e.clientY - box.top } : null;
    };
    const onLeave = () => { mouse = null; };
    if (matchMedia("(pointer: fine)").matches) {
      addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    return () => {
      gone = true;
      loop.current?.stop();
      loop.current = null;
      size.disconnect();
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [slug, strength, theme, running]);

  return <canvas ref={canvas} aria-hidden="true" className={cn("story-field pointer-events-none absolute inset-x-0 -z-10 w-full", className)} />;
}
