"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import LogoMark from "@/components/LogoMark";
import { ArrowRight, Earth, Icon, Laptop, Mobile, Terminal } from "@/components/lime/icon";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/lime/ui/accordion";
import { buttonVariants } from "@/components/lime/ui/button";
import { CopyButton } from "@/components/lime/ui/copy-button";
import { List, ListIcon, ListItem } from "@/components/lime/ui/list";
import { Message } from "@/components/lime/ai/message";
import { ToolCall } from "@/components/lime/ai/tool-call";
import { Avatar } from "@/components/lime/ui/avatar";
import { Badge } from "@/components/lime/ui/badge";
import { useI18n } from "@/i18n/context";
import MultiplayerHero from "./Multiplayer";
import { AGENT_HREFS, DOCS, DOWNLOAD, INSTALL, PRODUCT_HREFS, REPO, UPDATES, WEB } from "./links";
import Dither from "./Dither";
import { PixelPerson, Sparkle } from "./Pixel";
import Workspace from "./Workspace";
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

// Which hero leads the page: the Lime one by default, or the first landing's "Multiplayer for coding agents."
const HERO = process.env.NEXT_PUBLIC_HERO;

export function Hero() {
  const { t } = useI18n();
  const stage = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "end start"] });
  const land = useTransform(scrollYProgress, [0, 1], still ? ["0px", "0px"] : ["-60px", "60px"]);
  const left = useTransform(scrollYProgress, [0, 1], still ? ["0px", "0px"] : ["80px", "-120px"]);
  const right = useTransform(scrollYProgress, [0, 1], still ? ["0px", "0px"] : ["120px", "-80px"]);
  const win = useTransform(scrollYProgress, [0, 1], still ? ["0px", "0px"] : ["30px", "-30px"]);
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
          <a href={DOWNLOAD} className={buttonVariants({ size: "lg" })}>{t.hero.download}</a>
          <a href={WEB} className={buttonVariants({ variant: "secondary", size: "lg" })}>{t.hero.browser}</a>
        </div>
      </div>}
      <div id="workspace" className={`${wrap} lead-in mt-12 scroll-mt-20`} style={{ "--d": ".65s" } as React.CSSProperties}>
        <div ref={stage} className="relative isolate overflow-hidden rounded-sheet border border-line px-3 pt-16 pb-3 sm:px-10 sm:pt-24 sm:pb-10">
          <motion.div aria-hidden="true" style={{ "--py": land } as never} className="absolute -inset-y-16 inset-x-0 -z-10 translate-y-(--py)">
            <Dither />
          </motion.div>
          <motion.div aria-hidden="true" style={{ "--py": left } as never} className="pointer-events-none absolute start-6 top-6 hidden translate-y-(--py) items-end gap-2 md:flex">
            <PixelPerson tone="ink" size={52} bob />
            <PixelPerson tone="lime" size={40} bob delay={0.6} />
            <Sparkle className="mb-12" tone="ink" />
          </motion.div>
          <motion.div aria-hidden="true" style={{ "--py": right } as never} className="pointer-events-none absolute end-6 top-6 hidden translate-y-(--py) items-end gap-2 md:flex">
            <Sparkle className="mb-14" tone="olive" />
            <PixelPerson tone="olive" size={46} bob delay={0.3} />
            <PixelPerson tone="grey" size={36} bob delay={0.9} />
          </motion.div>
          <motion.div style={{ "--py": win } as never} className="translate-y-(--py)">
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
  return (
    <section id="agents" aria-labelledby="agents-title" className={`${wrap} scroll-mt-20 py-16`}>
      <h2 id="agents-title" className="text-center text-lg font-semibold text-fg"><Words text={t.agents.title} /></h2>
      <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
        <li className="flex items-center gap-2 text-base font-medium text-fg-2"><LogoMark size={20} />{t.agents.plural}</li>
        {MODELS.map((m) => (
          <li key={m.name} className="rise flex items-center gap-2 text-base font-medium text-fg-2">
            <img src={m.logo} alt="" width={20} height={20} className="size-5" />
            {m.name}
          </li>
        ))}
      </ul>
    </section>
  );
}

// Small scenes for the feature list, drawn with the same parts as the app instead of screenshots.
// They are illustrations: hidden from screen readers, since the text under each one says the same.
function RoomsScene() {
  const { t } = useI18n();
  const [a, b, c] = t.scenes.rooms;
  return (
    <List variant="grouped">
      <ListItem leading={<Avatar name="Aigerim Sadykova" size="sm" />} title={a!.title} description={a!.description} trailing={<Badge variant="accent">{t.scenes.shared}</Badge>} />
      <ListItem leading={<Avatar name="Bek Omarov" size="sm" />} title={b!.title} description={b!.description} trailing={<Badge>{t.scenes.shared}</Badge>} />
      <ListItem leading={<Avatar name="Dana Li" size="sm" />} title={c!.title} description={c!.description} trailing={<Badge variant="outline">{t.scenes.private}</Badge>} />
    </List>
  );
}

function InboxScene() {
  const { t } = useI18n();
  const x = t.scenes.inbox;
  return (
    <>
      <Message from="user">{x.ask}</Message>
      <ToolCall status="done" label={x.sent} detail={x.sentDetail} />
      <ToolCall status="running" label={x.opened} detail={x.openedDetail} />
    </>
  );
}

function PullScene() {
  const { t } = useI18n();
  const x = t.scenes.pull;
  return (
    <>
      <Message from="user">/pull #frontend Login screen</Message>
      <ToolCall status="done" label={x.pulled} detail={x.tokens} />
      <Message name={t.agents.plural}>{x.reply}</Message>
    </>
  );
}

/** The three steps of a write waiting for the host; the workspace's Approvals tab shows the same. */
export function ApproveScene() {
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

const SCENES = [<RoomsScene key="rooms" />, <InboxScene key="inbox" />, <PullScene key="pull" />, <ApproveScene key="approve" />];
const SURFACE_ICONS = [Laptop, Earth, Terminal, Mobile];


export function Features() {
  const { t } = useI18n();
  return (
    <section id="features" aria-labelledby="features-title" className={`${wrap} scroll-mt-20 py-16 sm:py-24`}>
      <Heading id="features-title" title={t.features.title}>
        {t.features.text}
      </Heading>
      <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
        {t.features.items.map((f, k) => (
          <article key={f.title} className="rise flex min-w-0 flex-col gap-4">
            <div aria-hidden="true" className="flex min-h-72 min-w-0 flex-col justify-center gap-2 rounded-panel border border-line bg-page p-4 sm:p-6">{SCENES[k]}</div>
            <div className="flex flex-col gap-1">
              <h3 className="text-lg font-semibold text-fg">{f.title}</h3>
              <p className="text-base text-fg-2 text-pretty">{f.text}</p>
            </div>
          </article>
        ))}
      </div>

      <div id="surfaces" className="rise mt-16 grid scroll-mt-20 items-start gap-8 rounded-sheet bg-surface p-6 sm:p-8 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-semibold text-fg">{t.features.surfacesTitle}</h3>
          <p className="text-base text-fg-2 text-pretty">{t.features.surfacesText}</p>
        </div>
        <List variant="grouped">
          {t.features.surfaces.map((s, k) => (
            <ListItem key={s.title} leading={<ListIcon icon={SURFACE_ICONS[k]!} />} title={s.title} description={s.text} />
          ))}
        </List>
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
      <ol className="mt-12 grid gap-8 md:grid-cols-3">
        {t.how.steps.map((s, k) => (
          <li key={s.title} className="rise flex flex-col gap-2">
            <h3 className="text-lg font-semibold text-fg">
              <span className="text-fg-3">{k + 1}.</span> {s.title}
            </h3>
            <p className="text-base text-fg-2 text-pretty">{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="rise mx-auto mt-12 flex max-w-3xl items-center gap-2 rounded-field bg-surface py-2 ps-4 pe-2">
        <code className="min-w-0 flex-1 truncate font-mono text-sm text-fg">{INSTALL}</code>
        <CopyButton value={INSTALL} label={t.how.copy} size="sm" />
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

export function Closing() {
  const { t } = useI18n();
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
          <Words text={t.closing.title} />
        </h2>
        <p className="max-w-md text-base text-fg-2">{t.closing.text}</p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={DOWNLOAD} className={buttonVariants({ size: "lg" })}>{t.hero.download}</a>
          <a href={WEB} className={buttonVariants({ variant: "outline", size: "lg" })}>{t.hero.browser}</a>
        </div>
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
        ...t.nav.productItems.slice(0, 5).map((l, k) => ({ label: l.label, href: href(PRODUCT_HREFS[k]!) })),
        { label: t.nav.pricing, href: href("/pricing") },
        { label: t.nav.download, href: DOWNLOAD },
      ],
    },
    { title: f.agents, links: t.nav.agentItems.map((l, k) => ({ label: l.label, href: href(AGENT_HREFS[k]!) })) },
    { title: f.resources, links: [{ label: t.nav.docs, href: DOCS }, { label: t.nav.updates, href: href(UPDATES) }, { label: t.nav.github, href: REPO }] },
    { title: f.legal, links: [{ label: f.privacy, href: "/privacy" }, { label: f.terms, href: "/terms" }, { label: f.license, href: `${REPO}/blob/main/LICENSE` }] },
  ];
  return (
    <footer className="border-t border-line">
      <div className={`${wrap} grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-6`}>
        <div className="flex flex-col gap-3 lg:col-span-2">
          <a href={href("/")} className="flex items-center gap-2 text-lg font-semibold tracking-tight text-fg no-underline">
            <LogoMark size={24} />
            plural
          </a>
          <p className="max-w-xs text-sm text-fg-2">{f.tagline}</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-fg">{col.title}</p>
            <ul className="flex flex-col gap-2">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="inline-flex min-h-6 items-center text-sm text-fg-2 no-underline hover:text-fg">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
