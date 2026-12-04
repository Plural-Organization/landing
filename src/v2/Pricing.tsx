"use client";

import { Check, Gift, Minus, Plus } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { COMPARE, type Plan, PLANS } from "./content";
import { PEOPLE_COLORS, PixelPerson } from "./Pixel";

const CREW = [PEOPLE_COLORS.alia, PEOPLE_COLORS.bek, PEOPLE_COLORS.cleo, PEOPLE_COLORS.host];
const SHOWN = 12;

const FREE_SEATS = 3;
const PRO_SEAT = 20;
const BLUE = "oklch(0.68 0.17 260)";

/** Characters on split-flap tiles; a tile flips when its character changes. */
function Flaps({ text }: { text: string }) {
  const prev = useRef(text);
  const [flip, setFlip] = useState<boolean[]>([]);
  useEffect(() => {
    const before = prev.current.padStart(text.length, " ");
    setFlip([...text].map((c, k) => c !== before[k]));
    prev.current = text;
    const t = setTimeout(() => setFlip([]), 420);
    return () => clearTimeout(t);
  }, [text]);
  return (
    <span className="inline-flex gap-[.06em] [perspective:400px]">
      {[...text].map((c, k) => (
        <span key={`${k}-${text.length}`} className="flap" data-flip={flip[k] ? "true" : "false"}>{c}</span>
      ))}
    </span>
  );
}

function SeatCounter() {
  const [seats, setSeats] = useState(8);
  const free = seats <= FREE_SEATS;
  const set = (v: number) => setSeats(Math.max(1, Math.min(99, v)));
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <p className="caps text-[1.9rem] sm:text-5xl md:text-[3.4rem]">
        Your crew of <span className="sticker align-middle text-[.8em]">3</span> plays free
      </p>
      {/* The team, one pixel person per seat; the first three stand on the free tile. */}
      <div aria-hidden="true" className="flex min-h-[64px] flex-wrap items-end justify-center gap-x-2 gap-y-3">
        {Array.from({ length: Math.min(seats, SHOWN) }, (_, k) => (
          <span key={k} className={`flex flex-col items-center ${k === FREE_SEATS ? "ml-4" : ""}`}>
            <PixelPerson color={CREW[k % CREW.length]!} size={44} bob delay={k * 0.17} />
            <span className={`mt-1 h-1.5 w-8 rounded-full ${k < FREE_SEATS ? "bg-[oklch(0.78_0.13_165)]" : "bg-white/15"}`} />
          </span>
        ))}
        {seats > SHOWN && <span className="caps mb-3 text-2xl text-muted">+{seats - SHOWN}</span>}
      </div>
      <div className="raised-dark flex items-center gap-3 rounded-2xl px-3 py-2.5 sm:gap-4 sm:px-4">
        <span className="hidden text-xs font-semibold uppercase tracking-[.18em] text-muted sm:inline">Team size</span>
        <button onClick={() => set(seats - 1)} aria-label="Fewer people" className="raised raised-dark grid size-10 place-items-center rounded-full">
          <Minus size={16} weight="bold" />
        </button>
        <span className="caps text-[2.6rem]" aria-live="polite" aria-label={`${seats} people`}>
          <Flaps text={String(seats).padStart(2, "0")} />
        </span>
        <button onClick={() => set(seats + 1)} aria-label="More people" className="raised raised-dark grid size-10 place-items-center rounded-full">
          <Plus size={16} weight="bold" />
        </button>
        <span className="hidden text-xs font-semibold uppercase tracking-[.18em] text-muted sm:inline">people</span>
      </div>
      <p className="raised-light caps rounded-full px-6 py-3 text-[1.2rem] sm:text-[1.8rem]">
        {free ? "$0 · Team Free covers you" : <>${seats * PRO_SEAT} a month on Team Pro</>}
      </p>
    </div>
  );
}

const SHELL: Record<string, string> = {
  plain: "raised-dark",
  featured: "bg-[linear-gradient(165deg,oklch(1_0_0),oklch(0.86_0_0))] text-[oklch(0.14_0_0)] shadow-[inset_0_1px_0_#fff,inset_0_-3px_0_oklch(0.75_0_0),0_4px_0_oklch(0.45_0_0),0_0_90px_-20px_oklch(1_0_0/.45)]",
  enterprise: "bg-[linear-gradient(165deg,oklch(0.74_0.14_260),oklch(0.5_0.17_262)_70%,oklch(0.36_0.12_264))] text-white shadow-[inset_0_1px_0_oklch(1_0_0/.35),0_4px_0_oklch(0.28_0.1_264),0_0_90px_-24px_oklch(0.68_0.17_260)]",
};

function PlanCard({ plan }: { plan: Plan }) {
  const kind = plan.featured ? "featured" : plan.id === "enterprise" ? "enterprise" : "plain";
  const sub = kind === "featured" ? "text-black/60" : kind === "enterprise" ? "text-white/75" : "text-muted";
  return (
    <div className="flex flex-col">
      <p className="flex h-8 items-end justify-center gap-1.5 pb-2 text-sm font-semibold">
        {plan.ribbon && <><Gift size={15} weight="fill" /> {plan.ribbon}</>}
        {kind === "enterprise" && <><Gift size={15} weight="fill" style={{ color: BLUE }} /> <span style={{ color: BLUE }}>Security first</span></>}
      </p>
      <div className={`rounded-[26px] p-5 ${SHELL[kind]}`}>
        <h3 className="caps text-[1.7rem]">{plan.name}</h3>
        <p className={`mt-1 text-[15px] ${sub}`}>{plan.blurb}</p>
        <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
          <span className="caps text-[2.4rem]">{plan.price}</span>
          <span className={`text-sm leading-tight ${sub}`}>{plan.unit}</span>
        </p>
        <a
          href={plan.href}
          className={`raised mt-5 flex h-12 items-center justify-center rounded-full font-semibold no-underline ${kind === "featured" ? "bg-[oklch(0.16_0_0)] text-white shadow-[inset_0_1px_0_oklch(1_0_0/.15),0_3px_0_oklch(0.05_0_0)]" : "raised-light"}`}
        >
          {plan.cta}
        </a>
      </div>
      <ul className="mt-5 px-2 text-[15px]">
        <li className="flex items-center gap-2.5 font-semibold">
          <span className="grid size-5 place-items-center rounded-full bg-foreground text-background"><Plus size={11} weight="bold" /></span>
          {plan.headline}
        </li>
        {plan.features.map((f, k) => {
          const last = k === plan.features.length - 1;
          return (
            <li key={f} className="relative py-[6px] pl-[34px] text-foreground/80">
              <span aria-hidden="true" className={`absolute left-[9px] top-0 w-3 border-l border-white/20 ${last ? "h-1/2 rounded-bl-md border-b" : "h-full"}`} />
              {!last && <span aria-hidden="true" className="absolute left-[9px] top-1/2 h-px w-3 bg-white/20" />}
              {f}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <Check size={16} weight="bold" className="mx-auto text-foreground" aria-label="Included" />;
  if (v === false) return <Minus size={16} className="mx-auto text-muted/40" aria-label="Not included" />;
  return <span className="text-foreground/85">{v}</span>;
}

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-28 px-2 py-10 sm:px-4">
      <div className="relative isolate mx-auto max-w-[1440px] overflow-hidden rounded-[32px] border border-border bg-[radial-gradient(110%_60%_at_50%_0%,oklch(0.3_0.004_286),var(--background)_70%)]">
        {/* A grid floor running off into the distance, like an arcade stage. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] [mask-image:linear-gradient(black,transparent)] [perspective:600px]">
          <div className="absolute inset-x-[-50%] top-[-12%] h-[170%] origin-top [transform:rotateX(64deg)] bg-[linear-gradient(oklch(1_0_0/.09)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/.09)_1px,transparent_1px)] bg-[size:64px_64px]" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(35%_30%_at_12%_20%,oklch(0.62_0.17_35/.18),transparent),radial-gradient(35%_30%_at_88%_20%,oklch(0.6_0.17_260/.18),transparent)]" />

        <div className="px-4 pb-16 pt-14 sm:px-8 md:pb-20 md:pt-20">
          <SeatCounter />

          <div className="mt-20 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 id="pricing-title" className="caps text-4xl md:text-5xl">All plans</h2>
              <p className="mt-2 text-lg text-muted">For one person, a crew of three, or the whole company. You bring the model.</p>
            </div>
            <p className="raised-dark inline-flex h-10 items-center gap-2 self-start rounded-xl px-3.5 text-sm md:self-auto">
              <span className="size-2 rounded-full bg-[oklch(0.78_0.13_165)]" aria-hidden="true" /> Viewers never take a seat
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {PLANS.map((p) => <PlanCard key={p.id} plan={p} />)}
          </div>

          <div className="raised-dark mt-16 overflow-x-auto rounded-3xl">
            <table className="w-full min-w-[720px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-separator">
                  <th className="p-5 text-sm font-medium text-muted">Compare plans</th>
                  {PLANS.map((p) => <th key={p.id} className="caps p-5 text-center text-sm">{p.name}</th>)}
                </tr>
              </thead>
              {COMPARE.map((g) => (
                <tbody key={g.group}>
                  <tr>
                    <td colSpan={5} className="px-5 pb-2 pt-6 text-xs font-semibold uppercase tracking-[.16em] text-muted">{g.group}</td>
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
        </div>
      </div>
    </section>
  );
}
