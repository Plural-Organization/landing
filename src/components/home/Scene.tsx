"use client";

import { useEffect, useRef, useState } from "react";
import LogoMark from "@/components/LogoMark";
import { Message } from "@/components/lime/ai/message";
import { ToolCall } from "@/components/lime/ai/tool-call";
import { Avatar } from "@/components/lime/ui/avatar";
import { Button } from "@/components/lime/ui/button";
import type { Beat } from "@/content/pages/types";
import { cn } from "@/lib/lime/utils";

function Line({ beat }: { beat: Beat }) {
  if ("who" in beat) {
    return (
      <div className="flex flex-col items-end gap-1">
        <span className="flex items-center gap-2 text-sm font-medium text-fg">
          {beat.who}
          <Avatar name={beat.who} size="xs" aria-hidden="true" />
        </span>
        <Message from="user">{beat.say}</Message>
      </div>
    );
  }
  if ("agent" in beat) {
    return (
      <div className="flex flex-col gap-1">
        <span aria-hidden="true" className="flex items-center gap-2 text-sm font-medium text-fg">
          <LogoMark size={20} />
          {beat.agent}
        </span>
        <Message name={beat.agent}>{beat.say}</Message>
      </div>
    );
  }
  // role="none": these are lines of an example, not live updates a screen reader should announce.
  return <ToolCall role="none" status={beat.waiting ? "running" : "done"} label={beat.tool} detail={beat.detail} />;
}

/** An example conversation that plays once when it comes into view, and again on request. */
export default function Scene({ title, beats, replay, className }: { title: string; beats: Beat[]; replay: string; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [run, setRun] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry!.isIntersecting) { setRun(1); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure ref={ref} data-play={run || undefined} className={cn("scene flex min-w-0 flex-col overflow-hidden rounded-sheet border border-line bg-page text-fg shadow-card", className)}>
      <figcaption className="flex min-h-12 items-center justify-between gap-3 border-b border-line py-2 ps-4 pe-2">
        <span className="text-sm font-semibold text-fg">{title}</span>
        <Button variant="ghost" size="sm" className="shrink-0 motion-reduce:hidden" onClick={() => setRun((n) => n + 1)}>
          {replay}
        </Button>
      </figcaption>
      <ol key={run} className="flex flex-col gap-3 p-4">
        {beats.map((beat, k) => (
          <li key={k} className="beat min-w-0" style={{ "--i": k } as React.CSSProperties}>
            <Line beat={beat} />
          </li>
        ))}
      </ol>
    </figure>
  );
}
