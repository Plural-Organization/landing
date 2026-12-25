"use client";

import { useState } from "react";
import { Icon, PlayFilledAlt } from "@/components/lime/icon";
import { useI18n } from "@/i18n/context";

const VIDEO = "HlB0j2KT0GA";
const POSTER = [960, 1600, 2560].map((w) => `/video/demo-1-${w}.webp ${w}w`).join(", ");

/** The product demo. YouTube is asked for nothing until the person presses play; before that it is a picture of ours. */
export default function Demo() {
  const { t, locale } = useI18n();
  const d = t.demo;
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-panel border border-line bg-surface-2 shadow-card">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=1&rel=0&playsinline=1&hl=${locale}`}
          title={d.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`${d.play}: ${d.title}, ${d.length}`} className="group absolute inset-0 size-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent-line">
          {/* eslint-disable-next-line @next/next/no-img-element -- made ahead in three sizes, like the captures */}
          <img src="/video/demo-1-1600.webp" srcSet={POSTER} sizes="(min-width: 1152px) 1054px, 92vw" width={2560} height={1440} alt="" fetchPriority="high" className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="flex items-center gap-3 rounded-full bg-accent py-3 ps-4 pe-5 text-base font-semibold text-on-accent shadow-overlay transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none sm:py-4 sm:ps-5 sm:pe-7 sm:text-lg">
              <Icon icon={PlayFilledAlt} size={24} />
              {d.play}
              <span className="font-medium opacity-80">{d.length}</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
