"use client";

import { Fragment, useEffect, useRef } from "react";
import { Sparkle } from "./Pixel";

/**
 * The page's backdrop, behind every section: a faint dot grid under the header, violet dots that light up around
 * the pointer, a few pixel sparkles in the margins, and a short trail of pixels where the pointer has been.
 * Pointer effects run only with a mouse and without reduced motion; the layer never takes a click.
 */
export function Ambient() {
  const root = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = root.current;
    const canvas = trail.current;
    const ctx = canvas?.getContext("2d");
    if (!el || !canvas || !ctx) return;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const CELL = 10;
    const LIFE = 650;
    const color = getComputedStyle(el).getPropertyValue("--accent").trim() || "#743ed8";
    const cells: { x: number; y: number; t: number }[] = [];
    let raf = 0, px = -1, py = -1, mx = 0, my = 0, dpr = 1;

    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
    };
    const paint = (now: number) => {
      raf = 0;
      el.style.setProperty("--mx", `${mx}px`);
      el.style.setProperty("--my", `${my}px`);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.fillStyle = color;
      while (cells.length && now - cells[0]!.t > LIFE) cells.shift();
      for (const c of cells) {
        const age = (now - c.t) / LIFE;
        ctx.globalAlpha = 0.5 * (1 - age);
        const s = CELL * (1 - age * 0.5);
        ctx.fillRect(c.x + (CELL - s) / 2, c.y + (CELL - s) / 2, s, s);
      }
      if (cells.length) raf = requestAnimationFrame(paint);
    };
    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".spot");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--sx", `${mx - r.left}px`);
        card.style.setProperty("--sy", `${my - r.top}px`);
      }
      el.dataset.on = "true";
      const x = Math.floor(mx / CELL) * CELL, y = Math.floor(my / CELL) * CELL;
      if (x !== px || y !== py) {
        px = x; py = y;
        cells.push({ x, y, t: performance.now() });
        if (cells.length > 40) cells.shift();
      }
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const leave = () => { el.dataset.on = "false"; };
    size();
    addEventListener("resize", size);
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <div ref={root} aria-hidden="true" className="amb">
      <div className="amb__aura" />
      <div className="amb__dots" />
      <div className="amb__lit" />
      <canvas ref={trail} className="amb__trail" />
      <div className="hidden xl:block">
        <Sparkle tone="lime" size={14} className="amb__spark absolute start-8 top-1/4" />
        <Sparkle tone="olive" size={10} className="amb__spark absolute end-10 top-1/3" />
        <Sparkle tone="grey" size={12} className="amb__spark absolute start-14 top-2/3" />
        <Sparkle tone="lime" size={10} className="amb__spark absolute end-16 bottom-1/6" />
      </div>
    </div>
  );
}

/** Text split into words that rise in one after another: on load (`load`) or as the line scrolls in. */
export function Words({ text, load = false }: { text: string; load?: boolean }) {
  const words = text.split(" ");
  return (
    <span className={load ? "words words--load" : "words"}>
      {words.map((w, k) => (
        <Fragment key={k}>
          <span className="w" style={{ "--i": Math.min(k, 10) } as React.CSSProperties}>{w}</span>
          {k < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}
