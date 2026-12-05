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
import { FAQ } from "@/v2/content";
import { AGENTS, DOCS, DOWNLOAD, INSTALL, PRODUCT, REPO, UPDATES, WEB } from "./links";
import Dither from "./Dither";
import { PixelPerson, Sparkle } from "./Pixel";
import Workspace from "./Workspace";

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";

/** A section title and one line under it, centred over what follows. */
function Heading({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
      <h2 id={id} className="text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">{title}</h2>
      <p className="text-base text-fg-2 text-pretty">{children}</p>
    </div>
  );
}

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "end start"] });
  const land = useTransform(scrollYProgress, [0, 1], still ? ["0px", "0px"] : ["-60px", "60px"]);
  const left = useTransform(scrollYProgress, [0, 1], still ? ["0px", "0px"] : ["80px", "-120px"]);
  const right = useTransform(scrollYProgress, [0, 1], still ? ["0px", "0px"] : ["120px", "-80px"]);
  const win = useTransform(scrollYProgress, [0, 1], still ? ["0px", "0px"] : ["30px", "-30px"]);
  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-16 pt-12 sm:pt-16">
      <div className={`${wrap} flex flex-col items-center gap-6 text-center`}>
        <a href="/pricing" className="flex items-center gap-2 rounded-control border border-line py-1 ps-1 pe-3 text-sm text-fg no-underline hover:bg-surface">
          <span className="sticker">New</span>
          Plural Workspaces: channels, shared rooms and an inbox
          <Icon icon={ArrowRight} size={16} />
        </a>
        <h1 id="hero-title" className="caps display max-w-4xl text-balance">
          One workspace for your team <span className="hl whitespace-nowrap">&amp; its agents</span>
        </h1>
        <p className="max-w-xl text-base text-fg-2 text-pretty">
          Channels, shared rooms and an inbox around Claude Code, Codex and the Plural agent. Your agent stays on your computer. Your team watches, prompts and approves in the same room.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={DOWNLOAD} className={buttonVariants({ size: "lg" })}>Download for Mac</a>
          <a href={WEB} className={buttonVariants({ variant: "secondary", size: "lg" })}>Open in browser</a>
        </div>
      </div>
      <div id="workspace" className={`${wrap} mt-12 scroll-mt-20`}>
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
  return (
    <section id="agents" aria-labelledby="agents-title" className={`${wrap} scroll-mt-20 py-16`}>
      <h2 id="agents-title" className="text-center text-lg font-semibold text-fg">Runs the agents your team already uses</h2>
      <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
        <li className="flex items-center gap-2 text-base font-medium text-fg-2"><LogoMark size={20} />Plural agent</li>
        {MODELS.map((m) => (
          <li key={m.name} className="flex items-center gap-2 text-base font-medium text-fg-2">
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
  return (
    <List variant="grouped">
      <ListItem leading={<Avatar name="Aigerim Sadykova" size="sm" />} title="Token refresh" description="Aigerim's agent, 3 watching" trailing={<Badge variant="accent">Shared</Badge>} />
      <ListItem leading={<Avatar name="Bek Omarov" size="sm" />} title="Billing webhook" description="Bek's agent, waiting for review" trailing={<Badge>Shared</Badge>} />
      <ListItem leading={<Avatar name="Dana Li" size="sm" />} title="Onboarding copy" description="Only Dana" trailing={<Badge variant="outline">Private</Badge>} />
    </List>
  );
}

function InboxScene() {
  return (
    <>
      <Message from="user">Bek, can you review the sessions API before Friday?</Message>
      <ToolCall status="done" label="Sent a review to Bek" detail="with the room's card" />
      <ToolCall status="running" label="Bek opened a room from it" detail="forked with your context" />
    </>
  );
}

function PullScene() {
  return (
    <>
      <Message from="user">/pull #frontend Login screen</Message>
      <ToolCall status="done" label="Pulled the card of Login screen" detail="0.6k tokens" />
      <Message name="Plural agent">The login screen already stores the token in a cookie, so I&apos;ll read it from there.</Message>
    </>
  );
}

function ApproveScene() {
  return (
    <>
      <ToolCall status="done" label="Wrote auth/refresh.ts" detail="approved by Aigerim" />
      <ToolCall status="done" label="Ran pnpm test auth" detail="allowed for this room" />
      <ToolCall status="running" label="Waiting to run pnpm db:migrate" detail="needs the host" />
    </>
  );
}

const FEATURES = [
  { title: "Shared rooms", scene: <RoomsScene />, text: "Mark a room shared and its card shows up in the channel. Teammates join as viewers in one click, and you decide who writes." },
  { title: "An inbox for work", scene: <InboxScene />, text: "Send a task, a question or a review to a person. They start it now, queue it, open a room with your context, or decline." },
  { title: "Pull what another room knows", scene: <PullScene />, text: "Bring a room's card, a short briefing or pieces of its history into yours. Pulled text never widens what your agent may do." },
  { title: "Every write waits for the host", scene: <ApproveScene />, text: "Writes and commands run only after the person whose computer it is says yes. A teammate's task is never auto-approved." },
];

const SURFACES = [
  { icon: Laptop, title: "Mac app", text: "Apple silicon and Intel" },
  { icon: Earth, title: "Browser", text: "Open a room link, nothing to install" },
  { icon: Terminal, title: "Terminal", text: "Run and join rooms from the CLI" },
  { icon: Mobile, title: "Phone", text: "Read and answer from the browser" },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className={`${wrap} scroll-mt-20 py-16 sm:py-24`}>
      <Heading id="features-title" title="Everything the team needs around one agent">
        Rooms, channels, an inbox and shared context, so nobody pastes terminal logs into a chat again.
      </Heading>
      <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
        {FEATURES.map((f) => (
          <article key={f.title} className="flex min-w-0 flex-col gap-4">
            <div aria-hidden="true" className="flex min-h-72 min-w-0 flex-col justify-center gap-2 rounded-panel border border-line bg-page p-4 sm:p-6">{f.scene}</div>
            <div className="flex flex-col gap-1">
              <h3 className="text-lg font-semibold text-fg">{f.title}</h3>
              <p className="text-base text-fg-2 text-pretty">{f.text}</p>
            </div>
          </article>
        ))}
      </div>

      <div id="surfaces" className="mt-16 grid scroll-mt-20 items-start gap-8 rounded-sheet bg-surface p-6 sm:p-8 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-semibold text-fg">Join from wherever you are</h3>
          <p className="text-base text-fg-2 text-pretty">
            Start a task in the Mac app or the terminal, approve a write from your phone, or send someone a room link they open in the browser.
          </p>
        </div>
        <List variant="grouped">
          {SURFACES.map((s) => (
            <ListItem key={s.title} leading={<ListIcon icon={s.icon} />} title={s.title} description={s.text} />
          ))}
        </List>
      </div>
    </section>
  );
}

const STEPS = [
  { title: "Install and start a room", text: "Download the Mac app or run the install command. Pick an agent and a folder; your keys stay on your computer." },
  { title: "Share it with the team", text: "Make the room shared or send its link. People join as viewers in the app, the terminal or a browser." },
  { title: "Work and approve together", text: "Anyone in the room can prompt the agent. You approve each write, and the room's card keeps the channel up to date." },
];

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className={`${wrap} scroll-mt-20 py-16 sm:py-24`}>
      <Heading id="how-title" title="From your agent to your team's in three steps">
        Nothing to migrate. Plural wraps the agent you already run.
      </Heading>
      <ol className="mt-12 grid gap-8 md:grid-cols-3">
        {STEPS.map((s, k) => (
          <li key={s.title} className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold text-fg">
              <span className="text-fg-3">{k + 1}.</span> {s.title}
            </h3>
            <p className="text-base text-fg-2 text-pretty">{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="mx-auto mt-12 flex max-w-3xl items-center gap-2 rounded-field bg-surface py-2 ps-4 pe-2">
        <code className="min-w-0 flex-1 truncate font-mono text-sm text-fg">{INSTALL}</code>
        <CopyButton value={INSTALL} label="Copy install command" size="sm" />
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className={`${wrap} scroll-mt-20 py-16 sm:py-24`}>
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="flex flex-col gap-2">
          <h2 id="faq-title" className="text-2xl leading-tight font-semibold tracking-tight">Questions teams ask first</h2>
          <p className="text-base text-fg-2">
            More in the <a href={DOCS} className="text-fg underline underline-offset-4">docs</a>.
          </p>
        </div>
        <Accordion>
          {FAQ.map((f) => (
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
  return (
    <section aria-labelledby="closing-title" className={`${wrap} py-16`}>
      <div className="flex flex-col items-center gap-6 rounded-sheet bg-surface px-6 py-16 text-center">
        <h2 id="closing-title" className="max-w-xl text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
          Give your agent a room and your team a seat in it
        </h2>
        <p className="max-w-md text-base text-fg-2">Free for one person and for teams of up to three. Bring your own model.</p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={DOWNLOAD} className={buttonVariants({ size: "lg" })}>Download for Mac</a>
          <a href={WEB} className={buttonVariants({ variant: "outline", size: "lg" })}>Open in browser</a>
        </div>
      </div>
    </section>
  );
}

const FOOTER = [
  { title: "Product", links: [...PRODUCT.slice(0, 5).map((l) => ({ label: l.label, href: l.href })), { label: "Pricing", href: "/pricing" }, { label: "Download", href: DOWNLOAD }] },
  { title: "Agents", links: AGENTS.map((l) => ({ label: l.label, href: l.href })) },
  { title: "Resources", links: [{ label: "Docs", href: DOCS }, { label: "Updates", href: UPDATES }, { label: "GitHub", href: REPO }] },
  { title: "Legal", links: [{ label: "Privacy", href: "/privacy" }, { label: "Terms", href: "/terms" }, { label: "License, GPL-3.0", href: `${REPO}/blob/main/LICENSE` }] },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${wrap} grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-6`}>
        <div className="flex flex-col gap-3 lg:col-span-2">
          <a href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight text-fg no-underline">
            <LogoMark size={24} />
            plural
          </a>
          <p className="max-w-xs text-sm text-fg-2">One workspace for your team and its coding agents. The host and clients are open source.</p>
        </div>
        {FOOTER.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-fg">{col.title}</p>
            <ul className="flex flex-col gap-2">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-fg-2 no-underline hover:text-fg">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
