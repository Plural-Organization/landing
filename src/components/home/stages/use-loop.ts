import { type RefObject, useEffect, useRef, useState } from "react";

/** Steps through `count` states while the drawing is on screen, until the person picks one. Still with reduced motion. */
export function useLoop<T extends HTMLElement>(count: number, ms: number): [ref: RefObject<T | null>, at: number, pick: (k: number) => void] {
  const ref = useRef<T>(null);
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || picked || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const seen = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e!.isIntersecting) timer = window.setInterval(() => setAt((k) => (k + 1) % count), ms);
    }, { threshold: 0.3 });
    seen.observe(el);
    return () => { clearInterval(timer); seen.disconnect(); };
  }, [count, ms, picked]);
  return [ref, at, (k) => { setPicked(true); setAt(k); }];
}
