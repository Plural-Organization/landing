"use client";

import { GithubLogo, List, X } from "@phosphor-icons/react";
import { type ReactNode, useState } from "react";
import LogoMark from "../components/LogoMark";
import { DOCS, DOWNLOAD, REPO, WEB } from "./content";

const LINKS = [
  { href: "#rooms", label: "Product" },
  { href: "#features", label: "Features" },
  { href: "#context", label: "Context" },
  { href: "/updates", label: "Updates" },
  { href: DOCS, label: "Docs" },
];

export type Surface = { id: string; label: string; icon: ReactNode };

/** The site's mark on a white raised tile. */
export function LogoTile({ size = 36 }: { size?: number }) {
  return (
    <span className="raised-light grid shrink-0 place-items-center rounded-[28%]" style={{ width: size, height: size }}>
      <LogoMark size={Math.round(size * 0.7)} />
    </span>
  );
}

/**
 * A flat bar on the page's own background: the mark and the links on the left, raised buttons on the right, and a
 * second row of tabs for where you use Plural. No shade or texture behind it.
 */
export default function Header({ surfaces, surface, onSurface }: { surfaces: Surface[]; surface: string; onSurface: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-separator bg-background">
      <div className="flex h-16 items-center gap-2 px-3 sm:px-5">
        <a href="#top" aria-label="Plural home" className="mr-3 flex items-center gap-2.5 text-foreground no-underline">
          <LogoTile size={36} />
          <span className="text-lg font-semibold tracking-[-0.03em]">plural</span>
        </a>
        <nav aria-label="Main" className="hidden items-center lg:flex">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} className="rounded-lg px-3 py-2 text-[15px] text-muted no-underline transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <a href={REPO} className="raised raised-dark hidden h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium no-underline sm:inline-flex">
            <GithubLogo size={17} weight="fill" /> GitHub
          </a>
          <a href="#pricing" aria-label="Pricing, first 3 seats free" className="raised raised-dark relative hidden h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium no-underline sm:inline-flex">
            <span className="size-2 rounded-full bg-[oklch(0.7_0.17_35)]" aria-hidden="true" />
            Pricing
            <span aria-hidden="true" className="sticker absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] [--sticker:oklch(0.7_0.17_35)]">3 seats free</span>
          </a>
          <a href={DOWNLOAD} className="raised raised-light inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold no-underline">Download</a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="raised raised-dark grid size-10 place-items-center rounded-full lg:hidden"
          >
            {open ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </div>

      <div role="tablist" aria-label="Where you use Plural" className="flex justify-start gap-1 overflow-x-auto px-3 sm:justify-center">
        {surfaces.map((s) => {
          const on = s.id === surface;
          return (
            <button
              key={s.id}
              role="tab"
              aria-selected={on}
              onClick={() => onSurface(s.id)}
              className={`relative flex shrink-0 items-center gap-2 px-3.5 pb-3 pt-1.5 text-[15px] transition-colors ${on ? "text-foreground" : "text-muted hover:text-foreground"}`}
            >
              <span className="inline-block size-4">{s.icon}</span>
              {s.label}
              {on && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-foreground" />}
            </button>
          );
        })}
      </div>

      {open && (
        <nav aria-label="Menu" className="border-t border-separator bg-background px-4 pb-5 lg:hidden">
          {[...LINKS, { href: WEB, label: "Open in browser" }].map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block border-b border-separator py-3 text-lg text-foreground no-underline">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
