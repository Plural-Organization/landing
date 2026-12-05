"use client";

import { useEffect, useRef, useState } from "react";
import { buttonVariants } from "@/components/lime/ui/button";
import { cn } from "@/lib/lime/utils";
import { ArrowDown, Checkmark, Icon, Subtract } from "@/components/lime/icon";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/lime/ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/lime/ui/table";
import { COMPARE, FAQ, PLANS } from "@/v2/content";
import Countdown, { useTimeLeft } from "./Countdown";
import Header from "./Header";
import { PixelPerson, Sparkle } from "./Pixel";
import { Y2KBackdrop } from "./Y2K";
import { BillingToggle, CrewCounter, PlanCards, useLive } from "./plans";
import { PROMO } from "./promo";
import { Footer } from "./Sections";

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <Icon icon={Checkmark} size={16} label="Included" className="mx-auto" />;
  if (v === false) return <Icon icon={Subtract} size={16} label="Not included" className="mx-auto text-fg-3" />;
  return <span className="text-sm text-fg">{v}</span>;
}

/** The sale banner: the real time left, the offer, and the crew hanging around it. */
function Banner({ left }: { left: number | null }) {
  const live = left !== null && left > 0 && PROMO.on;
  return (
    <section aria-label={live ? `${PROMO.name} offer` : "Plans"} className="px-2 pt-2 sm:px-4">
      <div className="relative isolate overflow-hidden rounded-sheet border border-line bg-surface">
        <Y2KBackdrop className="absolute inset-0 -z-10" />
        <div aria-hidden="true" className="pointer-events-none absolute start-6 bottom-6 hidden items-end gap-2 lg:flex">
          <PixelPerson tone="lime" size={56} bob />
          <PixelPerson tone="ink" size={44} bob delay={0.5} />
          <Sparkle className="mb-14" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute end-6 bottom-6 hidden items-end gap-2 lg:flex">
          <Sparkle className="mb-16" tone="lime" />
          <PixelPerson tone="olive" size={48} bob delay={0.3} />
          <PixelPerson tone="grey" size={38} bob delay={0.8} />
        </div>
        <div className="flex flex-col items-center gap-5 px-4 py-14 text-center sm:py-20">
          <div className="flex flex-col items-center gap-5 rounded-sheet bg-page px-6 py-8 shadow-card sm:px-10">
          {live ? (
            <>
              <Countdown ms={left} />
              <p className="text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
                {PROMO.name}: Team Pro {PROMO.proOff}% off
              </p>
              <p className="text-lg text-fg-2">
                for {PROMO.months} months, plus {PROMO.annualOff}% off when you pay for a year.
              </p>
            </>
          ) : (
            <>
              <p className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">Free for a crew of three</p>
              <p className="text-lg text-fg-2">Then $20 a month for each person who prompts agents.</p>
            </>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PricingPage() {
  const left = useTimeLeft();
  const live = useLive();
  const [annual, setAnnual] = useState(false);
  const crew = useRef<HTMLElement>(null);
  const [crewSeen, setCrewSeen] = useState(false);
  useEffect(() => {
    const el = crew.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) setCrewSeen(true); });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-dvh">
      <Header promo={false} />
      <main>
        <Banner left={left} />

        <section aria-labelledby="plans-title" className={`${wrap} py-12 sm:py-16`}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="flex flex-col gap-2">
              <h1 id="plans-title" className="text-3xl leading-tight font-semibold tracking-tight">All plans</h1>
              <p className="text-base text-fg-2">For one person, a crew of three or the whole company. You bring the model.</p>
            </div>
            <BillingToggle annual={annual} onChange={setAnnual} />
          </div>
          <div className="mt-10">
            <PlanCards annual={annual} live={live} />
          </div>
        </section>

        <section id="crew" ref={crew} aria-label="Price for your team" className={`${wrap} scroll-mt-20 py-12`}>
          <div className="rounded-sheet bg-surface px-4 py-12 sm:px-8">
            <CrewCounter annual={annual} live={live} />
          </div>
        </section>

        <section aria-labelledby="compare-title" className={`${wrap} py-12`}>
          <h2 id="compare-title" className="text-xl font-semibold">Compare plans</h2>
          <div className="mt-4 overflow-x-auto">
            <Table className="min-w-xl">
              <TableHeader>
                <TableRow>
                  <TableHead>Feature</TableHead>
                  {PLANS.map((p) => <TableHead key={p.id} className="text-center">{p.name}</TableHead>)}
                </TableRow>
              </TableHeader>
              {COMPARE.map((g) => (
                <TableBody key={g.group}>
                  <TableRow>
                    <TableHead scope="colgroup" colSpan={5} className="pt-6 text-sm font-semibold text-fg">{g.group}</TableHead>
                  </TableRow>
                  {g.rows.map(([name, ...cells]) => (
                    <TableRow key={name}>
                      <TableCell>{name}</TableCell>
                      {cells.map((c, k) => <TableCell key={k} className="text-center"><Cell v={c} /></TableCell>)}
                    </TableRow>
                  ))}
                </TableBody>
              ))}
            </Table>
          </div>
        </section>

        <section aria-labelledby="billing-faq" className={`${wrap} py-12 sm:py-16`}>
          <div className="grid gap-8 md:grid-cols-3">
            <h2 id="billing-faq" className="text-2xl leading-tight font-semibold tracking-tight">Questions about billing</h2>
            <Accordion className="md:col-span-2">
              {FAQ.map((f) => (
                <AccordionItem key={f.q}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
      <Footer />

      {!crewSeen && (
        <a href="#crew" className={cn(buttonVariants({ size: "lg" }), "fixed end-4 bottom-4 z-10")}>
          Pick your plan in 30 seconds
          <Icon icon={ArrowDown} size={16} />
        </a>
      )}
    </div>
  );
}
