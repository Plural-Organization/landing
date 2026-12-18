"use client";

// The dot field (Dot cut, https://design.how/vault/dot-cut), the same one the desktop app draws behind a new
// session. It fills its parent and shows one scene; with a mouse, the pointer rubs dots away.
import "./fonts.css";
import { useEffect, useRef } from "react";
import { DotCut } from "./engine";
import { FONT_VAR } from "./scenes";
import { prefersReducedMotion, usePause } from "./runtime/use-pause";

export function DotBackdrop({ scene = 0, className, cols }: { scene?: number; className?: string; /** Dots across; fewer makes them larger. */ cols?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const engine = useRef<DotCut | null>(null);
  const running = usePause(box, (run) => (run ? engine.current?.start() : engine.current?.stop()));

  useEffect(() => {
    const host = box.current;
    if (!host) return;
    const probe = document.createElement("span");
    probe.style.cssText = `position:absolute;visibility:hidden;font-family:var(${FONT_VAR})`;
    document.body.appendChild(probe);
    const family = getComputedStyle(probe).fontFamily || "sans-serif";
    probe.remove();
    const built = new DotCut(host, family);
    engine.current = built;
    if (built.ok) {
      if (cols) built.setParams({ cols });
      built.show(scene);
      if (prefersReducedMotion()) built.renderStill();
      else if (running.current) built.start();
    }
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (event: PointerEvent) => {
      if (prefersReducedMotion()) return;
      const r = host.getBoundingClientRect();
      built.setPointer(built.toCell(event.clientX - r.left, event.clientY - r.top));
    };
    const onLeave = () => built.setPointer(null);
    if (fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      built.destroy();
      engine.current = null;
    };
  }, [running, scene, cols]);

  return <div ref={box} aria-hidden="true" className={`dotfield ${className ?? ""}`} style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }} />;
}
