"use client";

import { LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { ArrowRight, Branch, Icon, Laptop } from "@/components/lime/icon";
import { Button } from "@/components/lime/ui/button";
import { Status } from "@/components/lime/ui/status";
import type { StagesCopy } from "@/content/pages/types";
import { useI18n } from "@/i18n/context";
import { quote } from "@/lib/quote";

type At = "mine" | "sent" | "theirs";

/** Two computers and one half-done task. The visitor hands it over and takes it on the other side. */
export default function HandoffStage({ copy }: { copy: StagesCopy["handoff"] }) {
  const { locale } = useI18n();
  const [at, setAt] = useState<At>("mine");
  const card = (
    <motion.div layoutId="task" transition={{ type: "spring", stiffness: 170, damping: 24 }} className="relative z-10 flex flex-col gap-3 rounded-panel border border-line-strong bg-page p-4 text-start shadow-overlay">
      <p className="text-base font-semibold text-fg">{copy.task}</p>
      <div aria-hidden="true" className="grid grid-cols-6 gap-1">
        {[0, 1, 2, 3, 4, 5].map((k) => <span key={k} className={`h-1.5 rounded-full ${k < 4 ? "bg-accent" : k === 4 && at === "theirs" ? "animate-pulse bg-accent-line motion-reduce:animate-none" : "bg-surface-3"}`} />)}
      </div>
      <p className="text-sm text-fg-2">{copy.progress}</p>
      <p className="flex items-center gap-2 font-mono text-xs text-fg-2"><Icon icon={Branch} size={16} />plural/t7-checkout-address</p>
      <p className="rounded-control bg-accent-wash p-3 text-sm text-fg">{quote(copy.note, locale)}</p>
    </motion.div>
  );
  return (
    <LayoutGroup>
      <div className="grid gap-3 md:grid-cols-[1fr_4rem_1fr] md:gap-0">
        <Desk name={copy.from}>
          {at === "mine" ? card : <p className="m-auto max-w-56 text-center text-base text-fg-2">{at === "sent" ? copy.waiting : copy.free}</p>}
          {at === "mine" && <Button variant="primary" size="lg" onClick={() => setAt("sent")}>{copy.give}</Button>}
        </Desk>
        <span aria-hidden="true" className="grid place-items-center text-fg-3"><Icon icon={ArrowRight} size={24} className="max-md:rotate-90" /></span>
        <Desk name={copy.to}>
          {at === "mine" ? <p className="m-auto text-base text-fg-2">{copy.empty}</p> : card}
          {at === "sent" && <Button variant="primary" size="lg" onClick={() => setAt("theirs")}>{copy.take}</Button>}
          {at === "theirs" && (
            <div className="flex min-h-(--control-lg) flex-wrap items-center justify-between gap-2">
              <Status status="running" label={copy.working} />
              <Button variant="ghost" size="sm" onClick={() => setAt("mine")}>{copy.again}</Button>
            </div>
          )}
        </Desk>
      </div>
    </LayoutGroup>
  );
}

function Desk({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <section aria-label={name} className="flex min-w-0 flex-col rounded-sheet border border-line bg-surface shadow-card">
      <p className="flex items-center gap-2 border-b border-line px-5 py-3 text-sm font-medium text-fg-2"><Icon icon={Laptop} size={16} />{name}</p>
      <div className="flex min-h-48 flex-1 md:min-h-80 flex-col justify-between gap-4 p-4 sm:p-5">{children}</div>
    </section>
  );
}
