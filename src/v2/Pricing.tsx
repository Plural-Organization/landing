"use client";

import { Card, Chip, Label, Slider } from "@heroui/react";
import { Check, Minus } from "@phosphor-icons/react";
import { useState } from "react";
import ButtonLink from "../components/ButtonLink";
import { BorderBeam } from "../components/magicui/border-beam";
import { NumberTicker } from "../components/magicui/number-ticker";
import SectionHeading from "../components/SectionHeading";
import { COMPARE, type Plan, PLANS } from "./content";

const FREE_SEATS = 3;
const PRO_SEAT = 20;

function SeatCalculator() {
  const [seats, setSeats] = useState(8);
  const free = seats <= FREE_SEATS;
  return (
    <Card className="mx-auto mt-12 max-w-2xl rounded-3xl border border-border bg-surface p-6 shadow-none sm:p-8">
      <Slider value={seats} onChange={(v) => setSeats(v as number)} minValue={1} maxValue={50} className="w-full">
        <div className="flex items-center justify-between">
          <Label className="text-[15px] font-medium">People who prompt agents or send work</Label>
          <Slider.Output className="font-mono text-sm text-muted" />
        </div>
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb />
        </Slider.Track>
      </Slider>
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3 border-t border-separator pt-5">
        <p className="text-muted">{free ? "Team Free covers you" : "On Team Pro"}</p>
        <p className="flex items-baseline gap-1.5">
          <span className="text-4xl font-medium tracking-tight">
            $<NumberTicker value={free ? 0 : seats * PRO_SEAT} className="tracking-tight text-foreground" />
          </span>
          <span className="text-muted">/ month</span>
        </p>
      </div>
    </Card>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <Card
      className={`relative flex flex-col overflow-hidden rounded-3xl border p-6 shadow-none ${plan.featured ? "border-foreground/25 bg-surface-secondary" : "border-border bg-surface"}`}
    >
      {plan.featured && <BorderBeam size={160} duration={10} colorFrom="oklch(0.7 0.17 35)" colorTo="oklch(0.68 0.17 260)" />}
      <Card.Header className="gap-1 p-0">
        <div className="flex items-center gap-2">
          <Card.Title className="text-xl font-medium tracking-tight">{plan.name}</Card.Title>
          {plan.ribbon && <Chip size="sm" variant="soft" color="accent">{plan.ribbon}</Chip>}
        </div>
        <Card.Description className="text-[15px]">{plan.blurb}</Card.Description>
      </Card.Header>
      <p className="mt-6 flex items-baseline gap-2">
        <span className="text-4xl font-medium tracking-tight">{plan.price}</span>
        <span className="text-sm text-muted">{plan.unit}</span>
      </p>
      <ButtonLink href={plan.href} variant={plan.featured ? "primary" : "tertiary"} className="mt-6 w-full">{plan.cta}</ButtonLink>
      <Card.Content className="mt-6 p-0">
        <p className="text-sm font-semibold">{plan.headline}</p>
        <ul className="mt-3 space-y-2.5">
          {plan.features.map((f) => (
            <li key={f} className="flex gap-2.5 text-[15px] leading-snug text-muted">
              <Check size={16} weight="bold" className="mt-0.5 shrink-0 text-foreground" />
              {f}
            </li>
          ))}
        </ul>
      </Card.Content>
    </Card>
  );
}

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <Check size={16} weight="bold" className="mx-auto text-foreground" aria-label="Included" />;
  if (v === false) return <Minus size={16} className="mx-auto text-muted/50" aria-label="Not included" />;
  return <span className="text-foreground/85">{v}</span>;
}

export default function Pricing() {
  return (
    <div className="backdrop">
      <section id="pricing" aria-labelledby="pricing-title" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading id="pricing-title" align="center" lead="Free for small crews." tail="Pay per person who works.">
          You bring the model and the key. We charge for the team layer: channels, shared rooms, inbox and context.
        </SectionHeading>

        <SeatCalculator />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => <PlanCard key={p.id} plan={p} />)}
        </div>

        <div className="mt-16 overflow-x-auto rounded-3xl border border-border bg-surface">
          <table className="w-full min-w-[720px] text-left text-[15px]">
            <thead>
              <tr className="border-b border-separator">
                <th className="p-5 text-sm font-medium text-muted">Compare plans</th>
                {PLANS.map((p) => <th key={p.id} className="p-5 text-center font-medium">{p.name}</th>)}
              </tr>
            </thead>
            {COMPARE.map((g) => (
              <tbody key={g.group}>
                <tr>
                  <td colSpan={5} className="px-5 pb-2 pt-6 text-xs font-medium uppercase tracking-[.14em] text-muted">{g.group}</td>
                </tr>
                {g.rows.map(([name, ...cells]) => (
                  <tr key={name} className="border-t border-separator">
                    <td className="px-5 py-3">{name}</td>
                    {cells.map((c, k) => <td key={k} className="px-5 py-3 text-center"><Cell v={c} /></td>)}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </section>
    </div>
  );
}
