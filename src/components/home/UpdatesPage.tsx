"use client";

import Image from "next/image";
import { Badge } from "@/components/lime/ui/badge";
import { buttonVariants } from "@/components/lime/ui/button";
import { CopyButton } from "@/components/lime/ui/copy-button";
import { type ChangeKind, dayOf, EARLIER, type Release, RELEASES } from "@/data/updates";
import Header from "./Header";
import { REPO } from "./links";
import { PixelPerson, Sparkle } from "./Pixel";
import { Footer } from "./Sections";
import { Y2KBackdrop } from "./Y2K";

// /updates on Lime: the release notes from src/data/updates.ts, newest first, with a table of contents
// that stays beside them on wide screens.

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const RELEASES_URL = `${REPO}/releases`;

const KINDS: { kind: ChangeKind; label: string; variant: "accent" | "neutral" | "success" }[] = [
  { kind: "new", label: "New", variant: "accent" },
  { kind: "improved", label: "Improved", variant: "neutral" },
  { kind: "fixed", label: "Fixed", variant: "success" },
];

const anchor = (version: string) => `v${version.replaceAll(".", "-")}`;

/** What `plural update` prints, line for line. */
function Terminal({ from, to }: { from: string; to: string }) {
  return (
    <figure className="overflow-hidden rounded-sheet bg-ink text-fg-inverse shadow-card">
      <figcaption className="flex items-center gap-2 border-b border-line-strong px-4 py-2 text-sm opacity-75">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-surface-3" />
          <span className="size-2.5 rounded-full bg-surface-3" />
          <span className="size-2.5 rounded-full bg-accent-line" />
        </span>
        plural update
      </figcaption>
      <pre aria-label="Output of plural update" className="overflow-x-auto p-5 font-mono text-sm leading-6">
        <span className="text-accent-wash">$</span> plural update{"\n"}
        updating plural {from} <span className="opacity-60">→</span> {to}{"\n"}
        <span className="opacity-60">&gt;</span> Downloading plural and plural-host{"\n"}
        <span className="opacity-60">&gt;</span> Starting the host once{"\n"}
        {"\n"}
        <span className="text-accent-wash">plural {to} is installed.</span> Start plural again to use it
      </pre>
    </figure>
  );
}

function Hero() {
  const latest = RELEASES[0]!;
  const previous = RELEASES[1]!;
  return (
    <section className="px-2 pt-2 sm:px-4">
      <div className="relative isolate overflow-hidden rounded-sheet border border-line">
        <Y2KBackdrop className="absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-5 rounded-sheet bg-page p-6 shadow-card sm:p-8">
            <a href={`#${anchor(latest.version)}`} className="no-underline">
              <Badge variant="accent">v{latest.version} · {latest.title}</Badge>
            </a>
            <h1 className="text-3xl leading-tight font-semibold tracking-tight text-balance">What&apos;s new in Plural</h1>
            <p className="text-lg text-fg-2 text-pretty">
              Every release, newest first: what changed for the host, the people they invite and the agent between them.
            </p>
            <div className="flex w-full items-center gap-2 rounded-field bg-surface py-2 ps-4 pe-2">
              <code className="min-w-0 flex-1 truncate font-mono text-sm text-fg">
                <span className="text-fg-3 select-none">$ </span>plural update
              </code>
              <CopyButton value="plural update" label="Copy plural update" size="sm" />
            </div>
          </div>
          <div className="hidden lg:block">
            <Terminal from={previous.version} to={latest.version} />
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute end-6 bottom-4 hidden items-end gap-2 xl:flex">
          <Sparkle className="mb-12" tone="ink" />
          <PixelPerson tone="ink" size={40} bob delay={0.3} />
        </div>
      </div>
    </section>
  );
}

function Shot({ shot }: { shot: NonNullable<Release["shot"]> }) {
  return (
    <figure className="overflow-hidden rounded-sheet border border-line bg-surface">
      <figcaption className="flex items-center gap-2 border-b border-line px-4 py-2 text-sm text-fg-2">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-surface-3" />
          <span className="size-2.5 rounded-full bg-surface-3" />
          <span className="size-2.5 rounded-full bg-surface-3" />
        </span>
        <span className="truncate">{shot.frame}</span>
      </figcaption>
      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(min-width: 1152px) 760px, 92vw" className="block h-auto w-full" />
    </figure>
  );
}

function Entry({ release, latest }: { release: Release; latest: boolean }) {
  const id = anchor(release.version);
  return (
    <article id={id} aria-labelledby={`${id}-title`} className="grid scroll-mt-24 gap-4 border-t border-line pt-10 md:grid-cols-4 md:gap-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:flex-col md:items-start">
        <a href={`#${id}`} className="font-mono text-base font-semibold text-fg no-underline">v{release.version}</a>
        <time dateTime={release.date} className="text-sm text-fg-2">{dayOf(release.date)}</time>
        {latest && <Badge variant="accent">Latest</Badge>}
      </div>
      <div className="flex min-w-0 flex-col gap-6 md:col-span-3">
        <div className="flex flex-col gap-2">
          <h2 id={`${id}-title`} className="text-2xl leading-tight font-semibold tracking-tight text-balance">{release.title}</h2>
          <p className="max-w-2xl text-base text-fg-2 text-pretty">{release.summary}</p>
        </div>
        {release.shot && <Shot shot={release.shot} />}
        {KINDS.filter(({ kind }) => (release.changes[kind] ?? []).length > 0).map(({ kind, label, variant }) => (
          <section key={kind} aria-label={label} className="flex flex-col gap-3">
            <Badge variant={variant} className="self-start">{label}</Badge>
            <ul className="flex flex-col gap-2">
              {(release.changes[kind] ?? []).map((line) => (
                <li key={line} className="relative ps-5 text-base text-fg text-pretty">
                  <span aria-hidden="true" className="absolute start-1 top-2.5 size-1.5 rounded-full bg-accent-line" />
                  {line}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}

function Contents() {
  return (
    <nav aria-label="Releases" className="hidden lg:block">
      <ol className="sticky top-24 flex flex-col gap-1">
        {RELEASES.map((r) => (
          <li key={r.version}>
            <a href={`#${anchor(r.version)}`} className="flex min-h-8 flex-col justify-center rounded-control px-3 py-1.5 text-sm text-fg-2 no-underline hover:bg-surface hover:text-fg">
              <span className="font-mono text-fg">v{r.version}</span>
              <span className="truncate">{r.title}</span>
            </a>
          </li>
        ))}
        <li>
          <a href="#earlier" className="flex min-h-8 items-center rounded-control px-3 py-1.5 text-sm text-fg-2 no-underline hover:bg-surface hover:text-fg">Earlier releases</a>
        </li>
      </ol>
    </nav>
  );
}

function Earlier() {
  return (
    <section id="earlier" aria-labelledby="earlier-title" className="grid scroll-mt-24 gap-4 border-t border-line pt-10 md:grid-cols-4 md:gap-8">
      <p className="font-mono text-base font-semibold text-fg">v0.1 – v0.2.18</p>
      <div className="flex flex-col gap-6 md:col-span-3">
        <h2 id="earlier-title" className="text-2xl leading-tight font-semibold tracking-tight">Earlier releases</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {EARLIER.map((item) => (
            <li key={item.version} className="flex flex-col gap-1 rounded-panel bg-surface p-4">
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-sm font-semibold text-fg">v{item.version}</span>
                <time dateTime={item.date} className="text-sm text-fg-2">{dayOf(item.date)}</time>
              </span>
              <span className="text-sm text-fg-2 text-pretty">{item.line}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function UpdatesPage() {
  return (
    <div className="min-h-dvh">
      <Header />
      <main>
        <Hero />
        <div className={`${wrap} grid gap-10 py-16 lg:grid-cols-5 lg:gap-12`}>
          <Contents />
          <div className="flex min-w-0 flex-col gap-12 lg:col-span-4">
            {RELEASES.map((r, k) => <Entry key={r.version} release={r} latest={k === 0} />)}
            <Earlier />
          </div>
        </div>
        <section className={`${wrap} pb-16`}>
          <div className="flex flex-col items-start gap-6 rounded-sheet bg-ink p-8 text-fg-inverse sm:p-12 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl leading-tight font-semibold tracking-tight">Every release, as it ships</h2>
              <p className="text-base opacity-75">Watch the repository for releases, or let plural tell you when one is out.</p>
            </div>
            <a href={RELEASES_URL} className="flex h-(--control-lg) items-center rounded-control bg-page px-5 text-base font-medium whitespace-nowrap text-fg no-underline shadow-card active:translate-y-px">
              All releases on GitHub
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
