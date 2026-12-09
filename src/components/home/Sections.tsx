"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import LogoMark from "@/components/LogoMark";
import { Earth, Icon, Laptop, Terminal } from "@/components/lime/icon";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/lime/ui/accordion";
import { buttonVariants } from "@/components/lime/ui/button";
import { CopyButton } from "@/components/lime/ui/copy-button";
import { List, ListItem } from "@/components/lime/ui/list";
import { Message } from "@/components/lime/ai/message";
import { ToolCall } from "@/components/lime/ai/tool-call";
import { Avatar } from "@/components/lime/ui/avatar";
import { Badge } from "@/components/lime/ui/badge";
import { useI18n } from "@/i18n/context";
import MultiplayerHero from "./Multiplayer";
import { AGENT_HREFS, DOCS, INSTALL, PRODUCT_HREFS, REPO, UPDATES, USE_CASES, WEB } from "./links";
import { useDownload } from "./useDownload";
import Dither from "./Dither";
import { PixelPerson, Sparkle } from "./Pixel";
import Workspace from "./Workspace";
import { cn } from "@/lib/lime/utils";
import { Words } from "./Ambient";

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";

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
  const { t } = useI18n();
  const download = useDownload();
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
          <a href={download} className={buttonVariants({ size: "lg" })}>{t.hero.download}</a>
          <a href={WEB} className={buttonVariants({ variant: "secondary", size: "lg" })}>{t.hero.browser}</a>
        </div>
      </div>}
      <div id="workspace" className={`${wrap} lead-in mt-12 scroll-mt-20`} style={{ "--d": ".65s" } as React.CSSProperties}>
        <div ref={stage} className="relative isolate overflow-hidden rounded-sheet border border-line px-3 pt-16 pb-3 sm:px-10 sm:pt-24 sm:pb-10">
          <motion.div aria-hidden="true" style={{ "--py": land } as never} className="plx translate-y-(--py) absolute -inset-y-16 inset-x-0 -z-10">
            <Dither />
          </motion.div>
          <motion.div aria-hidden="true" style={{ "--py": left } as never} className="plx translate-y-(--py) pointer-events-none absolute start-6 top-6 hidden items-end gap-2 md:flex">
            <PixelPerson tone="ink" size={52} bob />
            <PixelPerson tone="lime" size={40} bob delay={0.6} />
            <Sparkle className="mb-12" tone="ink" />
          </motion.div>
          <motion.div aria-hidden="true" style={{ "--py": right } as never} className="plx translate-y-(--py) pointer-events-none absolute end-6 top-6 hidden items-end gap-2 md:flex">
            <Sparkle className="mb-14" tone="olive" />
            <PixelPerson tone="olive" size={46} bob delay={0.3} />
            <PixelPerson tone="grey" size={36} bob delay={0.9} />
          </motion.div>
          <motion.div style={{ "--py": win } as never} className="plx translate-y-(--py)">
            <Workspace />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const MODELS = [
  { name: "Claude Code", logo: "/providers/claude.svg" },
  { name: "Codex", logo: "/providers/openai.svg" },
  { name: "Gemini", logo: "/providers/gemini.svg" },
  { name: "DeepSeek", logo: "/providers/deepseek.svg" },
  { name: "OpenRouter", logo: "/providers/openrouter.svg" },
  { name: "Ollama", logo: "/providers/ollama.svg" },
];

export function Agents() {
  const { t } = useI18n();
  const chips = [{ name: t.agents.plural, logo: "" }, ...MODELS];
  // Each row holds the list twice so it is always wider than the screen; the second row is the seamless copy.
  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className="marquee__row">
      {[0, 1].flatMap((n) => chips.map((m) => (
        <li key={`${n}-${m.name}`} aria-hidden={n === 1 || undefined} className="flex shrink-0 items-center gap-2 rounded-control border border-line bg-page px-4 py-2 text-base font-medium text-fg shadow-card">
          {m.logo ? <img src={m.logo} alt="" width={20} height={20} className="size-5" /> : <LogoMark size={20} />}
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
const SURFACE_ICONS = [Laptop, Earth, Terminal];

// The feature bento: two wide cards and two narrow ones, crossing over between the rows. The last one, approvals,
// is the ink card: it is the one promise about safety.
const CARD = [
  "spot feat feat--dots border-line bg-surface text-fg lg:col-span-4 lg:flex-row lg:items-center",
  "spot feat border-line bg-page text-fg lg:col-span-2",
  "spot feat border-line bg-page text-fg lg:col-span-2",
  "spot feat feat--ink border-transparent bg-ink text-fg-inverse lg:col-span-4 lg:flex-row lg:items-center",
];
const COPY = ["lg:w-2/5", "", "", "lg:w-2/5"];
const MUTED = ["text-fg-2", "text-fg-2", "text-fg-2", "opacity-75"];

export function Features() {
  const { t } = useI18n();
  return (
    <section id="features" aria-labelledby="features-title" className={`${wrap} scroll-mt-20 py-16 sm:py-24`}>
      <Heading id="features-title" title={t.features.title}>
        {t.features.text}
      </Heading>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
        {t.features.items.map((f, k) => (
          <article key={f.title} className={cn("rise relative isolate flex min-w-0 flex-col gap-6 overflow-hidden rounded-sheet border p-6 sm:p-8", CARD[k])}>
            <div className={cn("flex flex-col gap-2", COPY[k])}>
              <span className={cn("font-mono text-sm", MUTED[k])}>0{k + 1}</span>
              <h3 className="text-xl font-semibold tracking-tight text-balance">{f.title}</h3>
              <p className={cn("text-base text-pretty", MUTED[k])}>{f.text}</p>
            </div>
            <div aria-hidden="true" className="feat__scene mt-auto flex min-w-0 flex-1 flex-col justify-center gap-2 rounded-panel border border-line bg-page p-4 text-fg shadow-menu lg:mt-0">{SCENES[k]}</div>
          </article>
        ))}
      </div>

      <div id="surfaces" className="rise mt-6 grid scroll-mt-20 gap-6 rounded-sheet border border-line bg-surface p-6 sm:p-8 lg:grid-cols-3">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-semibold tracking-tight text-fg">{t.features.surfacesTitle}</h3>
          <p className="text-base text-fg-2 text-pretty">{t.features.surfacesText}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-2">
          {t.features.surfaces.map((x, k) => (
            <li key={x.title} className="surf flex flex-col items-start gap-3 rounded-panel bg-page p-4 shadow-card">
              <span className="grid size-11 shrink-0 place-items-center rounded-field bg-accent-wash text-accent-line">
                <Icon icon={SURFACE_ICONS[k]!} size={20} />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-base font-semibold text-fg">{x.title}</span>
                <span className="text-sm text-fg-2">{x.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


export function HowItWorks() {
  const { t } = useI18n();
  return (
    <section id="how" aria-labelledby="how-title" className={`${wrap} scroll-mt-20 py-16 sm:py-24`}>
      <Heading id="how-title" title={t.how.title}>
        {t.how.text}
      </Heading>
      <ol className="how relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
        {t.how.steps.map((s, k) => (
          <li key={s.title} className="rise flex flex-col gap-3">
            <span className="how__num">{k + 1}</span>
            <h3 className="mt-2 text-lg font-semibold text-fg">{s.title}</h3>
            <p className="text-base text-fg-2 text-pretty">{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="term rise mx-auto mt-14 max-w-3xl overflow-hidden rounded-panel bg-ink text-fg-inverse shadow-overlay">
        <div aria-hidden="true" className="term__bar flex items-center gap-2 px-4 py-3">
          <span className="term__dot" /><span className="term__dot" /><span className="term__dot" />
          <span className="ms-auto font-mono text-xs opacity-60">zsh</span>
        </div>
        <div className="flex items-center gap-3 py-3 ps-4 pe-3">
          <code className="min-w-0 flex-1 font-mono text-sm break-all">
            <span aria-hidden="true" className="term__prompt">$ </span>{INSTALL}<span aria-hidden="true" className="term__caret" />
          </code>
          <CopyButton value={INSTALL} label={t.how.copy} variant="secondary" size="sm" data-track="copy_curl" />
        </div>
      </div>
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
  const download = useDownload();
  return (
    <section aria-labelledby="closing-title" className={`${wrap} py-16`}>
      <div className="rise relative isolate flex flex-col items-center gap-6 overflow-hidden rounded-sheet bg-surface px-6 pt-16 pb-44 text-center sm:pb-48">
        <div aria-hidden="true" className="closing-hills absolute inset-x-0 bottom-0 -z-10 h-40 sm:h-44">
          <Dither />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-24 flex items-end justify-between px-8 sm:bottom-28 sm:px-16">
          <span className="flex items-end gap-2"><PixelPerson tone="ink" size={40} bob /><PixelPerson tone="lime" size={32} bob delay={0.5} /></span>
          <Sparkle tone="lime" className="mb-10 hidden sm:block" />
          <span className="flex items-end gap-2"><PixelPerson tone="olive" size={36} bob delay={0.25} /><PixelPerson tone="grey" size={30} bob delay={0.8} /></span>
        </div>
        <h2 id="closing-title" className="max-w-xl text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
          <Words text={title ?? t.closing.title} />
        </h2>
        <p className="max-w-md text-base text-fg-2">{text ?? t.closing.text}</p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={download} className={buttonVariants({ size: "lg" })}>{t.hero.download}</a>
          <a href={WEB} className={buttonVariants({ variant: "outline", size: "lg" })}>{t.hero.browser}</a>
        </div>
      </div>
    </section>
  );
}


export function Footer() {
  const { t, href } = useI18n();
  const download = useDownload();
  const f = t.footer;
  const columns = [
    {
      title: f.product,
      links: [
        ...t.nav.productItems.map((l, k) => ({ label: l.label, href: href(PRODUCT_HREFS[k]!) })),
        { label: t.nav.useCases, href: href(USE_CASES) },
        { label: t.nav.pricing, href: href("/pricing") },
        { label: t.nav.download, href: download },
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
