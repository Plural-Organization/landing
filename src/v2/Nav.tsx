"use client";

import { GithubLogo, List, X } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import LogoMark from "../components/LogoMark";
import { DOCS, DOWNLOAD, REPO, WEB } from "./content";

const LINKS = [
  { href: "#rooms", label: "Rooms" },
  { href: "#flows", label: "Features" },
  { href: "#context", label: "Context" },
  { href: DOCS, label: "Docs" },
  { href: WEB, label: "Web app" },
];

export function LogoTile({ size = 40 }: { size?: number }) {
  return (
    <span
      className="grid place-items-center rounded-[28%] bg-lime text-black shadow-[inset_0_1px_0_rgb(255_255_255/.6),inset_0_-2px_0_oklch(0.78_0.18_124),0_3px_0_var(--color-lime-deep)]"
      style={{ width: size, height: size }}
    >
      <LogoMark size={Math.round(size * 0.72)} />
    </span>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-300 ${scrolled ? "bg-page/85 backdrop-blur-xl border-b border-line" : "bg-transparent border-b border-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-4 md:px-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Plural home">
          <LogoTile size={36} />
          <span className="title text-lg">Plural</span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} className="rounded-lg px-3 py-2 text-[15px] text-mute transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 md:flex">
          <a href={REPO} className="btn btn-dark btn-sm" aria-label="Plural on GitHub">
            <GithubLogo size={18} weight="fill" /> GitHub
          </a>
          <a href="#pricing" className="btn btn-dark btn-sm relative">
            <span className="size-2 rounded-full bg-pink shadow-[0_0_10px_var(--color-pink)]" />
            Pricing
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 -rotate-3 rounded bg-pink px-1.5 py-px text-[10px] font-extrabold italic leading-tight text-white">
              FREE TEAMS
            </span>
          </a>
          <a href={DOWNLOAD} className="btn btn-lime btn-sm">Download</a>
        </div>
        <button className="btn btn-dark btn-sm ml-auto md:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={18} /> : <List size={18} />}
        </button>
      </div>
      {open && (
        <div className="border-t border-line bg-page px-4 pb-6 pt-2 md:hidden">
          {[...LINKS, { href: "#pricing", label: "Pricing" }].map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-lg">
              {l.label}
            </a>
          ))}
          <a href={DOWNLOAD} className="btn btn-lime mt-5 w-full">Download for Mac</a>
        </div>
      )}
    </header>
  );
}
