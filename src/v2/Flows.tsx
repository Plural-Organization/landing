"use client";

import { Chip, I18nProvider, SearchField, Tabs } from "@heroui/react";
import { Door, Fire, Hash, Robot, ShieldCheck, Stack, Tray } from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import SectionHeading from "../components/SectionHeading";
import { CATEGORIES, DOCS, DOWNLOAD, type Flow, FLOWS } from "./content";

const ICONS = { Fire, Hash, Door, Tray, Robot, Stack, ShieldCheck };

function Row({ f }: { f: Flow }) {
  return (
    <article className="grid gap-5 border-b border-separator py-6 first:pt-0 last:border-0 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-7">
      <div className="frame aspect-[16/10]">
        <img src={f.image} alt="" loading="lazy" className="h-full w-full object-cover object-left-top" />
      </div>
      <div className="flex flex-col">
        <h4 className="flex items-center gap-2 text-lg font-medium tracking-tight">
          {f.title}
          {f.isNew && <span className="sticker text-[11px]">New</span>}
        </h4>
        <p className="mt-1.5 max-w-[56ch] text-[15px] leading-relaxed text-muted text-pretty">{f.text}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {f.tags.map((t) => <Chip key={t} size="sm" variant="secondary">{t}</Chip>)}
        </div>
        <div className="mt-auto flex gap-2 pt-4">
          <a href={DOWNLOAD} className="raised raised-light inline-flex h-9 items-center rounded-full px-3.5 text-sm font-semibold no-underline">Try now</a>
          <a href={DOCS} className="raised raised-dark inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium no-underline">Learn more</a>
        </div>
      </div>
    </article>
  );
}

/** Everything v2 does, grouped by what it is for, with a search across all of it. */
export default function Flows() {
  const [cat, setCat] = useState("popular");
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();

  const counts = useMemo(() => {
    const c: Record<string, number> = { popular: FLOWS.filter((f) => f.isNew).length };
    for (const f of FLOWS) c[f.cat] = (c[f.cat] ?? 0) + 1;
    return c;
  }, []);

  const shown = needle
    ? FLOWS.filter((f) => `${f.title} ${f.text} ${f.tags.join(" ")}`.toLowerCase().includes(needle))
    : cat === "popular"
      ? FLOWS.filter((f) => f.isNew)
      : FLOWS.filter((f) => f.cat === cat);

  return (
    <section id="features" aria-labelledby="features-title" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 md:py-24">
      <SectionHeading id="features-title" lead="What your team can do" tail="in Plural Workspaces.">
        Channels by domain, rooms inside them, and an inbox that sends work to a person. Pick a group or search.
      </SectionHeading>

      <div className="mt-12 grid gap-8 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12">
        <div className="min-w-0 md:sticky md:top-32 md:self-start">
          <I18nProvider locale="en-US">
          <SearchField aria-label="Search features" value={q} onChange={setQ} className="w-full">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="Search features" />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          </I18nProvider>
          <Tabs
            orientation="vertical"
            variant="secondary"
            selectedKey={needle ? "" : cat}
            onSelectionChange={(k) => { setCat(String(k)); setQ(""); }}
            className="mt-3 hidden md:flex"
          >
            <Tabs.ListContainer className="w-full">
              <Tabs.List aria-label="Feature groups" className="w-full">
                {CATEGORIES.map((c) => {
                  const Icon = ICONS[c.icon];
                  return (
                    <Tabs.Tab key={c.id} id={c.id} className="w-full justify-start gap-2.5 text-sm">
                      <Icon size={16} />
                      {c.label}
                      <span className="ml-auto text-xs text-muted">{counts[c.id] ?? 0}</span>
                      <Tabs.Indicator />
                    </Tabs.Tab>
                  );
                })}
              </Tabs.List>
            </Tabs.ListContainer>
          </Tabs>
          <div className="mt-3 flex gap-1.5 overflow-x-auto md:hidden">
            {CATEGORIES.map((c) => (
              <button key={c.id} onClick={() => { setCat(c.id); setQ(""); }} className="shrink-0">
                <Chip variant={c.id === cat && !needle ? "primary" : "secondary"}>{c.label}</Chip>
              </button>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <p className="mb-6 text-sm text-muted">
            {needle ? `Results for “${q.trim()}”` : CATEGORIES.find((c) => c.id === cat)!.label} · {shown.length}
          </p>
          {shown.map((f) => <Row key={f.title} f={f} />)}
          {shown.length === 0 && <p className="text-muted">Nothing matches. Try “inbox” or “context”.</p>}
        </div>
      </div>
    </section>
  );
}
