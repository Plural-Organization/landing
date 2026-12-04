"use client";

import { Check, Gift, Minus, Plus, Sparkle, X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { COMPARE, type Plan, PLANS } from "./content";

const FREE_SEATS = 3;
const PRO_SEAT = 20;

/** Characters on split-flap tiles; a tile flips when its character changes. */
function Flaps({ text }: { text: string }) {
  const prev = useRef(text);
  const [flip, setFlip] = useState<boolean[]>([]);
  useEffect(() => {
    const p = prev.current.padStart(text.length, " ");
    setFlip([...text].map((c, k) => c !== p[k]));
    prev.current = text;
    const t = setTimeout(() => setFlip([]), 400);
    return () => clearTimeout(t);
  }, [text]);
  return (
    <span className="inline-flex [perspective:400px]">
      {[...text].map((c, k) => (
        <span key={`${k}-${text.length}`} className="flap" data-flip={flip[k] ? "true" : "false"}>
          {c}
        </span>
      ))}
    </span>
  );
}

function SeatCalculator() {
  const [seats, setSeats] = useState(8);
  const free = seats <= FREE_SEATS;
  const total = free ? 0 : seats * PRO_SEAT;
  const set = (v: number) => setSeats(Math.max(1, Math.min(99, v)));
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-black/70 px-4 py-3 shadow-[inset_0_1px_0_rgb(255_255_255/.08)]">
        <span className="text-sm font-medium uppercase tracking-[.18em] text-mute">Your team</span>
        <button onClick={() => set(seats - 1)} aria-label="Fewer contributors" className="btn btn-dark size-10 rounded-xl p-0">
          <Minus size={16} weight="bold" />
        </button>
        <span className="display text-[2.6rem] text-lime" aria-live="polite">
          <Flaps text={String(seats).padStart(2, "0")} />
        </span>
        <button onClick={() => set(seats + 1)} aria-label="More contributors" className="btn btn-dark size-10 rounded-xl p-0">
          <Plus size={16} weight="bold" />
        </button>
        <span className="text-sm font-medium uppercase tracking-[.18em] text-mute">contributors</span>
      </div>
      <p className="display rounded-xl bg-lime px-4 py-2 text-[clamp(1.8rem,4.4vw,3.6rem)] text-black shadow-[inset_0_-4px_0_oklch(0.78_0.18_124)]">
        {free ? "FREE FOR YOUR WHOLE TEAM" : `$${total} A MONTH ON TEAM PRO`}
      </p>
      <p className="display text-[clamp(1.4rem,3.2vw,2.6rem)] text-lime/80">
        FIRST <Flaps text="3" /> CONTRIBUTORS ALWAYS <Flaps text="$0" />
      </p>
    </div>
  );
}

const TONES: Record<Plan["tone"], { card: string; feature: string; dot: string }> = {
  dark: { card: "plate", feature: "text-ink", dot: "bg-white text-black" },
  lime: {
    card: "bg-[linear-gradient(160deg,oklch(0.9_0.2_122),oklch(0.55_0.15_128)_70%,oklch(0.38_0.1_130))] text-black shadow-[0_0_80px_-20px_oklch(0.9_0.2_122/.7),inset_0_1px_0_rgb(255_255_255/.5)]",
    feature: "text-lime",
    dot: "bg-lime text-black",
  },
  pink: {
    card: "bg-[linear-gradient(160deg,oklch(0.8_0.16_352),oklch(0.6_0.22_352)_60%,oklch(0.42_0.18_352))] text-white shadow-[0_0_80px_-20px_oklch(0.7_0.22_352/.7),inset_0_1px_0_rgb(255_255_255/.4)]",
    feature: "text-pink",
    dot: "bg-pink text-white",
  },
};

function PlanCard({ plan }: { plan: Plan }) {
  const t = TONES[plan.tone];
  const light = plan.tone === "lime";
  return (
    <div className="flex flex-col">
      <div className="flex h-9 items-end justify-center gap-2 pb-2 text-sm font-semibold">
        {plan.ribbon && (
          <>
            <Gift size={16} weight="fill" className={plan.tone === "lime" ? "text-lime" : "text-pink"} />
            <span className={plan.tone === "lime" ? "text-lime" : "text-pink"}>{plan.ribbon}</span>
          </>
        )}
      </div>
      <div className={`relative overflow-hidden rounded-[26px] border border-white/10 p-6 ${t.card}`}>
        <div className="flex items-center gap-2">
          <h3 className="title text-[2.4rem]">{plan.name}</h3>
          {plan.tone === "lime" && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-black/15 px-2 py-1 text-xs font-semibold">
              <Sparkle size={12} weight="fill" /> Best value
            </span>
          )}
        </div>
        <p className={`mt-1 text-[15px] ${plan.tone === "dark" ? "text-mute" : light ? "text-black/70" : "text-white/80"}`}>{plan.blurb}</p>
        <p className="mt-6 flex items-baseline gap-2">
          <span className="title text-[3rem] leading-none">{plan.price}</span>
          <span className={`text-[15px] ${plan.tone === "dark" ? "text-mute" : light ? "text-black/70" : "text-white/80"}`}>{plan.unit}</span>
        </p>
        <a href={plan.href} className="btn btn-white mt-6 w-full">{plan.cta}</a>
      </div>
      <ul className="mt-6 px-3 text-[15px]">
        <li className="flex items-center gap-3">
          <span className={`grid size-5 place-items-center rounded-full ${t.dot}`}>
            <Plus size={11} weight="bold" />
          </span>
          <span className={`font-semibold ${t.feature}`}>{plan.headline}</span>
        </li>
        {plan.features.map((f, k) => (
          <li key={f} className="relative flex gap-3 py-[7px] pl-[9px] text-ink/90">
            <span className={`absolute left-[9px] top-0 w-3 border-l border-white/25 ${k === plan.features.length - 1 ? "h-1/2 rounded-bl-md border-b" : "h-full"}`} />
            <span className={`absolute left-[9px] top-1/2 h-px w-3 bg-white/25 ${k === plan.features.length - 1 ? "hidden" : ""}`} />
            <span className="pl-6">{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <Check size={18} weight="bold" className="mx-auto text-lime" aria-label="Included" />;
  if (v === false) return <X size={16} className="mx-auto text-white/25" aria-label="Not included" />;
  return <span className="text-ink/90">{v}</span>;
}

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 px-2 py-10 md:px-4">
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[32px] border border-white/10 bg-[radial-gradient(120%_70%_at_50%_0%,oklch(0.62_0.16_125)_0%,oklch(0.24_0.06_125)_40%,var(--color-page)_75%)]">
        {/* A receding grid floor, for the arcade feel. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] [mask-image:linear-gradient(black,transparent)] [perspective:600px]">
          <div className="absolute inset-x-[-50%] top-[-10%] h-[160%] origin-top [transform:rotateX(62deg)] bg-[linear-gradient(rgb(255_255_255/.08)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.08)_1px,transparent_1px)] bg-[size:64px_64px]" />
        </div>

        <div className="relative px-4 pb-20 pt-16 md:px-10">
          <SeatCalculator />

          <div className="mt-24 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="title text-5xl md:text-6xl">All plans</h2>
              <p className="mt-3 text-lg text-mute">For one person, a crew of three, or the whole company. You bring the model.</p>
            </div>
            <p className="chip h-10 self-start bg-black/40 md:self-auto">
              <span className="size-2 rounded-full bg-lime shadow-[0_0_8px_var(--color-lime)]" />
              Viewers and guests never count as seats
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {PLANS.map((p) => <PlanCard key={p.id} plan={p} />)}
          </div>

          <div className="plate mt-20 overflow-x-auto rounded-[24px]">
            <table className="w-full min-w-[720px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-line">
                  <th className="p-5 font-medium text-mute">Compare plans</th>
                  {PLANS.map((p) => (
                    <th key={p.id} className={`p-5 text-center title text-lg ${p.tone === "lime" ? "text-lime" : p.tone === "pink" ? "text-pink" : ""}`}>{p.name}</th>
                  ))}
                </tr>
              </thead>
              {COMPARE.map((g) => (
                <tbody key={g.group}>
                  <tr>
                    <td colSpan={5} className="px-5 pb-2 pt-6 text-xs font-semibold uppercase tracking-[.18em] text-mute">{g.group}</td>
                  </tr>
                  {g.rows.map(([name, ...cells]) => (
                    <tr key={name} className="border-t border-line/60">
                      <td className="px-5 py-3.5">{name}</td>
                      {cells.map((c, k) => (
                        <td key={k} className="px-5 py-3.5 text-center"><Cell v={c} /></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
