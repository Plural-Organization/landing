"use client";

import { useEffect, useState } from "react";
import { PROMO } from "./promo";
import Flaps from "./Flaps";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
}

/** Time left until the real end of the offer. Renders nothing on the server, then ticks each second. */
export function useTimeLeft() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const end = Date.parse(PROMO.endsAt);
    const tick = () => setLeft(end - Date.now());
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return left;
}

export function shortLeft(ms: number) {
  const [d = 0, h = 0, m = 0] = parts(ms);
  return d > 0 ? `${d}d ${h}h` : `${h}h ${m}m`;
}

export default function Countdown({ ms }: { ms: number }) {
  const [d, h, m, s] = parts(ms).map((v) => String(v).padStart(2, "0"));
  const unit = (v: string, u: string, label: string) => (
    <span className="flex items-end gap-1">
      <Flaps text={v} />
      <span className="hidden pb-1 text-xs font-medium text-fg-3 sm:inline" aria-hidden="true">{u}</span>
      <span className="sr-only">{label}</span>
    </span>
  );
  return (
    <p role="timer" aria-label={`Offer ends in ${Number(d)} days ${Number(h)} hours ${Number(m)} minutes`} className="caps loud flex items-end gap-1 sm:gap-3">
      {unit(d!, "d", "days")}:{unit(h!, "h", "hours")}:{unit(m!, "m", "minutes")}:{unit(s!, "s", "seconds")}
    </p>
  );
}
