"use client";

import { useEffect, useState } from "react";
import { Add, Icon, Subtract } from "@/components/lime/icon";
import { formatAmount } from "@/components/lime/ui/amount";
import { Button } from "@/components/lime/ui/button";
import { Segmented, SegmentedItem } from "@/components/lime/ui/segmented";
import { cn } from "@/lib/lime/utils";
import { type Plan, PLANS } from "@/v2/content";
import Flaps from "./Flaps";
import { PixelPerson, type Tone } from "./Pixel";
import { FREE_SEATS, PRO_SEAT, PROMO, proPrice, promoLive } from "./promo";

const usd = (v: number) => formatAmount(v, { compact: true });

/** Whether the sale is on, known only after mount so the server and the first paint agree. */
export function useLive() {
  const [live, setLive] = useState(false);
  useEffect(() => setLive(promoLive()), []);
  return live;
}

export function BillingToggle({ annual, onChange }: { annual: boolean; onChange: (annual: boolean) => void }) {
  return (
    <div className="flex items-center gap-3">
      <Segmented aria-label="Billing" value={annual ? "annual" : "monthly"} onValueChange={(v) => onChange(v === "annual")}>
        <SegmentedItem value="monthly">Monthly</SegmentedItem>
        <SegmentedItem value="annual">Annual</SegmentedItem>
      </Segmented>
      <span className="sticker">Save {PROMO.annualOff}%</span>
    </div>
  );
}

type Offer = { was?: number; now: number | null; unit: string; deal?: string; perk?: string };

function offer(plan: Plan, annual: boolean, live: boolean): Offer {
  if (plan.id === "enterprise") return { now: null, unit: "talk to us", perk: "Security reviews first" };
  if (plan.id !== "team-pro") return { now: 0, unit: plan.unit, deal: "Free forever" };
  const now = proPrice(annual, live);
  if (annual) {
    return { was: PRO_SEAT, now, unit: "per person / month, billed yearly", deal: `−${PROMO.annualOff}% · save ${usd((PRO_SEAT - now) * 12)}/yr`, perk: live ? `Monthly is ${PROMO.proOff}% off this week` : undefined };
  }
  if (live) {
    return { was: PRO_SEAT, now, unit: `per person / month for ${PROMO.months} months`, deal: `−${PROMO.proOff}% · save ${usd((PRO_SEAT - now) * PROMO.months)}`, perk: `${PROMO.proOff}% off for ${PROMO.months} months` };
  }
  return { now, unit: "per person / month" };
}

const SHELL = {
  plain: "bg-surface text-fg",
  featured: "glow glow-accent glow-still bg-accent text-on-accent lit",
  enterprise: "bg-ink text-fg-inverse",
};

function PlanCard({ plan, annual, live }: { plan: Plan; annual: boolean; live: boolean }) {
  const o = offer(plan, annual, live);
  const kind = plan.featured ? "featured" : plan.id === "enterprise" ? "enterprise" : "plain";
  const sub = kind === "plain" ? "text-fg-2" : "opacity-75";
  return (
    <article className="flex min-w-0 flex-col">
      <p className="flex h-8 items-center gap-1.5 text-sm font-medium text-fg">{o.perk && <><span className="sticker">Deal</span>{o.perk}</>}</p>
      <div className={cn("flex flex-col gap-5 rounded-sheet p-6", SHELL[kind])}>
        <div className="flex flex-col gap-1">
          <h3 className="flex flex-wrap items-center gap-2 text-2xl font-semibold tracking-tight">
            {plan.name}
            {plan.ribbon && <span className="sticker sticker-ink">{plan.ribbon}</span>}
          </h3>
          <p className={cn("text-sm", sub)}>{plan.blurb}</p>
        </div>
        <p className="flex flex-wrap items-baseline gap-x-2">
          {o.was !== undefined && <s className={cn("text-2xl font-semibold", sub)}>{usd(o.was)}</s>}
          <span className="text-3xl font-semibold tabular-nums">{o.now === null ? "Custom" : usd(o.now)}</span>
          <span className={cn("text-sm", sub)}>{o.unit}</span>
        </p>
        <a href={plan.href} className={cn("relative flex h-(--control-lg) items-center justify-center rounded-control px-4 text-base font-medium whitespace-nowrap no-underline shadow-card active:translate-y-px", kind === "enterprise" ? "bg-page text-fg" : "bg-fg text-fg-inverse")}>
          {plan.cta}
          {o.deal && <span className="sticker absolute -end-2 -top-3">{o.deal}</span>}
        </a>
      </div>
      <ul className="mt-5 flex flex-col px-2 text-sm">
        <li className="flex items-center gap-2 pb-1 font-semibold text-fg">
          <span className="grid size-5 place-items-center rounded-full bg-ink text-fg-inverse"><Icon icon={Add} size={12} /></span>
          {plan.headline}
        </li>
        {plan.features.map((f, k) => {
          const last = k === plan.features.length - 1;
          return (
            <li key={f} className="relative py-1.5 ps-8 text-fg-2">
              <span aria-hidden="true" className={cn("absolute start-2.5 top-0 w-3 border-s border-line-strong", last ? "h-1/2 rounded-es-md border-b" : "h-full")} />
              {!last && <span aria-hidden="true" className="absolute start-2.5 top-1/2 h-px w-3 bg-line-strong" />}
              {f}
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export function PlanCards({ annual, live }: { annual: boolean; live: boolean }) {
  return (
    <div className="grid items-start gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {PLANS.map((p) => <PlanCard key={p.id} plan={p} annual={annual} live={live} />)}
    </div>
  );
}

const CREW: Tone[] = ["ink", "olive", "lime", "grey"];
const SHOWN = 12;

/** The arcade bit: one pixel person per seat, split-flap digits and the total for the billing picked. */
export function CrewCounter({ annual, live }: { annual: boolean; live: boolean }) {
  const [seats, setSeats] = useState(8);
  const set = (v: number) => setSeats(Math.max(1, Math.min(99, v)));
  const free = seats <= FREE_SEATS;
  const each = proPrice(annual, live);
  const total = seats * each;
  const full = seats * PRO_SEAT;
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <p className="caps loud">
        Your crew of <span className="sticker sticker-big align-middle">{FREE_SEATS}</span> plays free
      </p>
      <div aria-hidden="true" className="flex min-h-16 flex-wrap items-end justify-center gap-x-2 gap-y-3">
        {Array.from({ length: Math.min(seats, SHOWN) }, (_, k) => (
          <span key={k} className={cn("flex flex-col items-center", k === FREE_SEATS && "ms-4")}>
            <PixelPerson tone={CREW[k % CREW.length]} size={44} bob delay={k * 0.17} />
            <span className={cn("mt-1 h-1.5 w-8 rounded-full", k < FREE_SEATS ? "bg-accent-line" : "bg-surface-3")} />
          </span>
        ))}
        {seats > SHOWN && <span className="caps mb-3 text-2xl text-fg-3">+{seats - SHOWN}</span>}
      </div>
      <div className="flex items-center gap-4 rounded-control bg-surface px-3 py-2">
        <Button variant="secondary" size="icon" aria-label="One person fewer" disabled={seats <= 1} onClick={() => set(seats - 1)}>
          <Icon icon={Subtract} size={20} />
        </Button>
        <output aria-live="polite" aria-label={`${seats} people`} className="caps loud">
          <Flaps text={String(seats).padStart(2, "0")} />
        </output>
        <Button variant="secondary" size="icon" aria-label="One person more" onClick={() => set(seats + 1)}>
          <Icon icon={Add} size={20} />
        </Button>
      </div>
      <p className="caps rounded-control bg-ink px-6 py-3 text-lg text-fg-inverse sm:text-2xl">
        {free ? `${usd(0)} · Team Free covers you` : `${usd(total)} a month on Team Pro`}
      </p>
      {!free && total < full && (
        <p className="text-base text-fg-2">
          You save {usd(full - total)} a month{annual ? ", billed yearly" : ` for the first ${PROMO.months} months, then ${usd(full)}`}.
        </p>
      )}
    </div>
  );
}
