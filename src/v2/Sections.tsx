"use client";

import { CaretDown, GithubLogo } from "@phosphor-icons/react";
import { useState } from "react";
import { DOCS, DOWNLOAD, FAQ, LAYERS, REPO, WEB } from "./content";
import GlyphField from "./GlyphField";
import { LogoTile } from "./Nav";

/** The agent's context as a stack of layers, like slots in an inventory. */
export function Context() {
  const [on, setOn] = useState(2);
  return (
    <section id="context" className="mx-auto grid max-w-[1440px] scroll-mt-20 items-center gap-14 px-4 py-24 md:px-8 lg:grid-cols-2">
      <div>
        <span className="chip"><span className="badge-new">v2</span> Layered context</span>
        <h2 className="display mt-6 text-[clamp(2.4rem,5.4vw,4.8rem)]">
          EVERY AGENT KNOWS <span className="text-lime">WHAT THE TEAM KNOWS</span>
        </h2>
        <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-mute">
          Context is built in layers, from the platform down to what you pulled from another room. The order stays stable for caching, every
          layer has a token budget, and the agent gets a table of contents with tools to read more. Pulled text is tagged with its source and
          never widens what the agent may do.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={DOWNLOAD} className="btn btn-lime"><LogoTile size={20} /> Try it</a>
          <a href={DOCS} className="btn btn-dark">Read the docs</a>
        </div>
      </div>
      <ol className="flex flex-col gap-2.5 [perspective:1200px]">
        {LAYERS.map((l, k) => (
          <li key={l.name}>
            <button
              onMouseEnter={() => setOn(k)}
              onFocus={() => setOn(k)}
              className={`plate flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${k === on ? "lit translate-x-3" : ""}`}
              style={{ transform: `rotateX(8deg) translateX(${k === on ? 12 : k * 4}px)` }}
            >
              <span className={`grid size-10 place-items-center rounded-xl font-mono text-sm font-bold ${k === on ? "bg-lime text-black shadow-[inset_0_-2px_0_oklch(0.78_0.18_124)]" : "bg-panel-2 text-mute"}`}>
                {String(k + 1).padStart(2, "0")}
              </span>
              <span className="title text-xl">{l.name}</span>
              <span className="ml-auto text-sm text-mute">{l.note}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="mx-auto max-w-[980px] px-4 py-24">
      <h2 className="title text-center text-4xl md:text-5xl">Questions</h2>
      <div className="mt-10 flex flex-col gap-3">
        {FAQ.map((f, k) => (
          <div key={f.q} className={`plate overflow-hidden rounded-2xl ${k === open ? "lit" : ""}`}>
            <button className="flex w-full items-center gap-4 px-6 py-5 text-left text-lg font-medium" aria-expanded={k === open} onClick={() => setOpen(k === open ? -1 : k)}>
              {f.q}
              <CaretDown size={18} className={`ml-auto shrink-0 transition-transform duration-300 ${k === open ? "rotate-180 text-lime" : "text-mute"}`} />
            </button>
            <div className={`grid transition-[grid-template-rows] duration-300 ${k === open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <p className="overflow-hidden px-6 text-[16px] leading-relaxed text-mute">
                <span className="block pb-6">{f.a}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <GlyphField className="[mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,black,transparent)]" />
      <div className="relative mx-auto flex max-w-[1100px] flex-col items-center px-4 py-32 text-center">
        <LogoTile size={72} />
        <h2 className="display mt-8 text-[clamp(2.6rem,7vw,6rem)]">
          BRING YOUR TEAM. <span className="text-lime">BRING YOUR AGENTS.</span>
        </h2>
        <p className="mt-6 max-w-[48ch] text-lg text-mute">Free for you and up to three contributors. Open the app, make a channel, share a room.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href={DOWNLOAD} className="btn btn-lime h-14 px-7 text-base">Download for Mac</a>
          <a href={WEB} className="btn btn-dark h-14 px-7 text-base">Open in browser</a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-10 text-sm text-mute md:flex-row md:items-center md:px-8">
        <div className="flex items-center gap-2.5 text-ink">
          <LogoTile size={28} />
          <span className="title">Plural</span>
        </div>
        <p>The host, the clients and the protocol are open source under GPL-3.0.</p>
        <nav className="flex gap-5 md:ml-auto">
          <a href={DOCS} className="hover:text-ink">Docs</a>
          <a href="#pricing" className="hover:text-ink">Pricing</a>
          <a href="/docs/security" className="hover:text-ink">Security</a>
          <a href="/privacy" className="hover:text-ink">Privacy</a>
          <a href="/terms" className="hover:text-ink">Terms</a>
          <a href={REPO} className="flex items-center gap-1.5 hover:text-ink"><GithubLogo size={16} /> GitHub</a>
        </nav>
      </div>
    </footer>
  );
}
