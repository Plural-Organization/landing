"use client";

import Image from "next/image";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/lime/ui/tabs";
import { useI18n } from "@/i18n/context";

// The real app, not a drawing of it: screenshots of the shared UI (plural/app) with a demo organization.
// Retake them in public/shots/v4 when the app's layout changes.

const VIEWS = ["handoff", "room", "chat", "context", "mission"] as const;
// The capture each tab shows.
const FILE: Record<(typeof VIEWS)[number], string> = { handoff: "handoff-ask", room: "approval", chat: "chat", context: "context", mission: "mission" };

export default function Workspace() {
  const { t } = useI18n();
  const w = t.workspace;
  const [view, setView] = useState<(typeof VIEWS)[number]>("handoff");
  return (
    <Tabs value={view} onValueChange={(v) => setView(v as typeof view)} className="gap-6">
      <TabsList aria-label={w.tabs} className="mx-auto w-auto max-w-full justify-start max-sm:overflow-x-auto max-sm:overflow-y-hidden sm:justify-center">
        {VIEWS.map((v) => <TabsTrigger key={v} value={v} className="shrink-0">{w.views[v]}</TabsTrigger>)}
      </TabsList>

      {/* On a phone the picture keeps a readable size and scrolls sideways. */}
      <div className="overflow-x-auto rounded-sheet border border-line bg-page shadow-card">
        {VIEWS.map((v) => (
          <TabsContent key={v} value={v}>
            <Image
              src={`/shots/v4/${FILE[v]}.png`}
              alt={w.shots[v]}
              width={2560}
              height={1600}
              sizes="(min-width: 1152px) 1050px, (min-width: 704px) 92vw, 704px"
              loading={v === "handoff" ? "eager" : "lazy"}
              className="block h-auto w-full min-w-[44rem]"
            />
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}
