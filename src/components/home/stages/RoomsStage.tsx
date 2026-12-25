"use client";

import { Icon, ViewOff } from "@/components/lime/icon";
import { Avatar } from "@/components/lime/ui/avatar";
import { Status } from "@/components/lime/ui/status";
import type { StagesCopy } from "@/content/pages/types";
import { cn } from "@/lib/lime/utils";
import { BeforeAfter, Notes } from "./parts";
import { useLoop } from "./use-loop";

/** Four closed doors that open: the same sessions, seen by nobody and seen by the team. */
export default function RoomsStage({ copy }: { copy: StagesCopy["rooms"] }) {
  const [ref, at, pick] = useLoop<HTMLDivElement>(2, 4600);
  const on = at === 1;
  return (
    <div ref={ref} className="flex flex-col items-center gap-6">
      <BeforeAfter label={copy.toggle} before={copy.before} after={copy.after} on={on} onChange={(v) => pick(v ? 1 : 0)} />
      <ul className="grid w-full grid-cols-2 gap-3 lg:grid-cols-4">
        {copy.tiles.map((r, k) => (
          <li key={r.who} className="door">
            <div className="door__leaf" data-open={on} style={{ transitionDelay: `${k * 90}ms` }}>
              <div aria-hidden={on} className="door__side items-center justify-center gap-3 bg-surface-2 text-center text-fg-2">
                <Icon icon={ViewOff} size={24} />
                <p className="text-sm"><b className="block text-base font-semibold text-fg">{r.who}</b>{copy.closed}</p>
              </div>
              {/* The first two are on the same bug: they carry the accent, so the eye finds the pair. */}
              <div aria-hidden={!on} className={cn("door__side door__side--in justify-between gap-3 bg-surface", k < 2 && "border-accent-line")}>
                <p className="flex items-center gap-2 text-sm font-medium text-fg"><Avatar name={r.who} size="xs" />{r.who}</p>
                <p className="text-base leading-snug font-medium text-fg text-pretty">{r.doing}</p>
                <Status status={r.state === "waiting" ? "queued" : r.state} label={r.status} />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <Notes on={on} before={copy.beforeNote} after={copy.afterNote} className="text-center" />
    </div>
  );
}
