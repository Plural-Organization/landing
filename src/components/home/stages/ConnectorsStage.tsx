"use client";

import { Icon, Password } from "@/components/lime/icon";
import { Avatar } from "@/components/lime/ui/avatar";
import type { StagesCopy } from "@/content/pages/types";
import { cn } from "@/lib/lime/utils";
import { BeforeAfter, Notes } from "./parts";
import { useLoop } from "./use-loop";

const SERVICES = ["GitHub", "Linear", "Sentry"];

/** Every copy of every key, laid out as a table: twelve in the team's configs, or three on the hub. */
export default function ConnectorsStage({ copy }: { copy: StagesCopy["connectors"] }) {
  const [ref, at, pick] = useLoop<HTMLDivElement>(2, 4200);
  const on = at === 1;
  const key = "grid size-9 place-items-center rounded-control transition-all duration-500 motion-reduce:transition-none";
  return (
    <div ref={ref} className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14">
      <div className="flex flex-col items-start gap-5">
        <BeforeAfter label={copy.toggle} before={copy.before} after={copy.after} on={on} onChange={(v) => pick(v ? 1 : 0)} />
        <p className="flex items-end gap-4">
          <span className={cn("font-(family-name:--font-display) text-[7rem] leading-[0.8] font-semibold tracking-tighter sm:text-[9rem]", on ? "text-accent-line" : "text-danger-text")}>{on ? 3 : 12}</span>
          <span className="max-w-32 text-lg leading-tight font-medium text-fg">{on ? copy.countAfter : copy.countBefore}</span>
        </p>
        <Notes on={on} before={copy.beforeNote} after={copy.afterNote} />
      </div>
      <div aria-hidden="true" className="rounded-sheet border border-line bg-surface p-3 shadow-card sm:p-6">
        <div className="grid grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))] items-center gap-y-1 text-sm">
          <span />
          {SERVICES.map((s) => <span key={s} className="text-center font-medium text-fg-2">{s}</span>)}
          <div className={cn("col-span-4 my-2 grid grid-cols-subgrid items-center rounded-panel border py-3 transition-colors duration-500", on ? "border-accent-line bg-accent-wash" : "border-dashed border-line-strong")}>
            <span className="ps-3 font-semibold text-fg">{copy.hub}</span>
            {SERVICES.map((s) => <span key={s} className={cn(key, "mx-auto", on ? "scale-110 bg-accent text-on-accent" : "text-fg-disabled")}><Icon icon={Password} size={20} /></span>)}
          </div>
          {copy.people.map((p, row) => (
            <div key={p} className="col-span-4 grid grid-cols-subgrid items-center rounded-control py-1.5">
              <span className="flex min-w-0 items-center gap-2 ps-3 font-medium text-fg"><Avatar name={p} size="xs" /><span className="truncate">{p}</span></span>
              <div className="col-span-3 grid grid-cols-3">
                {SERVICES.map((s, col) => (
                  <span key={s} style={{ gridColumn: col + 1, transitionDelay: `${(row + col) * 40}ms` }} className={cn(key, "row-start-1 mx-auto bg-danger-tint text-danger-text", on && "-translate-y-6 scale-50 opacity-0")}><Icon icon={Password} size={20} /></span>
                ))}
                <span className={cn("col-span-3 col-start-1 row-start-1 self-center text-center text-fg-2 transition-opacity duration-300", !on && "opacity-0")}>{copy.uses}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
