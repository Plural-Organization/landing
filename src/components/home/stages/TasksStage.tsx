"use client";

import { AnimatePresence, motion } from "motion/react";
import { Branch, Checkmark, CheckmarkFilled, ErrorFilled, Icon } from "@/components/lime/icon";
import { Avatar } from "@/components/lime/ui/avatar";
import { cn } from "@/lib/lime/utils";
import type { StagesCopy } from "@/content/pages/types";
import { useLoop } from "./use-loop";

/** A task from a line in the chat to a merged pull request: a track with five stops, and what is on the table at each. */
export default function TasksStage({ copy, people }: { copy: StagesCopy["tasks"]; people: { dana: string; bek: string } }) {
  const [ref, at, pick] = useLoop<HTMLDivElement>(5, 3400);
  const last = copy.stops.length - 1;
  return (
    <div ref={ref} className="overflow-hidden rounded-sheet border border-line bg-surface shadow-card">
      <div className="relative px-2 pt-6 sm:px-8 sm:pt-10">
        <span aria-hidden="true" className="absolute top-[2.375rem] right-[10%] left-[10%] h-0.5 bg-line-strong sm:top-[3.375rem]" />
        <span aria-hidden="true" className="absolute top-[2.375rem] right-[10%] left-[10%] h-0.5 origin-left bg-accent transition-transform duration-500 ease-out motion-reduce:transition-none sm:top-[3.375rem]" style={{ transform: `scaleX(${at / last})` }} />
        <ol className="relative grid grid-cols-5">
          {copy.stops.map((s, k) => (
            <li key={s.label} className="flex justify-center">
              <button type="button" onClick={() => pick(k)} aria-pressed={k === at} className="group flex min-h-11 cursor-pointer flex-col items-center gap-2 rounded-control px-1 pb-2">
                <span className={cn("grid size-7 place-items-center rounded-full border-2 text-xs font-semibold tabular-nums transition-colors", k <= at ? "border-accent bg-accent text-on-accent" : "border-line-strong bg-surface text-fg-2 group-hover:border-accent-line")}>
                  {k < at ? <Icon icon={Checkmark} size={16} /> : k + 1}
                </span>
                <span className={cn("text-[0.6875rem] font-medium sm:text-base", k === at ? "text-fg" : "text-fg-2")}>{s.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="grid items-center gap-6 p-5 sm:p-10 md:grid-cols-2 md:gap-12">
        <div className="grid">
          {copy.stops.map((s, k) => (
            <p key={s.label} aria-hidden={k !== at} className={cn("col-start-1 row-start-1 text-lg text-fg text-pretty transition-opacity duration-300 sm:text-xl", k === at ? "opacity-100" : "opacity-0")}>{s.note}</p>
          ))}
        </div>
        <div aria-hidden="true" className="grid items-center *:col-start-1 *:row-start-1">
          {/* The fullest stop holds the height, so the page below never moves. */}
          <div className="invisible flex flex-col gap-3 rounded-panel border p-5">
            <Card copy={copy} bek={people.bek} at={3} />
          </div>
          <AnimatePresence mode="wait" initial={false}>
            {at === 0 ? (
              <motion.div key="said" exit={{ opacity: 0, y: -24 }} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="flex items-start gap-3">
                <Avatar name={people.dana} size="sm" />
                <p className="rounded-panel rounded-ss-none bg-surface-2 p-4 text-base text-fg">{copy.idea}</p>
              </motion.div>
            ) : (
              <motion.div key="card" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="flex flex-col gap-3 rounded-panel border border-line-strong bg-page p-5 shadow-overlay">
                <Card copy={copy} bek={people.bek} at={at} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Card({ copy, bek, at }: { copy: StagesCopy["tasks"]; bek: string; at: number }) {
  return (
    <>
      <p className="text-lg font-semibold text-balance text-fg">{copy.task}</p>
      <p className="text-sm text-fg-2">{copy.done}</p>
      <ul className="flex flex-col gap-2 border-t border-line pt-3 text-sm text-fg">
        {at === 1 && <li className="self-start rounded-control bg-accent px-3 py-1.5 font-medium text-on-accent">{copy.add}</li>}
        {at >= 2 && <Row><Avatar name={bek} size="xs" />{copy.took}</Row>}
        {at >= 2 && <Row><Icon icon={Branch} size={16} className="text-fg-3" /><span className="font-mono text-xs">plural/t1-email-the-receipt</span></Row>}
        {at === 3 && <Row><Icon icon={ErrorFilled} size={16} className="text-danger-text" /><s className="text-fg-3">{copy.failed}</s></Row>}
        {at >= 3 && <Row><Icon icon={CheckmarkFilled} size={16} className="text-success-text" />{copy.fixed}</Row>}
        {at === 3 && <Row><Icon icon={CheckmarkFilled} size={16} className="text-success-text" />{copy.opened}</Row>}
        {at === 4 && <Row><Icon icon={CheckmarkFilled} size={16} className="text-success-text" />{copy.merged}. {copy.closed}</Row>}
      </ul>
    </>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <motion.li initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="flex min-w-0 items-center gap-2">{children}</motion.li>;
}
