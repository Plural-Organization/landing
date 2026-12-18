"use client";

import { useEffect, useState } from "react";
import { Add, Icon, Subtract } from "@/components/lime/icon";
import { formatAmount } from "@/components/lime/ui/amount";
import { Badge } from "@/components/lime/ui/badge";
import { Button } from "@/components/lime/ui/button";
import { Segmented, SegmentedItem } from "@/components/lime/ui/segmented";
import { cn } from "@/lib/lime/utils";
import { useI18n } from "@/i18n/context";
import type { Dict, PlanId } from "@/i18n/dict";
import { type Plan, PLANS } from "@/v2/content";
import { PixelPerson, type Tone } from "./Pixel";
import { SalesDialog } from "./SalesDialog";
import { FREE_SEATS, PRO_SEAT, PROMO, proPrice, promoLive } from "./promo";

const usd = (v: number) => formatAmount(v, { compact: true });

/** Whether the sale is on, known only after mount so the server and the first paint agree. */
export function useLive() {
  const [live, setLive] = useState(false);
  useEffect(() => setLive(promoLive()), []);
  return live;
}

export function BillingToggle({ annual, onChange }: { annual: boolean; onChange: (annual: boolean) => void }) {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-3">
      <Segmented aria-label={t.pricing.billing} value={annual ? "annual" : "monthly"} onValueChange={(v) => onChange(v === "annual")}>
        <SegmentedItem value="monthly">{t.pricing.monthly}</SegmentedItem>
        <SegmentedItem value="annual">{t.pricing.annual}</SegmentedItem>
      </Segmented>
      <Badge variant="accent">{t.pricing.save(PROMO.annualOff)}</Badge>
    </div>
  );
}

type Offer = { was?: number; now: number | null; unit: string; deal?: string };

function offer(plan: Plan, annual: boolean, live: boolean, t: Dict): Offer {
  const p = t.pricing;
  if (plan.id === "enterprise") return { now: null, unit: "" };
  if (plan.id !== "team-pro") return { now: 0, unit: p.plans[plan.id as PlanId].unit };
  const now = proPrice(annual, live);
  if (annual) {
    return { was: PRO_SEAT, now, unit: p.perMonthYearly, deal: p.dealYear(Math.round((1 - now / PRO_SEAT) * 100), usd((PRO_SEAT - now) * 12)) };
  }
  if (live) {
    return { was: PRO_SEAT, now, unit: p.perMonth, deal: p.deal(PROMO.proOff, usd((PRO_SEAT - now) * PROMO.months)) };
  }
  return { now, unit: p.perMonth };
}

const CTA = "relative mt-auto flex h-(--control-lg) items-center justify-center rounded-control px-4 text-base font-medium whitespace-nowrap no-underline shadow-card active:translate-y-px";

const SHELL = {
  plain: "bg-surface text-fg",
  featured: "glow glow-accent glow-still bg-accent text-on-accent",
  enterprise: "ink-panel bg-ink text-fg-inverse",
};

function PlanCard({ plan, annual, live }: { plan: Plan; annual: boolean; live: boolean }) {
  const { t, href } = useI18n();
  const text = t.pricing.plans[plan.id as PlanId];
  const o = offer(plan, annual, live, t);
  const kind = plan.featured ? "featured" : plan.id === "enterprise" ? "enterprise" : "plain";
  const sub = kind === "plain" ? "text-fg-2" : kind === "featured" ? "opacity-90" : "opacity-75";
  const [sales, setSales] = useState(false);
  return (
    <article className="rise row-span-2 grid min-w-0 grid-rows-subgrid gap-0">
      <div className={cn("flex flex-col gap-5 rounded-sheet p-6", SHELL[kind])}>
        <div className="flex flex-col gap-1">
          <h3 className="flex flex-wrap items-center gap-2 text-2xl font-semibold tracking-tight">
            {text.name}
            {text.ribbon && <Badge>{text.ribbon}</Badge>}
          </h3>
        </div>
        <p className="flex flex-wrap items-baseline gap-x-2">
          {o.was !== undefined && <s className={cn("text-2xl font-semibold", sub)}>{usd(o.was)}</s>}
          <span className="text-3xl font-semibold tabular-nums">{o.now === null ? t.pricing.custom : usd(o.now)}</span>
          <span className={cn("text-sm", sub)}>{o.unit}</span>
        </p>
        {kind === "enterprise" ? (
          <>
            <Button size="lg" variant="secondary" onClick={() => setSales(true)} className="mt-auto w-full">
              {text.cta}
            </Button>
            <SalesDialog open={sales} onOpenChange={setSales} />
          </>
        ) : (
          <a href={plan.id === "personal" ? href(plan.href) : plan.href} className={cn(CTA, "bg-fg text-fg-inverse")}>
            {text.cta}
            {o.deal && o.now !== 0 && <Badge variant="accent" className="absolute -end-2 -top-3">{o.deal}</Badge>}
          </a>
        )}
      </div>
      <ul className="mt-5 flex flex-col px-2 text-sm">
        <li className="flex items-center gap-2 pb-1 font-semibold text-fg">
          <span className="grid size-5 place-items-center rounded-full bg-ink text-fg-inverse"><Icon icon={Add} size={12} /></span>
          {text.headline}
        </li>
        {text.features.slice(0, 4).map((f, k, shown) => {
          const last = k === shown.length - 1;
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
    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
      {PLANS.map((p) => <PlanCard key={p.id} plan={p} annual={annual} live={live} />)}
    </div>
  );
}

const CREW: Tone[] = ["ink", "olive", "lime", "grey"];
const SHOWN = 12;

/** One pixel person per seat, and the total for the billing picked. */
export function CrewCounter({ annual, live }: { annual: boolean; live: boolean }) {
  const { t } = useI18n();
  const p = t.pricing;
  const [seats, setSeats] = useState(8);
  const set = (v: number) => setSeats(Math.max(1, Math.min(99, v)));
  const free = seats <= FREE_SEATS;
  const each = proPrice(annual, live);
  const total = seats * each;
  const full = seats * PRO_SEAT;
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <h2 className="text-2xl leading-tight font-semibold tracking-tight">{p.crewTitle(FREE_SEATS)}</h2>
      <p className="-mt-4 text-base text-fg-2">{p.crewNote(FREE_SEATS)}</p>
      <div aria-hidden="true" className="flex min-h-16 flex-wrap items-end justify-center gap-x-2 gap-y-3">
        {Array.from({ length: Math.min(seats, SHOWN) }, (_, k) => (
          <span key={k} className={cn("flex flex-col items-center", free && k === FREE_SEATS && "ms-4")}>
            <PixelPerson tone={CREW[k % CREW.length]} size={44} bob delay={k * 0.17} />
            <span className={cn("mt-1 h-1.5 w-8 rounded-full", free ? "bg-accent-line" : "bg-fg")} />
          </span>
        ))}
        {seats > SHOWN && <span className="mb-3 text-2xl font-semibold text-fg-3">+{seats - SHOWN}</span>}
      </div>
      <div className="flex items-center gap-4 rounded-control bg-surface px-3 py-2">
        <Button variant="secondary" size="icon" aria-label={p.fewer} disabled={seats <= 1} onClick={() => set(seats - 1)}>
          <Icon icon={Subtract} size={20} />
        </Button>
        <output aria-live="polite" aria-label={p.people(seats)} className="min-w-16 text-3xl font-semibold tabular-nums">
          {seats}
        </output>
        <Button variant="secondary" size="icon" aria-label={p.more} onClick={() => set(seats + 1)}>
          <Icon icon={Add} size={20} />
        </Button>
      </div>
      <p className="text-xl font-semibold text-fg">
        {free ? p.coversYou(usd(0)) : p.total(usd(total), seats, usd(each))}
      </p>
      {!free && total < full && (
        <p className="text-base text-fg-2">
          {annual ? p.saveYearly(usd(full - total)) : p.saveMonthly(usd(full - total), PROMO.months, usd(full))}
        </p>
      )}
    </div>
  );
}
