"use client";

import { useState } from "react";
import { buttonVariants } from "@/components/lime/ui/button";
import { useI18n } from "@/i18n/context";
import { Words } from "./Ambient";
import { BillingToggle, PlanCards, useLive } from "./plans";

/** The short pricing block on the home page; the full table, the sale and the crew counter live on /pricing. */
export default function Pricing() {
  const { t, href } = useI18n();
  const live = useLive();
  const [annual, setAnnual] = useState(false);
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="flex flex-col gap-2">
          <h2 id="pricing-title" className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl"><Words text={t.pricing.homeTitle} /></h2>
          <p className="text-base text-fg-2">{t.pricing.homeText}</p>
        </div>
        <BillingToggle annual={annual} onChange={setAnnual} />
      </div>
      <div className="mt-10">
        <PlanCards annual={annual} live={live} />
      </div>
      <div className="mt-10 flex justify-center">
        <a href={href("/pricing")} className={buttonVariants({ variant: "outline", size: "lg" })}>{t.pricing.compareAll}</a>
      </div>
    </section>
  );
}
