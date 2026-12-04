"use client";

import { ArrowLeft, ArrowRight, Browser, DeviceMobile, Laptop } from "@phosphor-icons/react";
import { type ReactNode, useCallback, useEffect, useState } from "react";
import { DOWNLOAD, SLIDES, WEB } from "./content";
import GlyphField from "./GlyphField";
import LogoMark from "../components/LogoMark";
import { LogoTile } from "./Nav";

type Surface = { id: string; label: string; pre: string; name: string; tile: ReactNode; tileBg: string; cta: string; href: string };

const img = (src: string) => <img src={src} alt="" className="h-[62%] w-[62%] object-contain" />;

const SURFACES: Surface[] = [
  { id: "desktop", label: "Desktop", pre: "ON", name: "YOUR MAC", tile: <Laptop weight="bold" className="h-[62%] w-[62%]" />, tileBg: "oklch(0.3 0.01 250)", cta: "Download for Mac", href: DOWNLOAD },
  { id: "claude", label: "Claude Code", pre: "IN", name: "CLAUDE CODE", tile: img("/providers/claude.svg"), tileBg: "oklch(0.68 0.13 45)", cta: "Download for Mac", href: DOWNLOAD },
  { id: "codex", label: "Codex", pre: "IN", name: "CODEX", tile: img("/providers/openai.svg"), tileBg: "oklch(0.96 0 0)", cta: "Download for Mac", href: DOWNLOAD },
  { id: "web", label: "Browser", pre: "IN", name: "THE BROWSER", tile: <Browser weight="bold" className="h-[62%] w-[62%]" />, tileBg: "oklch(0.55 0.15 255)", cta: "Open in browser", href: WEB },
  { id: "phone", label: "Phone", pre: "ON", name: "YOUR PHONE", tile: <DeviceMobile weight="bold" className="h-[62%] w-[62%]" />, tileBg: "oklch(0.55 0.17 300)", cta: "Open in browser", href: WEB },
];

function Tile({ children, bg }: { children: ReactNode; bg: string }) {
  return (
    <span
      className="mx-[.08em] inline-grid size-[.86em] -translate-y-[.04em] place-items-center rounded-[.2em] align-middle text-white shadow-[inset_0_1px_0_rgb(255_255_255/.35),inset_0_-3px_0_rgb(0_0_0/.25),0_6px_18px_-6px_rgb(0_0_0/.8)]"
      style={{ background: bg }}
    >
      {children}
    </span>
  );
}

export default function Hero() {
  const [surface, setSurface] = useState(SURFACES[0]!);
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
    <section id="top" className="relative">
      {/* Where you use it: switches the second line of the headline. */}
      <div className="relative z-10 border-b border-line">
        <div className="fade-edges mx-auto flex max-w-[1440px] justify-start gap-1 overflow-x-auto px-4 md:justify-center" role="tablist" aria-label="Where you use Plural">
          {SURFACES.map((s) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={s.id === surface.id}
              onClick={() => setSurface(s)}
              className={`relative flex shrink-0 items-center gap-2 px-4 py-3.5 text-[15px] transition-colors ${s.id === surface.id ? "text-ink" : "text-mute hover:text-ink"}`}
            >
              <span className="grid size-5 place-items-center rounded-[5px] text-white" style={{ background: s.tileBg }}>
                <span className="grid size-3.5 place-items-center">{s.tile}</span>
              </span>
              {s.label}
              {s.id === surface.id && <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-ink" />}
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden">
        <GlyphField className="[mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
        <div className="relative mx-auto flex min-h-[min(78dvh,760px)] max-w-[1440px] flex-col items-center justify-center px-4 pb-16 pt-20 text-center">
          <a href="#rooms" className="chip mb-8 bg-panel/80 backdrop-blur">
            <span className="badge-new">NEW</span> <span className="hidden sm:inline">Plural Workspaces:</span> organizations, channels, shared rooms
          </a>
          <h1 className="display text-[clamp(2.4rem,6.2vw,5.8rem)]">
            <span className="block">
              ONE WORKSPACE FOR <span className="text-lime">TEAMS &amp; AGENTS</span>
            </span>
            <span className="block" key={surface.id}>
              {surface.pre} <Tile bg={surface.tileBg}>{surface.tile}</Tile> {surface.name} WITH{" "}
              <Tile bg="var(--color-lime)">
                <LogoMark size={10} className="h-[74%] w-[74%] text-black" />
              </Tile>{" "}
              PLURAL
            </span>
          </h1>
          <p className="mt-7 max-w-[60ch] text-lg leading-relaxed text-mute">
            Your agent runs on your computer. Your team sees the room, pulls what it learned, and sends you work. Channels keep the context
            every agent reads.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={surface.href} className="btn btn-white h-14 px-7 text-base">
              <LogoTile size={22} /> {surface.cta}
            </a>
            <a href="#flows" className="btn btn-dark h-14 px-7 text-base">How does it work?</a>
          </div>
        </div>
      </div>

      {/* Spotlight carousel. */}
      <div id="rooms" className="relative scroll-mt-20 overflow-x-clip pb-24" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="fade-edges mx-auto flex max-w-[1440px] gap-2 overflow-x-auto px-4 pb-6 md:justify-center" role="tablist" aria-label="What is new">
          {SLIDES.map((s, k) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              className={`flex shrink-0 items-center gap-2.5 rounded-2xl py-2 pl-2 pr-4 text-[15px] transition-all ${k === i ? "plate text-ink" : "text-mute hover:text-ink"}`}
            >
              <span className="size-7 overflow-hidden rounded-full ring-1 ring-line">
                <img src={s.image} alt="" className="h-full w-full scale-[2.2] object-cover object-left-top" />
              </span>
              {s.tab}
              {s.isNew && <span className="badge-new">New</span>}
            </button>
          ))}
        </div>

        <div className="relative mx-auto h-[640px] max-w-[1600px] [perspective:1800px] md:h-[600px]">
          {SLIDES.map((s, k) => {
            let off = k - i;
            if (off > n / 2) off -= n;
            if (off < -n / 2) off += n;
            const abs = Math.abs(off);
            const hidden = abs > 1;
            return (
              <article
                key={s.id}
                aria-hidden={off !== 0}
                onClick={() => off !== 0 && setI(k)}
                className={`plate absolute left-1/2 top-0 h-full w-[min(1180px,92vw)] overflow-hidden rounded-[28px] transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${off === 0 ? "lit z-20" : "z-10 cursor-pointer"}`}
                style={{
                  transform: `translateX(calc(-50% + ${off * 78}%)) rotateY(${off * -14}deg) scale(${off === 0 ? 1 : 0.88})`,
                  opacity: hidden ? 0 : off === 0 ? 1 : 0.45,
                  pointerEvents: hidden ? "none" : undefined,
                  filter: off === 0 ? undefined : "saturate(.7) brightness(.7)",
                }}
              >
                <div className="grid h-full grid-cols-1 md:grid-cols-[0.85fr_1.15fr]">
                  <div className="flex flex-col p-7 md:p-11">
                    <h2 className="title text-[clamp(2rem,3.6vw,3.2rem)]">{s.title}</h2>
                    <p className="mt-6 max-w-[42ch] text-[17px] leading-relaxed text-mute">
                      <span className="mention">{s.prompt.who}</span> {s.prompt.text}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-3 pt-8">
                      <a href={DOWNLOAD} tabIndex={off === 0 ? 0 : -1} className="btn btn-lime">
                        <LogoTile size={20} /> {s.primary}
                      </a>
                      <a href="#flows" tabIndex={off === 0 ? 0 : -1} className="btn btn-dark">{s.secondary}</a>
                    </div>
                  </div>
                  <div className="relative hidden md:block">
                    <div className="absolute inset-y-8 left-0 right-[-12%] overflow-hidden rounded-l-2xl border border-line bg-black shadow-[0_30px_80px_-20px_rgb(0_0_0/.9)]">
                      <div className="flex h-8 items-center gap-1.5 border-b border-line bg-panel px-3">
                        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                        <span className="size-2.5 rounded-full bg-[#febc2e]" />
                        <span className="size-2.5 rounded-full bg-[#28c840]" />
                      </div>
                      <img src={s.image} alt={`${s.tab} in the Plural desktop app`} className="h-[calc(100%-2rem)] w-full object-cover object-left-top" loading={abs === 0 ? "eager" : "lazy"} />
                    </div>
                  </div>
                  <img src={s.image} alt="" className="mx-7 mb-7 rounded-xl border border-line md:hidden" />
                </div>
              </article>
            );
          })}
          <button onClick={() => go(-1)} aria-label="Previous" className="btn btn-dark absolute left-[max(1rem,calc(50%-min(590px,46vw)-1.75rem))] top-1/2 z-30 size-14 -translate-y-1/2 rounded-full p-0">
            <ArrowLeft size={20} />
          </button>
          <button onClick={() => go(1)} aria-label="Next" className="btn btn-dark absolute right-[max(1rem,calc(50%-min(590px,46vw)-1.75rem))] top-1/2 z-30 size-14 -translate-y-1/2 rounded-full p-0">
            <ArrowRight size={20} />
          </button>
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {SLIDES.map((s, k) => (
            <span key={s.id} className="h-1 w-8 overflow-hidden rounded-full bg-line">
              {k === i && <span key={`${i}-${paused}`} className={`block h-full bg-lime ${paused ? "w-full" : "animate-[grow_7s_linear_forwards]"}`} />}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
