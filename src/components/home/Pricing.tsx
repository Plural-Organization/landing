"use client";

import { useState } from "react";
import { Add, Checkmark, Icon, Subtract } from "@/components/lime/icon";
import { formatAmount } from "@/components/lime/ui/amount";
import { Button, buttonVariants } from "@/components/lime/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/lime/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/lime/ui/table";
import { cn } from "@/lib/lime/utils";
import { COMPARE, type Plan, PLANS } from "@/v2/content";

const FREE_SEATS = 3;
const PRO_SEAT = 20;

/** How much the team pays: up to three people is Team Free, more is Team Pro per active contributor. */
function SeatCounter() {
  const [seats, setSeats] = useState(8);
  const set = (v: number) => setSeats(Math.max(1, Math.min(200, v)));
  const free = seats <= FREE_SEATS;
  return (
    <div className="flex flex-col items-center gap-4 rounded-sheet bg-surface p-6 text-center sm:p-8">
      <h3 className="text-lg font-semibold text-fg">How many people prompt agents on your team?</h3>
      <div className="flex items-center gap-4">
        <Button variant="secondary" size="icon" aria-label="One person fewer" disabled={seats <= 1} onClick={() => set(seats - 1)}>
          <Icon icon={Subtract} size={20} />
        </Button>
        <output aria-live="polite" className="min-w-16 text-3xl font-semibold tabular-nums">{seats}</output>
        <Button variant="secondary" size="icon" aria-label="One person more" onClick={() => set(seats + 1)}>
          <Icon icon={Add} size={20} />
        </Button>
      </div>
      <p className="text-base text-fg">
        {free
          ? `Team Free covers ${seats === 1 ? "you" : `all ${seats}`}: ${formatAmount(0, { compact: true })} a month.`
          : `Team Pro for ${seats} people is ${formatAmount(seats * PRO_SEAT, { compact: true })} a month.`}
      </p>
      <p className="text-sm text-fg-2">Viewers and guests are free. You bring the model and its key.</p>
    </div>
  );
}

function price(plan: Plan) {
  if (plan.id === "enterprise") return "Custom";
  return formatAmount(plan.id === "team-pro" ? PRO_SEAT : 0, { compact: true });
}

function PlanCard({ plan }: { plan: Plan }) {
  const featured = !!plan.featured;
  return (
    <Card variant={featured ? "glow" : "outline"} className="gap-5 p-6">
      <div className="flex flex-col gap-1">
        <CardTitle className="text-lg">{plan.name}</CardTitle>
        <CardDescription className={featured ? undefined : "text-fg-2"}>{plan.blurb}</CardDescription>
      </div>
      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-3xl font-semibold tabular-nums">{price(plan)}</span>
        <span className={cn("text-sm", featured ? "text-on-accent" : "text-fg-2")}>{plan.unit}</span>
      </p>
      <a href={plan.href} className={cn(buttonVariants({ variant: featured ? "solid" : "secondary" }), "w-full")}>{plan.cta}</a>
      <ul className="flex flex-col gap-2 text-sm">
        <li className="font-medium">{plan.headline}</li>
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Icon icon={Checkmark} size={16} className="mt-0.5" />
            {f}
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <Icon icon={Checkmark} size={16} label="Included" className="mx-auto" />;
  if (v === false) return <Icon icon={Subtract} size={16} label="Not included" className="mx-auto text-fg-3" />;
  return <span className="text-sm text-fg">{v}</span>;
}

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
        <h2 id="pricing-title" className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">Free for a crew of three</h2>
        <p className="text-base text-fg-2">Pay only for the people who prompt agents in shared rooms. Everyone else watches for free.</p>
      </div>

      <div className="mx-auto mt-10 max-w-xl">
        <SeatCounter />
      </div>

      <div className="mt-12 grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {PLANS.map((p) => <PlanCard key={p.id} plan={p} />)}
      </div>

      <div className="mt-16 flex flex-col gap-4">
        <h3 className="text-xl font-semibold text-fg">Compare plans</h3>
        <div className="overflow-x-auto">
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
      </div>
    </section>
  );
}
