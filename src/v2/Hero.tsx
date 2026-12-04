"use client";

import { Button, Card, Chip, Tabs } from "@heroui/react";
import { AppleLogo, ArrowLeft, ArrowRight, Browser, DeviceMobile } from "@phosphor-icons/react";
import { type ReactNode, useCallback, useEffect, useState } from "react";
import ButtonLink from "../components/ButtonLink";
import Frame from "../components/Frame";
import { BorderBeam } from "../components/magicui/border-beam";
import { FlickeringGrid } from "../components/magicui/flickering-grid";
import { DOWNLOAD, SLIDES, WEB } from "./content";

type Surface = { id: string; label: string; icon: ReactNode; words: string; cta: string; href: string };

const logo = (src: string) => <img src={src} alt="" className="size-full object-contain invert" />;

// Where people work with Plural. The tab picks the end of the headline and the first button.
const SURFACES: Surface[] = [
  { id: "mac", label: "Mac", icon: <AppleLogo weight="fill" className="size-full" />, words: "on your Mac.", cta: "Download for Mac", href: DOWNLOAD },
  { id: "claude", label: "Claude Code", icon: logo("/providers/claude.svg"), words: "in Claude Code.", cta: "Download for Mac", href: DOWNLOAD },
  { id: "codex", label: "Codex", icon: <img src="/providers/openai.svg" alt="" className="size-full object-contain invert" />, words: "in Codex.", cta: "Download for Mac", href: DOWNLOAD },
  { id: "browser", label: "Browser", icon: <Browser className="size-full" />, words: "in the browser.", cta: "Open in browser", href: WEB },
  { id: "phone", label: "Phone", icon: <DeviceMobile className="size-full" />, words: "from your phone.", cta: "Open in browser", href: WEB },
];

// The people's colours, for the @mentions in the sample prompts.
const PEOPLE: Record<string, string> = {
  "@aigerim": "oklch(0.7 0.17 35)",
  "@bek": "oklch(0.78 0.13 165)",
  "@dana": "oklch(0.68 0.17 260)",
  "@plural": "var(--foreground)",
};

export default function Hero() {
  const [surfaceId, setSurfaceId] = useState("mac");
  const surface = SURFACES.find((s) => s.id === surfaceId)!;

  return (
    <section id="top" className="relative isolate -mt-[76px] overflow-hidden pt-[76px]">
      <FlickeringGrid
        aria-hidden="true"
        squareSize={3}
        gridGap={7}
        flickerChance={0.25}
        maxOpacity={0.22}
        color="rgb(255,255,255)"
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_35%,black,transparent)]"
      />
      <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto flex min-h-[78dvh] w-full max-w-6xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <Tabs variant="secondary" selectedKey={surfaceId} onSelectionChange={(k) => setSurfaceId(String(k))} className="w-fit max-w-full">
          <Tabs.ListContainer className="max-w-full overflow-x-auto">
            <Tabs.List aria-label="Where you use Plural">
              {SURFACES.map((s) => (
                <Tabs.Tab key={s.id} id={s.id} className="gap-2 whitespace-nowrap px-3 text-sm">
                  <span className="inline-block size-4 text-foreground">{s.icon}</span>
                  {s.label}
                  <Tabs.Indicator />
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs.ListContainer>
        </Tabs>

        <h1 className="mt-10 text-[2.6rem] font-medium leading-[1.04] tracking-[-0.022em] sm:text-6xl md:text-[4.4rem]">
          One workspace for your team
          <br />
          <span className="tone-2">
            and its agents,{" "}
            <span key={surface.id} className="surface-in inline-flex items-baseline gap-[.22em] text-foreground">
              <span className="inline-grid size-[.78em] translate-y-[.1em] place-items-center rounded-[.2em] border border-border bg-surface-secondary p-[.14em]">
                {surface.icon}
              </span>
              {surface.words}
            </span>
          </span>
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-foreground/75 text-pretty">
          Organizations, channels and shared rooms. Your agent runs on your computer; your team sees the room, pulls what it learned and
          sends you work.
        </p>
        <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href={surface.href} size="lg" className="h-12 w-full px-7 text-base sm:w-auto">{surface.cta}</ButtonLink>
          <ButtonLink href="#features" variant="tertiary" size="lg" className="h-12 w-full px-7 text-base sm:w-auto">
            See what&apos;s new
            <ArrowRight size={17} />
          </ButtonLink>
        </div>
      </div>

      <Spotlight />
    </section>
  );
}

function Prompt({ who, text }: { who: string; text: string }) {
  return (
    <p className="text-[15px] leading-relaxed text-muted text-pretty">
      <span className="font-medium" style={{ color: PEOPLE[who] ?? "var(--foreground)" }}>{who}</span> {text}
    </p>
  );
}

/** What v2 adds, one card at a time, with its neighbours dimmed at the sides. */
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
    <div id="rooms" className="relative scroll-mt-24 overflow-x-clip pb-20" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <Tabs variant="secondary" selectedKey={SLIDES[i]!.id} onSelectionChange={(k) => setI(SLIDES.findIndex((s) => s.id === k))} className="mx-auto w-fit max-w-full px-4">
        <Tabs.ListContainer className="max-w-full overflow-x-auto">
          <Tabs.List aria-label="What is new in Plural">
            {SLIDES.map((s) => (
              <Tabs.Tab key={s.id} id={s.id} className="gap-2 whitespace-nowrap px-3 text-sm">
                {s.tab}
                {s.isNew && <Chip size="sm" variant="soft" color="accent">New</Chip>}
                <Tabs.Indicator />
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs.ListContainer>
      </Tabs>

      <div className="relative mx-auto mt-8 h-[560px] max-w-[1400px] [perspective:1600px] sm:h-[460px]">
        {SLIDES.map((s, k) => {
          let off = k - i;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const far = Math.abs(off) > 1;
          return (
            <Card
              key={s.id}
              aria-hidden={off !== 0}
              onClick={() => off !== 0 && setI(k)}
              className={`absolute left-1/2 top-0 h-full w-[min(1040px,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-border bg-surface p-0 shadow-none transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${off === 0 ? "z-20 shadow-[0_30px_80px_-30px_rgb(0_0_0/.9)]" : "z-10 cursor-pointer"}`}
              style={{
                transform: `translateX(calc(-50% + ${off * 82}%)) rotateY(${off * -12}deg) scale(${off === 0 ? 1 : 0.9})`,
                opacity: far ? 0 : off === 0 ? 1 : 0.35,
                pointerEvents: far ? "none" : undefined,
              }}
            >
              {off === 0 && <BorderBeam size={220} duration={9} colorFrom="oklch(0.7 0.17 35)" colorTo="oklch(0.68 0.17 260)" />}
              <div className="grid h-full sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <div className="flex flex-col gap-4 p-6 sm:p-8">
                  <Card.Title className="text-2xl font-medium tracking-tight sm:text-[1.75rem]">{s.title}</Card.Title>
                  <Prompt who={s.prompt.who} text={s.prompt.text} />
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    <ButtonLink href={DOWNLOAD} tabIndex={off === 0 ? 0 : -1}>{s.primary}</ButtonLink>
                    <ButtonLink href="#features" variant="tertiary" tabIndex={off === 0 ? 0 : -1}>{s.secondary}</ButtonLink>
                  </div>
                </div>
                <div className="relative min-h-0 overflow-hidden px-6 pb-6 sm:px-0 sm:pb-0 sm:pt-8">
                  <Frame title="Plural" className="h-full sm:rounded-r-none sm:border-r-0">
                    <img src={s.image} alt={`${s.tab} in the Plural desktop app`} className="h-full w-full object-cover object-left-top" loading={off === 0 ? "eager" : "lazy"} />
                  </Frame>
                </div>
              </div>
            </Card>
          );
        })}
        <Button isIconOnly variant="tertiary" aria-label="Previous" onPress={() => go(-1)} className="absolute left-[max(.5rem,calc(50%-min(520px,50vw-1rem)-1.25rem))] top-1/2 z-30 hidden -translate-y-1/2 rounded-full sm:inline-flex">
          <ArrowLeft size={18} />
        </Button>
        <Button isIconOnly variant="tertiary" aria-label="Next" onPress={() => go(1)} className="absolute right-[max(.5rem,calc(50%-min(520px,50vw-1rem)-1.25rem))] top-1/2 z-30 hidden -translate-y-1/2 rounded-full sm:inline-flex">
          <ArrowRight size={18} />
        </Button>
      </div>
    </div>
  );
}
