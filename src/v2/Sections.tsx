"use client";

import { Accordion } from "@heroui/react";
import { useState } from "react";
import SectionHeading from "../components/SectionHeading";
import { FAQ, LAYERS } from "./content";

/** The agent's context as a stack of layers, most general on top. */
export function Context() {
  const [on, setOn] = useState(2);
  return (
    <section id="context" aria-labelledby="context-title" className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
      <div>
        <h2 id="context-title" className="text-3xl font-medium leading-[1.05] tracking-[-0.022em] md:text-4xl">
          Every agent knows
          <br />
          <span className="tone-2">what the team knows.</span>
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted text-pretty">
          Context is built in layers, from the platform down to what you pulled from another room. Each layer has a token budget, and
          pulled text is tagged with its source and never widens what the agent may do.
        </p>
      </div>
      <ol className="flex flex-col gap-2">
        {LAYERS.map((l, k) => (
          <li key={l.name}>
            <button
              onPointerEnter={() => setOn(k)}
              onFocus={() => setOn(k)}
              className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${k === on ? "translate-x-2 border-foreground/25 bg-surface-secondary" : "border-border bg-surface"}`}
            >
              <span className="grid size-8 place-items-center rounded-full border border-border font-mono text-xs text-muted">{k + 1}</span>
              <span className="font-medium">{l.name}</span>
              <span className="ml-auto text-sm text-muted">{l.note}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 px-4 py-16 sm:px-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:py-24">
      <SectionHeading id="faq-title" size="md" lead="Questions" tail="teams ask first." />
      <Accordion className="border-t border-separator">
        {FAQ.map((item) => (
          <Accordion.Item key={item.q} id={item.q}>
            <Accordion.Heading>
              <Accordion.Trigger className="py-5 text-left text-base font-medium">
                {item.q}
                <Accordion.Indicator />
              </Accordion.Trigger>
            </Accordion.Heading>
            <Accordion.Panel>
              <Accordion.Body className="pb-5 text-[15px] leading-relaxed text-muted">{item.a}</Accordion.Body>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </section>
  );
}
