"use client";

import { ImageDithering } from "@paper-design/shaders-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { buttonVariants } from "@/components/lime/ui/button";
import { useI18n } from "@/i18n/context";
import { DOWNLOAD, WEB } from "./links";
import { VIOLET } from "./Y2K";

const CLEAR = `${VIOLET.wash}00`;

// The first landing's hero, "Multiplayer for coding agents.", moved onto Lime: white page, ink type and the Violet
// accent instead of the dark theme. A tile set into each line of the headline flips between the models Plural drives
// and the people in a room; the pixel logo sits behind it, dithered; a "you" tag follows the pointer, since the
// visitor is joining the room too. Picked with NEXT_PUBLIC_HERO=multiplayer.

const MODELS = ["claude", "openai", "gemini", "ollama", "openrouter", "deepseek"];
// Each person wears one of the page's tokens, so the cursors stay inside the palette.
const PEOPLE = [
  { name: "aigerim", tone: "var(--accent)" },
  { name: "bek", tone: "var(--fg)" },
  { name: "dana", tone: "var(--accent-active)" },
  { name: "tamir", tone: "var(--fg-3)" },
];

function useStill() {
  const [still, setStill] = useState(false);
  useEffect(() => setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return still;
}

function Slot({ set, delay = 0, tilt }: { set: "models" | "people"; delay?: number; tilt: number }) {
  const count = set === "models" ? MODELS.length : PEOPLE.length;
  const [active, setActive] = useState(0);
  const still = useStill();
  useEffect(() => {
    if (still) return;
    let timer = 0;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => setActive((i) => (i + 1) % count), 2600);
    }, delay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, [count, delay, still]);
  return (
    <span className={set === "people" ? "mp-slot mp-slot--wide" : "mp-slot"} style={{ "--slot-tilt": `${tilt}deg` } as CSSProperties}>
      {" "}
      <span aria-hidden="true" className="mp-slot__tile">
        {set === "models"
          ? MODELS.map((id, i) => (
              <span key={id} className="mp-slot__layer" data-active={i === active}>
                <span className="mp-slot__glyph" style={{ "--glyph": `url(/providers/${id}.svg)` } as CSSProperties} />
              </span>
            ))
          : PEOPLE.map((p, i) => (
              <span key={p.name} className="mp-slot__layer" data-active={i === active}>
                <span className="mp-cursor" style={{ "--c": p.tone } as CSSProperties}>
                  <svg viewBox="0 0 16 22"><path d="M1.5 1.2v17.1l4.6-4.3 3.2 7.2 2.9-1.3-3.2-7 6.3-.3L1.5 1.2Z" /></svg>
                  <i>{p.name}</i>
                </span>
              </span>
            ))}
      </span>
    </span>
  );
}

/** The visitor's own cursor tag, written straight to the transform, never through React state. */
function You({ label }: { label: string }) {
  const tag = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = tag.current;
    const area = el?.parentElement;
    if (!el || !area || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const box = area.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - box.left + 14}px`);
      el.style.setProperty("--y", `${e.clientY - box.top + 18}px`);
      el.dataset.on = "true";
    };
    const leave = () => {
      el.dataset.on = "false";
    };
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <span ref={tag} aria-hidden="true" data-on="false" className="mp-you">
      {label}
    </span>
  );
}

export default function MultiplayerHero() {
  const { t } = useI18n();
  const m = t.multiplayer;
  const still = useStill();
  const [[a, b], [c, d]] = m.lines as [[string, string], [string, string]];
  return (
    <div className="relative isolate flex mp-hero flex-col items-center justify-center gap-8 overflow-hidden px-4 text-center sm:px-6">
      <div aria-hidden="true" className="mp-backdrop pointer-events-none absolute inset-0 -z-10">
        <ImageDithering
          image="/hero/logo-soft.png"
          type="4x4"
          size={3}
          colorSteps={2}
          colorBack={CLEAR}
          colorFront={VIOLET.base}
          colorHighlight={VIOLET.light}
          fit="contain"
          scale={0.95}
          speed={still ? 0 : undefined}
          className="absolute inset-0 size-full opacity-30"
        />
      </div>
      <div aria-hidden="true" className="mp-scrim pointer-events-none absolute inset-0 -z-10" />
      <You label={m.you} />
      <h1 id="hero-title" className="mp-title text-fg">
        <span className="sr-only">{m.sr}</span>
        <span aria-hidden="true" className="block">
          <span className="mp-line">
            <span className="mp-word">{a}</span>
            <Slot set="models" tilt={-8} />
            <span className="mp-word">{b}</span>
          </span>
          <br />
          <span className="mp-line text-fg-2" style={{ "--slot-delay": ".7s" } as CSSProperties}>
            <span className="mp-word">{c}</span>
            <Slot set="people" tilt={6} delay={1300} />
            <span className="mp-word">{d}</span>
          </span>
        </span>
      </h1>
      <p className="max-w-xl text-lg text-fg-2 text-pretty">
        {m.lead.map(([text, marked]) =>
          marked ? (
            <mark key={text} className="rounded-sm bg-accent-wash px-1 font-medium text-fg box-decoration-clone">{text}</mark>
          ) : (
            <span key={text}>{text}</span>
          ),
        )}
      </p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <a href={DOWNLOAD} className={buttonVariants({ size: "lg" })}>{t.hero.download}</a>
        <a href={WEB} className={buttonVariants({ variant: "secondary", size: "lg" })}>{t.hero.browser}</a>
      </div>
    </div>
  );
}
