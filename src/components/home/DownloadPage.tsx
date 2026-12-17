"use client";

import { AppleLogo, DownloadSimple, type Icon, LinuxLogo, WindowsLogo } from "@phosphor-icons/react";
import { Badge } from "@/components/lime/ui/badge";
import { buttonVariants } from "@/components/lime/ui/button";
import { CopyButton } from "@/components/lime/ui/copy-button";
import { BUILDS } from "@/data/site";
import { useI18n } from "@/i18n/context";
import { usePlatform } from "@/islands/usePlatform";
import { cn } from "@/lib/lime/utils";
import { UNQUARANTINE } from "./DownloadButton";
import Header from "./Header";
import { REPO, WEB } from "./links";
import { Footer } from "./Sections";
import { Y2KBackdrop } from "./Y2K";

// /download: every desktop build of the newest release, one card per system, with the visitor's own marked.
// The links point at releases/latest/download, so they always fetch the newest build.

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";

type System = { id: "mac" | "windows" | "linux"; name: string; logo: Icon; builds: { label: string; href: string }[] };

export default function DownloadPage() {
  const { t } = useI18n();
  const d = t.download;
  const p = d.page;
  const { platform, arm } = usePlatform();
  const systems: System[] = [
    { id: "mac", name: "macOS", logo: AppleLogo, builds: [{ label: p.appleSilicon, href: BUILDS.macArm }, { label: p.intel, href: BUILDS.macIntel }] },
    { id: "windows", name: "Windows", logo: WindowsLogo, builds: [{ label: p.exe, href: BUILDS.windows }] },
    {
      id: "linux",
      name: "Linux",
      logo: LinuxLogo,
      builds: arm
        ? [{ label: p.debArm, href: BUILDS.linuxDebArm }, { label: p.appImage, href: BUILDS.linuxAppImage }, { label: p.deb, href: BUILDS.linuxDeb }]
        : [{ label: p.appImage, href: BUILDS.linuxAppImage }, { label: p.deb, href: BUILDS.linuxDeb }, { label: p.debArm, href: BUILDS.linuxDebArm }],
    },
  ];
  return (
    <div className="min-h-dvh">
      <Header />
      <main>
        <section className="px-2 pt-2 sm:px-4">
          <div className="relative isolate overflow-hidden rounded-sheet border border-line">
            <Y2KBackdrop className="absolute inset-0 -z-10" />
            <div className={`${wrap} py-12 sm:py-16`}>
              <div className="flex max-w-2xl flex-col items-start gap-4 rounded-sheet bg-page p-6 shadow-card sm:p-8">
                <Badge variant="accent">{d.beta}</Badge>
                <h1 className="text-3xl leading-tight font-semibold tracking-tight text-balance">{p.title}</h1>
                <p className="text-lg text-pretty text-fg-2">{p.text}</p>
                {platform === "mobile" ? <p className="text-base text-pretty text-fg">{p.phone}</p> : null}
                <p className="text-sm text-fg-2">{p.newNote}</p>
              </div>
            </div>
          </div>
        </section>

        <section className={`${wrap} grid gap-4 py-12 md:grid-cols-3`}>
          {systems.map((s) => {
            const mine = platform === s.id;
            const Logo = s.logo;
            return (
              <div key={s.id} className={cn("flex flex-col gap-5 rounded-sheet border bg-page p-6 shadow-card", mine ? "border-accent" : "border-line")}>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
                    <Logo size={24} weight="fill" aria-hidden />
                    {s.name}
                  </h2>
                  {mine ? <Badge variant="accent">{p.recommended}</Badge> : null}
                </div>
                <div className="flex flex-col gap-2">
                  {s.builds.map((b, k) => (
                    <a key={b.href} href={b.href} className={cn(buttonVariants({ variant: mine && k === 0 ? "primary" : "secondary", size: "lg" }), "justify-between gap-2")}>
                      <span>{b.label}</span>
                      <DownloadSimple size={18} aria-hidden />
                    </a>
                  ))}
                </div>
                {s.id === "mac" ? (
                  <div className="mt-auto flex flex-col gap-2">
                    <p className="text-sm text-pretty text-fg-2">{p.macNote}</p>
                    <div className="flex items-center gap-2 rounded-control border border-line bg-surface py-1 ps-3 pe-1">
                      <code className="min-w-0 flex-1 overflow-x-auto font-mono text-[13px] whitespace-nowrap text-fg [scrollbar-width:none]">{UNQUARANTINE}</code>
                      <CopyButton value={UNQUARANTINE} label={d.copy} size="icon-sm" />
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </section>

        <section className={`${wrap} pb-16`}>
          <div className="flex flex-col items-start gap-6 rounded-sheet bg-ink p-8 text-fg-inverse sm:p-12 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl leading-tight font-semibold tracking-tight">{p.browserTitle}</h2>
              <p className="text-base opacity-75">{p.browserText}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={WEB} className="flex h-(--control-lg) items-center rounded-control bg-page px-5 text-base font-medium whitespace-nowrap text-fg no-underline shadow-card active:translate-y-px">
                {t.hero.browser}
              </a>
              <a href={`${REPO}/releases`} className="flex h-(--control-lg) items-center px-2 text-base font-medium whitespace-nowrap text-fg-inverse underline-offset-4 hover:underline">
                {p.releases}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
