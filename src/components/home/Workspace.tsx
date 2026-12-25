"use client";

import { useEffect, useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/lime/ui/tabs";
import { useI18n } from "@/i18n/context";
import { PHONE, type ShotName, srcSet, WIDE } from "@/lib/shots";
import { AppShot, type PhoneName } from "./AppShot";
import { useTheme } from "./theme";

// The real app, not a drawing of it: screenshots of the shared UI (plural/app) with a demo organization.

const VIEWS = ["tasks", "room", "chapters", "handoff", "context", "mission"] as const;
type View = (typeof VIEWS)[number];
// The capture each tab shows, and the app's own phone screen for a phone, where the wide one is a strip nobody can read.
const SHOT: Record<View, [wide: ShotName, phone: PhoneName]> = {
  tasks: ["tasks", "m-tasks"],
  room: ["approval", "m-watch"],
  chapters: ["chapters", "m-chapters"],
  handoff: ["handoff-ask", "m-handoff"],
  context: ["context", "m-context"],
  mission: ["mission", "m-mission"],
};
const SIZES = "(min-width: 1152px) 1050px, 92vw";
const PHONE_SIZES = "240px";

export default function Workspace() {
  const { t } = useI18n();
  const w = t.workspace;
  const [view, setView] = useState<View>("tasks");
  const theme = useTheme();
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => { if (e!.isIntersecting) { setNear(true); seen.disconnect(); } });
    seen.observe(box.current!);
    return () => seen.disconnect();
  }, []);
  // The other tabs' captures, once the block is in view and the browser is free, so a tab opens on a ready picture.
  useEffect(() => {
    if (!near) return;
    const load = () => {
      const narrow = matchMedia("(max-width: 639px)").matches;
      for (const [wide, phone] of Object.values(SHOT)) {
        const img = new Image();
        img.fetchPriority = "low";
        img.sizes = narrow ? PHONE_SIZES : SIZES;
        img.srcset = narrow ? srcSet(phone, theme, PHONE) : srcSet(wide, theme, WIDE);
      }
    };
    const timer = setTimeout(load, 600);
    return () => clearTimeout(timer);
  }, [near, theme]);

  return (
    <Tabs ref={box} value={view} onValueChange={(v) => setView(v as View)} className="gap-6">
      <TabsList aria-label={w.tabs} className="mx-auto w-auto max-w-full justify-start max-md:overflow-x-auto max-md:overflow-y-hidden md:justify-center">
        {VIEWS.map((v) => <TabsTrigger key={v} value={v} className="shrink-0">{w.views[v]}</TabsTrigger>)}
      </TabsList>

      <div className="overflow-hidden rounded-sheet border border-line bg-page shadow-card max-sm:mx-auto max-sm:w-full max-sm:max-w-[15rem]">
        {VIEWS.map((v) => (
          <TabsContent key={v} value={v}>
            <AppShot name={SHOT[v][0]} phone={SHOT[v][1]} alt={w.shots[v]} sizes={SIZES} phoneSizes={PHONE_SIZES} className="shot-phone" />
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}
