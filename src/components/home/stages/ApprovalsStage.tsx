"use client";

import { useState } from "react";
import { CheckmarkFilled, ErrorFilled, Icon, Warning } from "@/components/lime/icon";
import { Avatar } from "@/components/lime/ui/avatar";
import { Button } from "@/components/lime/ui/button";
import type { StagesCopy } from "@/content/pages/types";

type Answer = keyof StagesCopy["approvals"]["results"];

/** The real question, asked of the visitor: a guest's prompt, the command it leads to, and four ways to answer. */
export default function ApprovalsStage({ copy }: { copy: StagesCopy["approvals"] }) {
  const [answer, setAnswer] = useState<Answer | null>(null);
  const yes = answer === "once" || answer === "session";
  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* The asks behind this one. */}
      <span aria-hidden="true" className="absolute inset-x-8 -bottom-6 h-20 rounded-sheet border border-line bg-surface-2 opacity-60" />
      <span aria-hidden="true" className="absolute inset-x-4 -bottom-3 h-20 rounded-sheet border border-line bg-surface-2" />
      <div className="relative flex flex-col gap-5 rounded-sheet border border-line-strong bg-surface p-5 shadow-overlay sm:p-7">
        <div className="flex items-start gap-3">
          <Avatar name={copy.who.split(",")[0]!} size="sm" aria-hidden="true" />
          <p className="text-base text-fg"><span className="block text-sm text-fg-2">{copy.who}</span>{copy.prompt}</p>
        </div>
        <div className="flex flex-col gap-3 rounded-panel bg-page p-4">
          <p className="flex items-center gap-2 text-sm font-medium text-fg"><Icon icon={Warning} size={16} className="shrink-0 text-warn-text" />{copy.asks}</p>
          <code className="font-mono text-lg font-medium text-fg">{copy.command}</code>
          <p className="text-sm text-fg-2">{copy.why}</p>
        </div>
        <div className="grid">
          <div className={`col-start-1 row-start-1 grid content-start gap-2 sm:grid-cols-2 ${answer ? "invisible" : ""}`}>
            <Button variant="primary" onClick={() => setAnswer("once")}>{copy.once}</Button>
            <Button variant="secondary" onClick={() => setAnswer("session")}>{copy.session}</Button>
            <Button variant="outline" onClick={() => setAnswer("reject")}>{copy.reject}</Button>
            <Button variant="ghost" onClick={() => setAnswer("block")}>{copy.block}</Button>
          </div>
          <div role="status" className="col-start-1 row-start-1 flex flex-col items-start justify-between gap-3">
            {answer && (
              <>
                <p className="flex items-start gap-2 text-base font-medium text-fg">
                  <Icon icon={yes ? CheckmarkFilled : ErrorFilled} size={20} className={`mt-0.5 shrink-0 ${yes ? "text-success-text" : "text-danger-text"}`} />
                  {copy.results[answer]}
                </p>
                <Button variant="outline" size="sm" onClick={() => setAnswer(null)}>{copy.again}</Button>
              </>
            )}
          </div>
        </div>
        <p className={`text-sm text-fg-2 ${answer ? "invisible" : ""}`}>{copy.waiting}</p>
      </div>
    </div>
  );
}
