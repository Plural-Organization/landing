"use client";

import { ImageDithering } from "@paper-design/shaders-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Message } from "@/components/lime/ai/message";
import { ToolCall } from "@/components/lime/ai/tool-call";
import { Avatar, AvatarGroup } from "@/components/lime/ui/avatar";
import { buttonVariants } from "@/components/lime/ui/button";
import { Card } from "@/components/lime/ui/card";
import { Status } from "@/components/lime/ui/status";
import { useI18n } from "@/i18n/context";
import { DOWNLOAD, WEB } from "./links";
import { DownloadButton } from "./DownloadButton";
import { type GridOptions, NeonGrid, Orb, type OrbKind } from "./HeroBackdrops";
import { PixelPerson } from "./Pixel";
import { type Backdrop, VIOLET, Y2KBackdrop } from "./Y2K";

const CLEAR = `${VIOLET.wash}00`;

// The first landing's hero, "Multiplayer for coding agents.", moved onto Lime: white page, ink type and the Violet
// accent instead of the dark theme. A tile set into each line of the headline flips between the models Plural drives
// and the people in a room; the pixel logo sits behind it, dithered; a "you" tag follows the pointer, since the
// visitor is joining the room too. The default hero; NEXT_PUBLIC_HERO=lime picks the plain one instead.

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

// The backdrop behind the headline. NEXT_PUBLIC_HERO_BG sets the default and ?bg= overrides it, so every option
// can be compared on one server. "logo" is the first landing's dithered pixel logo; the rest are the Y2K backdrops,
// cut away in the middle so the headline always sits on the plain page.
const HERO_BGS = [
  "logo", "liquid", "halftone", "orb", "mesh", "dots",
  "grid", "grid-light", "grid-sun", "grid-rings", "grid-beams",
  "orb-ink", "orb-blob", "orb-ripple", "orb-eclipse", "orb-halo", "orb-twin",
] as const;
type HeroBg = (typeof HERO_BGS)[number];
const isBg = (v: string | null | undefined): v is HeroBg => !!v && (HERO_BGS as readonly string[]).includes(v);
const DEFAULT_BG: HeroBg = isBg(process.env.NEXT_PUBLIC_HERO_BG) ? process.env.NEXT_PUBLIC_HERO_BG : "liquid";
const Y2K_OF: Partial<Record<HeroBg, Backdrop>> = { liquid: "liquid", halftone: "dither", orb: "orb", mesh: "mesh", dots: "dots" };
const GRIDS: Partial<Record<HeroBg, GridOptions>> = {
  grid: {},
  "grid-light": { light: true, ceiling: false },
  "grid-sun": { ceiling: false, sun: true },
  "grid-rings": { rings: true, trails: false },
  "grid-beams": { ceiling: false, beams: true },
};
const ORBS: Partial<Record<HeroBg, OrbKind>> = {
  "orb-ink": "ink", "orb-blob": "blob", "orb-ripple": "ripple", "orb-eclipse": "eclipse", "orb-halo": "halo", "orb-twin": "twin",
};
/** Backdrops on ink, where the headline turns to the inverse colours. */
const DARK = new Set<HeroBg>(["grid", "grid-sun", "grid-rings", "grid-beams", "orb-ink", "orb-eclipse"]);
/** Backdrops that frame the copy and must be cut away behind it. */
const RING = new Set<HeroBg>(["liquid", "halftone", "orb", "mesh", "dots"]);
/** Backdrops whose centre is the picture, so the soft wash under the copy would hide it. */
const BARE = new Set<HeroBg>(["orb-halo", "orb-eclipse", "orb-ripple"]);

function useHeroBg() {
  const [bg, setBg] = useState<HeroBg>(DEFAULT_BG);
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("bg");
    if (isBg(v)) setBg(v);
  }, []);
  return bg;
}

function Logo({ still, strong }: { still: boolean; strong?: boolean }) {
  return (
    <ImageDithering
      image="/hero/logo-soft.png"
      type="4x4"
      size={3}
      colorSteps={2}
      colorBack={CLEAR}
      colorFront={strong ? VIOLET.deep : VIOLET.base}
      colorHighlight={VIOLET.light}
      fit="contain"
      scale={0.95}
      speed={still ? 0 : undefined}
      className={strong ? "absolute inset-0 size-full opacity-60" : "absolute inset-0 size-full opacity-30"}
    />
  );
}

/** Pieces of a live room around the headline, filling the sides on wide screens: a teammate's message, the agent
 * at work, a write waiting for the host and who is in the room. Decoration only; the workspace below is the real demo. */
function Room({ dark }: { dark: boolean }) {
  const { t } = useI18n();
  const w = t.workspace;
  const float = (r: string, d: string) => ({ "--r": r, "--d": d }) as CSSProperties;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden xl:block">
      <div className="mp-float start-12 top-10 w-64" style={float("-3deg", "0s")}>
        <Card variant="raised" className="gap-2 p-3">
          <div className="flex items-center gap-2">
            <Avatar name="Aigerim Sadykova" size="sm" />
            <span className="text-sm font-medium text-fg">Aigerim</span>
          </div>
          <Message from="user">{t.scenes.handoff.ask}</Message>
        </Card>
      </div>
      <div className="mp-float end-12 top-14 w-80" style={float("2.5deg", "-1.5s")}>
        <Card variant="raised" className="gap-2 p-3">
          <Status status="running" label={w.working} />
          <ToolCall status="done" label={w.room.read} detail={w.room.readDetail} />
          <ToolCall status="done" label={w.room.ran} detail={w.room.ranDetail} />
        </Card>
      </div>
      <div className="mp-float bottom-1/6 start-16 w-64" style={float("2deg", "-3s")}>
        <Card variant="raised" className="gap-2 p-3">
          <p className="text-sm font-medium text-fg">{w.write}</p>
          <p className="font-mono text-xs text-fg-2">+12 −3 · 1 file</p>
          <Status status="running" label={w.pending} />
        </Card>
      </div>
      <div className="mp-float bottom-1/5 end-14 flex items-end gap-3" style={float("-2deg", "-4.5s")}>
        <PixelPerson tone={dark ? "grey" : "ink"} size={44} bob />
        <PixelPerson tone="lime" size={36} bob delay={0.5} />
        <Card variant="raised" className="gap-2 p-3">
          <p className="text-sm font-medium text-fg">{w.inRoom}</p>
          <AvatarGroup>
            <Avatar name="Aigerim Sadykova" size="sm" />
            <Avatar name="Bek Omarov" size="sm" />
            <Avatar name="Dana Li" size="sm" />
          </AvatarGroup>
        </Card>
      </div>
    </div>
  );
}

export default function MultiplayerHero() {
  const { t, href } = useI18n();
  const m = t.multiplayer;
  const still = useStill();
  const bg = useHeroBg();
  const dark = DARK.has(bg);
  const [[a, b], [c, d]] = m.lines as [[string, string], [string, string]];
  return (
    <div className="relative isolate flex mp-hero flex-col items-center justify-center gap-8 overflow-hidden px-4 text-center sm:px-6">
      <div aria-hidden="true" className={RING.has(bg) ? "mp-backdrop mp-backdrop--ring pointer-events-none absolute inset-0 -z-10" : bg === "logo" ? "mp-backdrop pointer-events-none absolute inset-0 -z-10" : "pointer-events-none absolute inset-0 -z-10"}>
        {GRIDS[bg] ? <NeonGrid {...GRIDS[bg]} /> : ORBS[bg] ? <Orb kind={ORBS[bg]} still={still} /> : Y2K_OF[bg] ? <Y2KBackdrop variant={Y2K_OF[bg]} className="absolute inset-0" /> : <Logo still={still} strong />}
      </div>
      {!BARE.has(bg) && <div aria-hidden="true" className={dark ? "mp-scrim mp-scrim--ink pointer-events-none absolute inset-0 -z-10" : "mp-scrim pointer-events-none absolute inset-0 -z-10"} />}
      <Room dark={dark} />
      <You label={m.you} />
      <h1 id="hero-title" className={dark ? "mp-title text-fg-inverse" : "mp-title text-fg"}>
        <span className="sr-only">{m.sr}</span>
        <span aria-hidden="true" className="block">
          <span className="mp-line">
            <span className="mp-word">{a}</span>
            <Slot set="models" tilt={-8} />
            <span className="mp-word">{b}</span>
          </span>
          <br />
          <span className={dark ? "mp-line opacity-75" : "mp-line text-fg-2"} style={{ "--slot-delay": ".7s" } as CSSProperties}>
            <span className="mp-word">{c}</span>
            <Slot set="people" tilt={6} delay={1300} />
            <span className="mp-word">{d}</span>
          </span>
        </span>
      </h1>
      <p className={dark ? "max-w-xl text-lg text-fg-inverse opacity-80 text-pretty" : "max-w-xl text-lg text-fg-2 text-pretty"}>
        {m.lead.map(([text, marked]) =>
          marked ? (
            <mark key={text} className="rounded-sm bg-accent-wash px-1 font-medium text-fg box-decoration-clone">{text}</mark>
          ) : (
            <span key={text}>{text}</span>
          ),
        )}
      </p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <DownloadButton label={t.hero.download} />
        <a href={WEB} className={buttonVariants({ variant: "secondary", size: "lg" })}>{t.hero.browser}</a>
      </div>
      <a href={href(DOWNLOAD)} className={dark ? "text-sm text-fg-inverse opacity-80 underline-offset-4 hover:underline" : "text-sm text-fg-2 underline-offset-4 hover:text-fg hover:underline"}>
        {t.download.all}
      </a>
    </div>
  );
}
