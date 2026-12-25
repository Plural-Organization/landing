"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Message } from "@/components/lime/ai/message";
import { ToolCall } from "@/components/lime/ai/tool-call";
import { Avatar } from "@/components/lime/ui/avatar";
import { buttonVariants } from "@/components/lime/ui/button";
import { Status } from "@/components/lime/ui/status";
import { useI18n } from "@/i18n/context";
import { DOWNLOAD, WEB } from "./links";
import { DownloadButton } from "./DownloadButton";
import { type Provider, ProviderMark } from "./ProviderMark";
import { DotBackdrop } from "@/components/fx/dot-cut/backdrop";

// The first landing's hero, "Multiplayer for coding agents.", moved onto Lime: white page, ink type and the Violet
// accent instead of the dark theme. A tile set into each line of the headline flips between the models Plural drives
// and the people in a room, by itself and on a click; the pixel logo sits behind it, dithered; a "you" tag follows the pointer, since the
// visitor is joining the room too. The default hero; NEXT_PUBLIC_HERO=lime picks the plain one instead.

const MODELS: Provider[] = ["claude", "openai", "gemini", "ollama", "openrouter", "deepseek"];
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
  // Counts the clicks: each one starts the wait over, so the mark a person picked is not flipped away at once.
  const [clicks, setClicks] = useState(0);
  const still = useStill();
  useEffect(() => {
    if (still) return;
    let timer = 0;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => setActive((i) => (i + 1) % count), 2600);
    }, clicks ? 0 : delay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, [count, delay, still, clicks]);
  const next = () => {
    setActive((i) => (i + 1) % count);
    setClicks((n) => n + 1);
  };
  return (
    <span className={set === "people" ? "mp-slot mp-slot--wide" : "mp-slot"} style={{ "--slot-tilt": `${tilt}deg` } as CSSProperties}>
      {" "}
      {/* A toy for the pointer: the headline is read out in full above, so the keyboard and screen readers pass it by. */}
      <button type="button" tabIndex={-1} aria-hidden="true" onClick={next} className="mp-slot__tile">
        {set === "models"
          ? MODELS.map((id, i) => (
              <span key={id} className="mp-slot__layer" data-active={i === active}>
                <ProviderMark id={id} className="mp-slot__glyph" />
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
      </button>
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

/** A teammate's cursor with their name and agent, drifting at the edge of the headline. */
function Mate({ name, agent, tone, className, delay }: { name: string; agent: string; tone: string; className: string; delay: string }) {
  return (
    <span className={`mp-mate ${className}`} style={{ "--c": tone, "--d": delay } as CSSProperties}>
      <svg viewBox="0 0 16 22" aria-hidden="true"><path d="M1.5 1.2v17.1l4.6-4.3 3.2 7.2 2.9-1.3-3.2-7 6.3-.3L1.5 1.2Z" /></svg>
      <i>{name} · {agent}</i>
    </span>
  );
}

/** Pieces of a live room around the headline, drawn as the app draws its panels: a teammate's message, the agent
 * at work and a write waiting for the host. Decoration only; the workspace below is the real demo. */
function Room() {
  const { t } = useI18n();
  const w = t.workspace;
  const panel = "mp-float flex flex-col gap-2 rounded-panel border border-line bg-surface/90 p-3 shadow-card";
  const float = (d: string) => ({ "--d": d }) as CSSProperties;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
      <div className={`${panel} start-10 top-[22%] w-60`} style={float("0s")}>
        <div className="flex items-center gap-2">
          <Avatar name="Aigerim Sadykova" size="sm" />
          <span className="text-sm font-medium text-fg">Aigerim</span>
        </div>
        <Message from="user">{t.scenes.handoff.ask}</Message>
      </div>
      <div className={`${panel} end-10 top-[58%] w-72`} style={float("-2.5s")}>
        <Status status="running" label={w.working} />
        <ToolCall status="done" label={w.room.read} detail={w.room.readDetail} />
        <ToolCall status="done" label={w.room.ran} detail={w.room.ranDetail} />
      </div>
      <div className={`${panel} start-16 bottom-[12%] w-60`} style={float("-4s")}>
        <p className="text-sm font-medium text-fg">{w.write}</p>
        <p className="font-mono text-xs text-fg-3">+12 −3 · 1 file</p>
        <Status status="running" label={w.pending} />
      </div>
      <Mate name="bek" agent="codex" tone="var(--accent)" className="end-[16%] top-[20%]" delay="-1s" />
      <Mate name="dana" agent="claude code" tone="#e8825a" className="start-[24%] top-[60%]" delay="-3s" />
    </div>
  );
}

export default function MultiplayerHero() {
  const { t, href } = useI18n();
  const m = t.multiplayer;
  const [[a, b], [c, d]] = m.lines as [[string, string], [string, string]];
  return (
    <div className="mp-hero relative isolate flex flex-col items-center justify-center gap-8 overflow-hidden px-4 text-center sm:px-6">
      <DotBackdrop className="mp-dots -z-10" />
      <Room />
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
          <span className="mp-line mp-line--quiet" style={{ "--slot-delay": ".7s" } as CSSProperties}>
            <span className="mp-word">{c}</span>
            <Slot set="people" tilt={6} delay={1300} />
            <span className="mp-word">{d}</span>
          </span>
        </span>
      </h1>
      <p className="max-w-xl text-lg text-fg-2 text-pretty">
        {m.lead.map(([text, marked]) =>
          marked ? (
            <mark key={text} className="bg-transparent font-medium text-fg">{text}</mark>
          ) : (
            <span key={text}>{text}</span>
          ),
        )}
      </p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <DownloadButton label={t.hero.download} />
        <a href={WEB} className={buttonVariants({ variant: "outline", size: "lg" })}>{t.hero.browser}</a>
      </div>
      <a href={href(DOWNLOAD)} className="text-sm text-fg-3 underline-offset-4 hover:text-fg hover:underline">
        {t.download.all}
      </a>
    </div>
  );
}
