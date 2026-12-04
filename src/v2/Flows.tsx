"use client";

import { Door, Fire, Hash, MagnifyingGlass, Robot, ShieldCheck, Stack, Tray } from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import { CATEGORIES, DOWNLOAD, FLOWS } from "./content";
import { LogoTile } from "./Nav";

const ICONS = { Fire, Hash, Door, Tray, Robot, Stack, ShieldCheck };

export default function Flows() {
  const [cat, setCat] = useState<string>("popular");
  const [q, setQ] = useState("");

  const counts = useMemo(() => {
    const c: Record<string, number> = { popular: FLOWS.filter((f) => f.isNew).length };
    for (const f of FLOWS) c[f.cat] = (c[f.cat] ?? 0) + 1;
    return c;
  }, []);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (needle) return FLOWS.filter((f) => `${f.title} ${f.text} ${f.tags.join(" ")}`.toLowerCase().includes(needle));
    return cat === "popular" ? FLOWS.filter((f) => f.isNew) : FLOWS.filter((f) => f.cat === cat);
  }, [cat, q]);

  const label = q.trim() ? `Results for “${q.trim()}”` : CATEGORIES.find((c) => c.id === cat)!.label;

  return (
    <section id="flows" className="mx-auto max-w-[1440px] scroll-mt-20 px-4 py-24 md:px-8">
      <h2 className="title text-3xl md:text-4xl">
        What your team can do in Plural <span className="text-mute">{FLOWS.length}</span>
      </h2>

      <div className="mt-10 grid gap-10 lg:grid-cols-[300px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <label className="flex h-12 items-center gap-3 rounded-xl border border-line bg-panel px-4 text-mute focus-within:border-lime/60">
            <MagnifyingGlass size={18} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search features"
              className="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-mute"
            />
          </label>
          <nav className="mt-3 flex gap-1 overflow-x-auto lg:flex-col" aria-label="Feature categories">
            {CATEGORIES.map((c) => {
              const Icon = ICONS[c.icon];
              const on = c.id === cat && !q.trim();
              return (
                <button
                  key={c.id}
                  onClick={() => { setCat(c.id); setQ(""); }}
                  className={`group flex shrink-0 items-center gap-3 rounded-xl px-2 py-2 text-left text-[16px] transition-colors ${on ? "bg-panel-2 text-lime" : "text-ink hover:bg-panel"}`}
                >
                  <span className={`grid size-9 place-items-center rounded-lg transition-colors ${on ? "bg-lime text-black shadow-[inset_0_-2px_0_oklch(0.78_0.18_124)]" : "bg-panel-2 text-mute group-hover:text-ink"}`}>
                    <Icon size={18} weight="fill" />
                  </span>
                  {c.label}
                  <span className="ml-auto hidden pr-2 text-sm text-mute lg:inline">{counts[c.id] ?? 0}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <div>
          <h3 className="title text-xl">
            {label} <span className="text-mute">{shown.length}</span>
          </h3>
          <div className="mt-6 flex flex-col gap-10">
            {shown.map((f) => (
              <article key={f.title} className="grid items-stretch gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-10">
                <div className="plate group relative aspect-[16/9] overflow-hidden rounded-2xl">
                  <img src={f.image} alt="" loading="lazy" className="h-full w-full object-cover object-left-top transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="flex flex-col py-2">
                  <h4 className="title flex items-center gap-2.5 text-2xl md:text-3xl">
                    {f.title} {f.isNew && <span className="badge-new">New</span>}
                  </h4>
                  <p className="mt-3 max-w-[56ch] text-[16px] leading-relaxed text-mute">{f.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {f.tags.map((t) => (
                      <span key={t} className="chip">
                        {t.startsWith("/") ? <><span className="font-bold text-lime">/</span>{t.slice(1)}</> : t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex gap-3 pt-6">
                    <a href={DOWNLOAD} className="btn btn-white btn-sm"><LogoTile size={18} /> Try now</a>
                    <a href="/docs" className="btn btn-dark btn-sm">Learn more</a>
                  </div>
                </div>
              </article>
            ))}
            {shown.length === 0 && <p className="text-mute">Nothing matches. Try “inbox” or “context”.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
