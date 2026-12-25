"use client";

import { Earth, Icon, Laptop, Mobile } from "@/components/lime/icon";
import type { StagesCopy } from "@/content/pages/types";
import { cn } from "@/lib/lime/utils";
import { AppShot, PhoneShot } from "../AppShot";
import { useLoop } from "./use-loop";

const ICONS = [Laptop, Earth, Mobile];

/** One session on three screens. Picking a place brings its screen to the front. */
export default function AppsStage({ copy, alt }: { copy: StagesCopy["apps"]; alt: string }) {
  const [ref, at, pick] = useLoop<HTMLDivElement>(3, 4200);
  const screen = (k: number) => cn("absolute transition-all duration-700 ease-out motion-reduce:transition-none", at === k ? "z-10 scale-100" : "scale-[0.94] brightness-[.8]");
  return (
    <div ref={ref} className="flex flex-col gap-8">
      <div role="img" aria-label={alt} className="relative mx-auto aspect-[4/3] w-full max-w-5xl sm:aspect-[16/9]">
        <div className={cn(screen(0), "top-0 left-0 w-[74%]")}>
          <div className="overflow-hidden rounded-t-panel border-4 border-b-0 border-ink bg-ink ink-panel"><AppShot name="watch" alt="" sizes="(min-width: 1024px) 720px, 74vw" /></div>
          <div className="-mx-[4%] h-3 rounded-b-panel bg-ink ink-panel sm:h-4" />
        </div>
        <div className={cn(screen(1), "right-[6%] bottom-0 w-[62%] overflow-hidden rounded-panel border border-line-strong bg-surface shadow-overlay")}>
          <p className="flex items-center gap-1.5 border-b border-line px-3 py-1.5 font-mono text-xs text-fg-2"><i className="pane__dot" /><i className="pane__dot" /><i className="pane__dot" /><span className="ms-2 truncate rounded-md bg-surface-2 px-2">plrl.host/app</span></p>
          <AppShot name="watch" alt="" sizes="(min-width: 1024px) 620px, 62vw" />
        </div>
        <div className={cn(screen(2), "right-0 bottom-0 w-[22%] overflow-hidden rounded-[clamp(.75rem,2.4vw,1.75rem)] border-4 border-ink bg-ink ink-panel shadow-overlay sm:border-[6px]")}>
          <PhoneShot name="m-watch" alt="" sizes="(min-width: 1024px) 220px, 22vw" />
        </div>
      </div>
      <div role="group" aria-label={copy.pick} className="mx-auto grid w-full max-w-5xl gap-2 md:grid-cols-3">
        {copy.places.map((p, k) => (
          <button key={p.title} type="button" aria-pressed={at === k} onClick={() => pick(k)} className={cn("flex cursor-pointer flex-col items-start gap-1 rounded-panel border p-4 text-start transition-colors", at === k ? "border-accent-line bg-surface shadow-card" : "border-transparent hover:bg-surface")}>
            <span className="flex items-center gap-2 text-sm font-medium text-accent-line"><Icon icon={ICONS[k]!} size={16} />{p.label}</span>
            <span className="text-lg font-semibold text-fg">{p.title}</span>
            <span className="text-base text-fg-2 text-pretty">{p.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
