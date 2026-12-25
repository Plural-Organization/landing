"use client";

import { Checkmark, Icon, Pin } from "@/components/lime/icon";
import type { StagesCopy } from "@/content/pages/types";
import { cn } from "@/lib/lime/utils";
import { BeforeAfter, Notes } from "./parts";
import { useLoop } from "./use-loop";

/** One paragraph pasted into five sessions, against one page all five start from. */
export default function ContextStage({ copy }: { copy: StagesCopy["context"] }) {
  const [ref, at, pick] = useLoop<HTMLDivElement>(2, 4200);
  const on = at === 1;
  return (
    <div ref={ref} className="flex flex-col gap-5">
      <BeforeAfter label={copy.toggle} before={copy.before} after={copy.after} on={on} onChange={(v) => pick(v ? 1 : 0)} />
      <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-center gap-6 sm:gap-10">
        <div className={cn("relative flex flex-col gap-2 rounded-panel border p-4 transition-all duration-500 sm:p-5", on ? "border-accent-line bg-page shadow-overlay" : "border-dashed border-line-strong opacity-40")}>
          {/* The page feeds one line, and the line feeds every session. */}
          <span aria-hidden="true" className={cn("absolute start-full top-1/2 h-px w-3 origin-left bg-accent-line transition-transform duration-300 motion-reduce:transition-none sm:w-5", on ? "scale-x-100" : "scale-x-0")} />
          <p className="flex items-center gap-1.5 text-xs font-medium text-accent-line"><Icon icon={Pin} size={16} />{copy.pinned}</p>
          <p className="text-lg leading-tight font-semibold text-fg">{copy.page}</p>
          <p className="text-sm text-fg-2 sm:text-base">{copy.pageText}</p>
        </div>
        <ul className="relative flex flex-col gap-2">
          <li aria-hidden="true" className={cn("absolute inset-y-[9%] -start-3 w-px bg-accent-line transition-transform duration-300 motion-reduce:transition-none sm:-start-5", on ? "scale-y-100 delay-200" : "scale-y-0")} />
          {copy.sessions.map((s, k) => (
            <li key={s} className="relative rounded-control border border-line bg-surface p-3 shadow-card">
              <span aria-hidden="true" className={cn("absolute end-full top-1/2 h-px w-3 origin-left bg-accent-line transition-transform duration-300 motion-reduce:transition-none sm:w-5", on ? "scale-x-100 delay-500" : "scale-x-0")} />
              <p className="truncate text-xs font-medium text-fg-2">{s}</p>
              <div className="grid">
                <p aria-hidden={on} className={cn("col-start-1 row-start-1 truncate text-sm text-danger-text transition-opacity duration-300", on && "opacity-0")}>{copy.pasted}</p>
                <p aria-hidden={!on} className={cn("col-start-1 row-start-1 flex items-center gap-1 text-sm text-fg transition-opacity duration-300", !on && "opacity-0")}><Icon icon={Checkmark} size={16} className="text-success-text" />{copy.knows}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Notes on={on} before={copy.beforeNote} after={copy.afterNote} />
    </div>
  );
}
