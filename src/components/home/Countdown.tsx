"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/context";
import type { Dict } from "@/i18n/dict";
import { PROMO } from "./promo";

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

export function shortLeft(ms: number, t: Dict) {
  const [d = 0, h = 0, m = 0] = parts(ms);
  return t.time.short(d, h, m);
}

export default function Countdown({ ms }: { ms: number }) {
  const { t } = useI18n();
  const [d, h, m, s] = parts(ms).map((v) => String(v).padStart(2, "0"));
  const unit = (v: string, u: string, label: string) => (
    <span className="flex items-end gap-1">
      <span className="tabular-nums">{v}</span>
      <span className="pb-1 text-xs font-medium text-fg-3 sm:text-sm" aria-hidden="true">{u}</span>
      <span className="sr-only">{label}</span>
    </span>
  );
  return (
    <p role="timer" aria-label={t.time.timer(Number(d), Number(h), Number(m))} className="flex items-end gap-1 text-2xl font-semibold sm:gap-3 sm:text-3xl">
      {unit(d!, t.time.d, t.time.days)}:{unit(h!, t.time.h, t.time.hours)}:{unit(m!, t.time.m, t.time.minutes)}:{unit(s!, t.time.s, t.time.seconds)}
    </p>
  );
}
