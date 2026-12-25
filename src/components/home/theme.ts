import { useSyncExternalStore } from "react";
import { currentTheme, type Theme } from "@/lib/theme";

// The theme lives on <html data-theme>: a script sets it before the first paint, CSS reads it, and what draws on a
// canvas asks here, so a change reaches the shaders in the same frame as the page.

function subscribe(notify: () => void) {
  const seen = new MutationObserver(notify);
  seen.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => seen.disconnect();
}

export const useTheme = (): Theme => useSyncExternalStore(subscribe, currentTheme, () => "dark");

/** Loads the captures now on screen in the other theme, so the change does not uncover empty frames. */
export function prepareTheme(next: Theme): Promise<unknown> {
  const images = [...document.querySelectorAll<HTMLImageElement>(`.on-${next} img`)].filter((img) => {
    // The one of the next theme is not displayed, so its place is read from the block that holds both.
    const box = img.closest("picture")!.parentElement!.getBoundingClientRect();
    return box.height > 0 && box.bottom > 0 && box.top < innerHeight;
  });
  return Promise.all(images.map((img) => {
    img.loading = "eager";
    return img.decode().catch(() => {});
  }));
}

function apply(next: Theme) {
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("plural.theme", next); } catch {}
}

let running = false;

/** Switches the theme; the new one opens as a circle from `from`, where the browser can and the person allows motion. */
export async function switchTheme(next: Theme, from: Element) {
  if (running) return;
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply(next);
  running = true;
  try {
    await Promise.race([prepareTheme(next), new Promise((r) => setTimeout(r, 300))]);
    const box = from.getBoundingClientRect();
    const x = box.left + box.width / 2, y = box.top + box.height / 2;
    const root = document.documentElement;
    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    // Past the farthest corner by the width of the soft edge (14rem).
    root.style.setProperty("--theme-end", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 240}px`);
    root.style.setProperty("--theme-dim", next === "dark" ? "0.75" : "1.25");
    await document.startViewTransition(() => apply(next)).finished;
  } finally {
    running = false;
  }
}
