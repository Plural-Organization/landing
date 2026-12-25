"use client";

import DatamoshCard from "@/components/fx/datamosh/card";
import PixelThresholdCard from "@/components/fx/pixel-threshold/card";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import LogoMark from "@/components/LogoMark";
import { ArrowsHorizontal, Earth, Events, Icon, Laptop, type LimeIcon, Locked, Mobile } from "@/components/lime/icon";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/lime/ui/accordion";
import { buttonVariants } from "@/components/lime/ui/button";
import { List, ListItem } from "@/components/lime/ui/list";
import { Message } from "@/components/lime/ai/message";
import { ToolCall } from "@/components/lime/ai/tool-call";
import { Avatar } from "@/components/lime/ui/avatar";
import { Badge } from "@/components/lime/ui/badge";
import { useI18n } from "@/i18n/context";
import MultiplayerHero from "./Multiplayer";
import { AGENT_HREFS, DOCS, DOWNLOAD, PRODUCT_HREFS, REPO, UPDATES, USE_CASES, WEB } from "./links";
import { DownloadButton } from "./DownloadButton";
import { type Provider, ProviderMark } from "./ProviderMark";
import Dither from "./Dither";
import { PixelPerson, Sparkle } from "./Pixel";
import Workspace from "./Workspace";
import { cn } from "@/lib/lime/utils";
import { Words } from "./Ambient";

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";
type Line2 = { title: string; text: string };

/** A section title and one line under it, centred over what follows. */
function Heading({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
      <h2 id={id} className="text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl"><Words text={title} /></h2>
      <p className="text-base text-fg-2 text-pretty">{children}</p>
    </div>
  );
}

// Which hero leads the page: "Multiplayer for coding agents." by default, or the plain Lime one with
// NEXT_PUBLIC_HERO=lime.
const HERO = process.env.NEXT_PUBLIC_HERO ?? "multiplayer";

export function Hero() {
  const { t, href } = useI18n();
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "end start"] });
  const land = useTransform(scrollYProgress, [0, 1], ["-60px", "60px"]);
  const left = useTransform(scrollYProgress, [0, 1], ["80px", "-120px"]);
  const right = useTransform(scrollYProgress, [0, 1], ["120px", "-80px"]);
  const win = useTransform(scrollYProgress, [0, 1], ["30px", "-30px"]);
  return (
    <section id="top" aria-labelledby="hero-title" className={HERO === "multiplayer" ? "scroll-mt-16" : "scroll-mt-16 pt-12 sm:pt-16"}>
      {HERO === "multiplayer" ? <MultiplayerHero /> : <div className={`${wrap} flex flex-col items-center gap-6 text-center`}>
        <h1 id="hero-title" className="max-w-2xl text-3xl leading-tight font-semibold tracking-tight text-balance">
          <Words text={t.hero.title} load />
        </h1>
        <p className="lead-in max-w-xl text-base text-fg-2 text-pretty">
          {t.hero.text}
        </p>
        <div className="lead-in flex w-full flex-col gap-3 sm:w-auto sm:flex-row" style={{ "--d": ".5s" } as React.CSSProperties}>
          <DownloadButton label={t.hero.download} />
          <a href={WEB} className={buttonVariants({ variant: "secondary", size: "lg" })}>{t.hero.browser}</a>
        </div>
        <a href={href(DOWNLOAD)} className="text-sm text-fg-2 underline-offset-4 hover:text-fg hover:underline">{t.download.all}</a>
      </div>}
      <div id="workspace" className={`${wrap} lead-in mt-12 scroll-mt-20`} style={{ "--d": ".65s" } as React.CSSProperties}>
        <div ref={stage} className="shot-stage relative isolate overflow-hidden rounded-sheet border border-line bg-surface p-3 sm:p-6">
          <motion.div style={{ "--py": win } as never} className="plx translate-y-(--py)">
            <Workspace />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const MODELS: { name: string; logo: Provider }[] = [
  { name: "Claude Code", logo: "claude" },
  { name: "Codex", logo: "openai" },
  { name: "Gemini", logo: "gemini" },
  { name: "DeepSeek", logo: "deepseek" },
  { name: "OpenRouter", logo: "openrouter" },
  { name: "Ollama", logo: "ollama" },
];

export function Agents() {
  const { t } = useI18n();
  const chips: { name: string; logo?: Provider }[] = [{ name: t.agents.plural }, ...MODELS];
  // Each row holds the list twice so it is always wider than the screen; the second row is the seamless copy.
  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className="marquee__row">
      {[0, 1].flatMap((n) => chips.map((m) => (
        <li key={`${n}-${m.name}`} aria-hidden={n === 1 || undefined} className="flex shrink-0 items-center gap-2 rounded-control border border-line bg-page px-4 py-2 text-base font-medium text-fg shadow-card">
          {m.logo ? <ProviderMark id={m.logo} className="size-5" /> : <LogoMark size={20} />}
          {m.name}
        </li>
      )))}
    </ul>
  );
  return (
    <section id="agents" aria-labelledby="agents-title" className="scroll-mt-20 py-16">
      <h2 id="agents-title" className={`${wrap} text-center text-lg font-semibold text-fg`}><Words text={t.agents.title} /></h2>
      <div className="marquee mt-8">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

// Small scenes for the feature list, drawn with the same parts as the app instead of screenshots.
// They are illustrations: hidden from screen readers, since the text under each one says the same.
// The card is at its narrowest between lg and xl: there the room names need the badge's space.
const BADGE = "lg:max-xl:hidden";

function RoomsScene() {
  const { t } = useI18n();
  const [a, b, c] = t.scenes.rooms;
  return (
    <List variant="grouped" className="[&_.truncate]:overflow-visible [&_.truncate]:whitespace-normal">
      <ListItem leading={<Avatar name="Aigerim Sadykova" size="sm" />} title={a!.title} description={a!.description} trailing={<Badge variant="accent" className={BADGE}>{t.scenes.shared}</Badge>} />
      <ListItem leading={<Avatar name="Bek Omarov" size="sm" />} title={b!.title} description={b!.description} trailing={<Badge className={BADGE}>{t.scenes.shared}</Badge>} />
      <ListItem leading={<Avatar name="Dana Li" size="sm" />} title={c!.title} description={c!.description} trailing={<Badge variant="outline" className={BADGE}>{t.scenes.private}</Badge>} />
    </List>
  );
}

function HandoffScene() {
  const { t } = useI18n();
  const x = t.scenes.handoff;
  return (
    <>
      <Message from="user">{x.ask}</Message>
      <ToolCall status="done" label={x.took} detail={x.tookDetail} />
      <ToolCall status="done" label={x.report} detail={x.reportDetail} />
    </>
  );
}

function ContextScene() {
  const { t } = useI18n();
  const x = t.scenes.context;
  return (
    <>
      <Message from="user">{x.ask}</Message>
      <ToolCall status="done" label={x.searched} detail={x.detail} />
      <Message name={t.agents.plural}>{x.reply}</Message>
    </>
  );
}

/** The three steps of a write waiting for the host. */
function ApproveScene() {
  const { t } = useI18n();
  const x = t.scenes.approve;
  return (
    <>
      <ToolCall status="done" label={x.wrote} detail={x.wroteDetail} />
      <ToolCall status="done" label={x.ran} detail={x.ranDetail} />
      <ToolCall status="running" label={x.waiting} detail={x.waitingDetail} />
    </>
  );
}

const SCENES = [<HandoffScene key="handoff" />, <ContextScene key="context" />, <RoomsScene key="rooms" />, <ApproveScene key="approve" />];
const SURFACE_ICONS = [Laptop, Earth, Mobile];

// The feature bento: tasks and reading by chapter on top, then three narrow cards over two wide ones, on a six-column grid. Each card is a quiet panel with
// its idea drawn inside it: a ringed mark, a list from the app, or a small window of the app cut off at the corner.
const BENTO = "rise spot relative isolate flex min-w-0 flex-col overflow-hidden rounded-sheet border border-line bg-surface p-6 text-fg shadow-card";

/** A channel's tasks, as the app lays them out: three columns, and whose agent is on what. */
function BoardScene() {
  const { t } = useI18n();
  return (
    <div aria-hidden="true" className="grid gap-3 sm:grid-cols-3">
      {t.features.tasks.columns.map((col, k) => (
        <div key={col.title} className={cn("flex flex-col gap-2 rounded-panel bg-surface-2 p-2.5", k !== 1 && "max-sm:hidden")}>
          <p className="px-1 text-xs font-semibold text-fg-2">{col.title}</p>
          {col.cards.map(([title, who]) => (
            <div key={title} className="flex min-h-20 flex-col justify-between gap-2 rounded-control border border-line bg-page p-3 shadow-card">
              <span className="text-sm leading-snug font-medium text-fg">{title}</span>
              {who && (
                <span className="flex items-center gap-2 text-xs text-fg-2">
                  <Avatar name={who} size="xs" />
                  {who.split(" ")[0]}
                  {k === 1 && <span className="ms-auto size-2 animate-pulse rounded-full bg-accent-line motion-reduce:animate-none" />}
                </span>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** A mark set in two rings, the bento's way of drawing an idea that has no screen. */
function Ringed({ icon, big = false }: { icon: LimeIcon; big?: boolean }) {
  return (
    <span aria-hidden="true" className={cn("ringed relative grid shrink-0 place-items-center rounded-full border border-line-strong text-fg", big ? "size-28" : "size-12")}>
      <Icon icon={icon} size={big ? 32 : 20} />
    </span>
  );
}

/** A piece of the app's window, running off the card's corner. */
function Pane({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative -me-6 -mb-6 mt-6 flex flex-col gap-2 rounded-ss-panel border-s border-t border-line bg-page p-4 pt-8", className)}>
      <span className="absolute start-3 top-3 flex gap-1"><i className="pane__dot" /><i className="pane__dot" /><i className="pane__dot" /></span>
      {children}
    </div>
  );
}

function Copy({ title, text, center = false }: { title: string; text: string; center?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-2", center && "items-center text-center")}>
      <h3 className="text-lg font-semibold tracking-tight text-balance">{title}</h3>
      <p className="text-base text-fg-2 text-pretty">{text}</p>
    </div>
  );
}

export function Features() {
  const { t, href } = useI18n();
  const [handoff, context, rooms, machines] = t.features.items as [Line2, Line2, Line2, Line2];
  return (
    <section id="features" aria-labelledby="features-title" className={`${wrap} scroll-mt-20 py-16 sm:py-24`}>
      <Heading id="features-title" title={t.features.title}>
        {t.features.text}
      </Heading>
      <div className="mt-12 grid grid-cols-6 gap-3">
        {/* Tasks: the board, the widest card of all. */}
        <article className={cn(BENTO, "col-span-full justify-between gap-8 lg:col-span-4")}>
          <BoardScene />
          <div className="flex flex-col items-start gap-3">
            <Copy title={t.features.tasks.title} text={t.features.tasks.text} />
            <a href={href(PRODUCT_HREFS[0]!)} className={buttonVariants({ variant: "secondary", size: "sm" })}>{t.features.tasks.link}</a>
          </div>
        </article>
        {/* Reading by chapter: forty files as a short list of parts. */}
        <article className={cn(BENTO, "col-span-full justify-between gap-8 lg:col-span-2")}>
          <ol aria-hidden="true" className="bento__scene flex flex-col">
            {t.features.chapters.list.map(([name, files], k) => (
              <li key={name} className={cn("flex items-center gap-3 border-b border-line px-1 py-2.5 text-sm last:border-b-0", k > 1 && "text-fg-3")}>
                <span className={cn("w-4 font-semibold tabular-nums", k < 2 ? "text-accent-line" : "text-fg-3")}>{k < 2 ? k + 1 : ""}</span>
                <span className="flex-1 font-medium">{name}</span>
                <span className="text-xs">{files}</span>
              </li>
            ))}
          </ol>
          <Copy title={t.features.chapters.title} text={t.features.chapters.text} />
        </article>
        {/* Rooms: the app's own list of shared rooms. */}
        <article className={cn(BENTO, "col-span-full gap-6 sm:col-span-3 lg:col-span-2")}>
          <div aria-hidden="true" className="bento__scene"><RoomsScene /></div>
          <Copy title={rooms.title} text={rooms.text} />
        </article>
        {/* Your machines: a ringed lock and the write that waits for its owner. */}
        <article className={cn(BENTO, "col-span-full items-center gap-6 sm:col-span-3 lg:col-span-2")}>
          <Ringed icon={Locked} big />
          <Copy title={machines.title} text={machines.text} center />
          <div aria-hidden="true" className="bento__scene mt-auto flex w-full flex-col gap-2 text-start"><ApproveScene /></div>
        </article>
        {/* Context: a question answered from the team's pages. */}
        <article className={cn(BENTO, "col-span-full gap-6 lg:col-span-2")}>
          <div aria-hidden="true" className="bento__scene flex flex-col gap-2"><ContextScene /></div>
          <Copy title={context.title} text={context.text} />
        </article>
        {/* Handoff: the copy on the left, the room where it happens running off the right corner. */}
        <article className={cn(BENTO, "col-span-full lg:col-span-3")}>
          <div className="grid h-full gap-x-6 sm:grid-cols-2">
            <div className="flex flex-col justify-between gap-10">
              <Ringed icon={ArrowsHorizontal} />
              <Copy title={handoff.title} text={handoff.text} />
            </div>
            <Pane><HandoffScene /></Pane>
          </div>
        </article>
        {/* Surfaces: three ways in, strung on one line down the middle. */}
        <article id="surfaces" className={cn(BENTO, "col-span-full scroll-mt-20 lg:col-span-3")}>
          <div className="grid h-full gap-x-6 sm:grid-cols-2">
            <div className="flex flex-col justify-between gap-10">
              <Ringed icon={Events} />
              <Copy title={t.features.surfacesTitle} text={t.features.surfacesText} />
            </div>
            <ul className="spine relative mt-6 flex flex-col justify-center gap-6 py-4 sm:-my-6 sm:mt-0 sm:py-6">
              {t.features.surfaces.map((x, k) => (
                <li key={x.title} className={cn("relative flex items-center gap-2", k % 2 ? "ms-[calc(50%-1rem)]" : "w-[calc(50%+1rem)] flex-row-reverse")} title={x.text}>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line-strong bg-surface text-fg ring-4 ring-surface"><Icon icon={SURFACE_ICONS[k]!} size={16} /></span>
                  <span className="rounded-md border border-line bg-page px-2 py-1 text-xs font-medium whitespace-nowrap text-fg shadow-card">{x.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}


export function HowItWorks() {
  const { t } = useI18n();
  return (
    <section id="how" aria-labelledby="how-title" className={`${wrap} scroll-mt-20 py-16 sm:py-24`}>
      {/* The heading rides on a falling field of navy tiles (Datamosh), washed into the page below. */}
      <div className="how-banner rise relative isolate overflow-hidden rounded-sheet border border-line">
        <div aria-hidden="true" className="how-banner__art absolute inset-0 -z-10"><DatamoshCard /></div>
        <div className="flex aspect-[1344/460] min-h-64 w-full flex-col items-center justify-end gap-3 px-6 pb-10 text-center">
          <h2 id="how-title" className="max-w-2xl text-2xl leading-tight font-semibold tracking-tight text-balance text-fg sm:text-3xl"><Words text={t.how.title} /></h2>
          <p className="max-w-xl text-base text-pretty text-fg-2">{t.how.text}</p>
        </div>
      </div>
      <ol className="mt-3 grid gap-3 lg:grid-cols-3">
        {t.how.steps.map((s, k) => (
          <li key={s.title} className="rise spot relative isolate flex flex-col gap-3 overflow-hidden rounded-sheet border border-line bg-surface p-6 shadow-card">
            <span aria-hidden="true" className="how-step__num">0{k + 1}</span>
            <h3 className="mt-6 text-lg font-semibold text-fg">{s.title}</h3>
            <p className="text-base text-fg-2 text-pretty">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Faq() {
  const { t } = useI18n();
  return (
    <section id="faq" aria-labelledby="faq-title" className={`${wrap} scroll-mt-20 py-16 sm:py-24`}>
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="flex flex-col gap-2">
          <h2 id="faq-title" className="text-2xl leading-tight font-semibold tracking-tight"><Words text={t.faq.title} /></h2>
          <p className="text-base text-fg-2">
            {t.faq.more} <a href={DOCS} className="text-fg underline underline-offset-4">{t.faq.docs}</a>.
          </p>
          <div aria-hidden="true" className="mt-8 hidden items-end gap-3 md:flex">
            <PixelPerson tone="ink" size={52} bob />
            <span className="bubble mb-14">?</span>
            <PixelPerson tone="lime" size={40} bob delay={0.4} />
            <span className="bubble bubble--ink mb-10">!</span>
          </div>
        </div>
        <Accordion>
          {t.faq.items.map((f) => (
            <AccordionItem key={f.q}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function Closing({ title, text }: { title?: string; text?: string }) {
  const { t } = useI18n();
  return (
    <section aria-labelledby="closing-title" className={`${wrap} py-16`}>
      {/* One card in two halves: the words and the buttons, and the poster running to the card's own edge. */}
      <div className="rise grid overflow-hidden rounded-sheet border border-line bg-surface shadow-card lg:grid-cols-2">
        <div className="flex flex-col items-start justify-center gap-6 p-8 sm:p-12">
          <h2 id="closing-title" className="max-w-md text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
            <Words text={title ?? t.closing.title} />
          </h2>
          <p className="max-w-md text-base text-fg-2">{text ?? t.closing.text}</p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <DownloadButton label={t.hero.download} />
            <a href={WEB} className={buttonVariants({ variant: "outline", size: "lg" })}>{t.hero.browser}</a>
          </div>
        </div>
        <div aria-hidden="true" className="relative aspect-[1344/620] max-lg:order-first lg:aspect-auto lg:min-h-80"><div className="absolute inset-0"><PixelThresholdCard /></div></div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t, href } = useI18n();
  const f = t.footer;
  const columns = [
    {
      title: f.product,
      links: [
        ...t.nav.productItems.map((l, k) => ({ label: l.label, href: href(PRODUCT_HREFS[k]!) })),
        { label: t.nav.useCases, href: href(USE_CASES) },
        { label: t.nav.pricing, href: href("/pricing") },
        { label: t.nav.download, href: href(DOWNLOAD) },
      ],
    },
    { title: f.agents, links: t.nav.agentItems.map((l, k) => ({ label: l.label, href: href(AGENT_HREFS[k]!) })) },
    { title: f.resources, links: [{ label: t.nav.docs, href: DOCS }, { label: t.nav.updates, href: href(UPDATES) }, { label: t.nav.github, href: REPO }] },
    { title: f.legal, links: [{ label: f.privacy, href: "/privacy" }, { label: f.terms, href: "/terms" }, { label: f.license, href: `${REPO}/blob/main/LICENSE` }] },
  ];
  return (
    <footer className="border-t border-line">
      <div className={`${wrap} grid grid-cols-2 gap-x-4 gap-y-8 py-12 lg:grid-cols-6`}>
        <div className="col-span-2 flex flex-col gap-3">
          <a href={href("/")} className="flex items-center gap-2 text-lg font-semibold tracking-tight text-fg no-underline">
            <LogoMark size={24} />
            plural
          </a>
          <p className="max-w-xs text-sm text-fg-2">{f.tagline}</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-fg">{col.title}</p>
            <ul className="flex flex-col gap-1">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="inline-flex min-h-8 items-center text-sm text-fg-2 no-underline hover:text-fg">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
