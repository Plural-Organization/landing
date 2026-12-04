"use client";

import { AppleLogo, ArrowLeft, ArrowRight, Browser, DeviceMobile } from "@phosphor-icons/react";
import { useCallback, useEffect, useState } from "react";
import Frame from "../components/Frame";
import { FlickeringGrid } from "../components/magicui/flickering-grid";
import { DOWNLOAD, SLIDES, WEB } from "./content";
import Header, { LogoTile, type Surface } from "./Header";
import { PEOPLE_COLORS as C, PixelPerson, Sparkle } from "./Pixel";

const mark = (src: string) => <img src={src} alt="" className="size-full object-contain invert" />;

// Where people work with Plural. The tab under the header picks the end of the headline and the first button.
const SURFACES: (Surface & { words: string; cta: string; href: string })[] = [
  { id: "mac", label: "Mac", icon: <AppleLogo weight="fill" className="size-full" />, words: "your Mac", cta: "Download for Mac", href: DOWNLOAD },
  { id: "claude", label: "Claude Code", icon: mark("/providers/claude.svg"), words: "Claude Code", cta: "Download for Mac", href: DOWNLOAD },
  { id: "codex", label: "Codex", icon: mark("/providers/openai.svg"), words: "Codex", cta: "Download for Mac", href: DOWNLOAD },
  { id: "browser", label: "Browser", icon: <Browser className="size-full" />, words: "the browser", cta: "Open in browser", href: WEB },
  { id: "phone", label: "Phone", icon: <DeviceMobile className="size-full" />, words: "your phone", cta: "Open in browser", href: WEB },
];

// The people's colours, for the @mentions in the sample prompts.
const PEOPLE: Record<string, string> = {
  "@aigerim": "oklch(0.7 0.17 35)",
  "@bek": "oklch(0.78 0.13 165)",
  "@dana": "oklch(0.68 0.17 260)",
  "@plural": "var(--foreground)",
};

/** A square icon tile set in the text, sized by the line. */
function InlineTile({ children }: { children: React.ReactNode }) {
  return (
    <span className="raised-dark mx-[.06em] inline-grid size-[.84em] -translate-y-[.06em] place-items-center rounded-[.2em] p-[.15em] align-middle text-foreground">
      {children}
    </span>
  );
}

export default function Top() {
  const [surfaceId, setSurfaceId] = useState("mac");
  const surface = SURFACES.find((s) => s.id === surfaceId)!;

  return (
    <>
      <Header surfaces={SURFACES} surface={surfaceId} onSurface={setSurfaceId} />
      <section id="top" className="relative isolate overflow-hidden">
        <FlickeringGrid
          aria-hidden="true"
          squareSize={3}
          gridGap={8}
          flickerChance={0.2}
          maxOpacity={0.18}
          color="rgb(255,255,255)"
          className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_30%,black,transparent)]"
        />

        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 pb-14 pt-20 text-center sm:px-6 md:pt-24">
          {/* The crew, hanging around the headline. */}
          <div aria-hidden="true" className="pointer-events-none absolute left-[3%] top-[300px] hidden items-end gap-3 xl:flex">
            <PixelPerson color={C.alia} size={58} bob />
            <PixelPerson color={C.bek} size={44} bob delay={0.6} />
            <Sparkle className="mb-16 -ml-1" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute right-[3%] top-[320px] hidden items-end gap-3 xl:flex">
            <Sparkle className="mb-20" color={C.cleo} />
            <PixelPerson color={C.cleo} size={50} bob delay={0.3} />
            <PixelPerson color={C.host} size={38} bob delay={0.9} />
          </div>
          <h1 className="caps relative text-[2rem] sm:text-[2.6rem] md:text-[3rem]">
            One workspace for your team
            <br />
            <span className="tone-2">
              &amp; its agents in{" "}
              <span key={surface.id} className="surface-in inline-block text-foreground">
                <InlineTile>{surface.icon}</InlineTile> {surface.words}
              </span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/75 text-pretty">
            Organizations, channels and shared rooms. Your agent runs on your computer; your team sees the room, pulls what it learned and
            sends you work.
          </p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={surface.href} className="raised raised-light inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-6 font-semibold no-underline">
              <LogoTile size={22} /> {surface.cta}
            </a>
            <a href="#features" className="raised raised-dark inline-flex h-12 items-center justify-center rounded-full px-6 font-semibold no-underline">
              How does it work?
            </a>
          </div>
        </div>

        <Spotlight />
      </section>
    </>
  );
}

/** What v2 adds, one card at a time, its neighbours turned away at the sides. */
function Spotlight() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = SLIDES.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(1), 7000);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  return (
    <div id="rooms" className="relative scroll-mt-32 overflow-x-clip pb-20" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div role="tablist" aria-label="What is new in Plural" className="mx-auto flex max-w-full gap-1.5 overflow-x-auto px-4 pb-2 pt-1 sm:justify-center">
        {SLIDES.map((s, k) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={`flex shrink-0 items-center gap-2 rounded-2xl py-1.5 pl-1.5 pr-3.5 text-[15px] transition-colors ${k === i ? "raised-dark text-foreground" : "border border-transparent text-muted hover:text-foreground"}`}
          >
            <span className="size-7 overflow-hidden rounded-full border border-border">
              <img src={s.image} alt="" className="h-full w-full scale-[2.4] object-cover object-left-top" />
            </span>
            {s.tab}
            {s.isNew && <span className="sticker text-[11px]">New</span>}
          </button>
        ))}
      </div>

      <div className="relative mx-auto mt-6 h-[560px] max-w-[1500px] [perspective:1600px] sm:h-[470px]">
        {SLIDES.map((s, k) => {
          let off = k - i;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const far = Math.abs(off) > 1;
          return (
            <article
              key={s.id}
              aria-hidden={off !== 0}
              onClick={() => off !== 0 && setI(k)}
              className={`absolute left-1/2 top-0 h-full w-[min(1060px,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-border bg-surface transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${off === 0 ? "lit-rim z-20" : "z-10 cursor-pointer"}`}
              style={{
                transform: `translateX(calc(-50% + ${off * 84}%)) rotateY(${off * -16}deg) scale(${off === 0 ? 1 : 0.88})`,
                opacity: far ? 0 : off === 0 ? 1 : 0.4,
                pointerEvents: far ? "none" : undefined,
              }}
            >
              <div className="grid h-full sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <div className="flex flex-col gap-4 p-6 sm:p-9">
                  <h2 className="text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-[2.1rem]">{s.title}</h2>
                  <p className="text-[15px] leading-relaxed text-muted text-pretty">
                    <span className="font-medium" style={{ color: PEOPLE[s.prompt.who] }}>{s.prompt.who}</span> {s.prompt.text}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2.5 pt-4">
                    <a href={DOWNLOAD} tabIndex={off === 0 ? 0 : -1} className="raised raised-light inline-flex h-11 items-center gap-2 rounded-full px-4 font-semibold no-underline">
                      <LogoTile size={20} /> {s.primary}
                    </a>
                    <a href="#features" tabIndex={off === 0 ? 0 : -1} className="raised raised-dark inline-flex h-11 items-center rounded-full px-4 font-medium no-underline">{s.secondary}</a>
                  </div>
                </div>
                <div className="relative min-h-0 overflow-hidden px-6 pb-6 sm:px-0 sm:pb-0 sm:pt-9">
                  <Frame title="Plural" className="h-full sm:rounded-r-none sm:border-r-0">
                    <img src={s.image} alt={`${s.tab} in the Plural desktop app`} className="h-full w-full object-cover object-left-top" loading={off === 0 ? "eager" : "lazy"} />
                  </Frame>
                </div>
              </div>
            </article>
          );
        })}
        <button onClick={() => go(-1)} aria-label="Previous" className="raised raised-dark absolute left-[max(.5rem,calc(50%-min(530px,50vw-1rem)-1.5rem))] top-1/2 z-30 hidden size-12 -translate-y-1/2 place-items-center rounded-full sm:grid">
          <ArrowLeft size={18} />
        </button>
        <button onClick={() => go(1)} aria-label="Next" className="raised raised-dark absolute right-[max(.5rem,calc(50%-min(530px,50vw-1rem)-1.5rem))] top-1/2 z-30 hidden size-12 -translate-y-1/2 place-items-center rounded-full sm:grid">
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
