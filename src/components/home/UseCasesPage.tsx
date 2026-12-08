"use client";

import { buttonVariants } from "@/components/lime/ui/button";
import { type PagesCopy, SLUGS } from "@/content/pages/types";
import { useI18n } from "@/i18n/context";
import { Words } from "./Ambient";
import Header from "./Header";
import { PRODUCT_HREFS } from "./links";
import { PixelPerson, Sparkle } from "./Pixel";
import Scene from "./Scene";
import { Closing, Footer } from "./Sections";
import { Y2KBackdrop } from "./Y2K";

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";

export default function UseCasesPage({ copy }: { copy: PagesCopy }) {
  const { t, href } = useI18n();
  const { cases, ui } = copy;
  return (
    <div className="min-h-dvh">
      <Header />
      <main>
        <section aria-labelledby="page-title" className="px-2 pt-2 sm:px-4">
          <div className="relative isolate overflow-hidden rounded-sheet border border-line px-3 py-10 sm:px-6 sm:py-16">
            <Y2KBackdrop className="absolute inset-0 -z-10" />
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-sheet bg-page p-6 text-center shadow-card sm:p-8">
              <h1 id="page-title" className="text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
                <Words text={cases.title} load />
              </h1>
              <p className="text-lg text-fg-2 text-pretty">{cases.lead}</p>
              <div aria-hidden="true" className="flex items-end gap-3">
                <PixelPerson tone="ink" size={44} bob />
                <PixelPerson tone="lime" size={36} bob delay={0.3} />
                <Sparkle tone="ink" className="mb-8" />
                <PixelPerson tone="olive" size={40} bob delay={0.6} />
              </div>
            </div>
          </div>
        </section>

        <nav aria-label={ui.jump} className={`${wrap} pt-6`}>
          <ul className="flex gap-2 overflow-x-auto py-1 md:flex-wrap md:justify-center">
            {cases.stories.map((s) => (
              <li key={s.id} className="shrink-0">
                <a href={`#${s.id}`} className={buttonVariants({ variant: "outline" })}>
                  <span className="font-mono text-accent-line">{s.time}</span>
                  {s.short}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ol className={`${wrap} mt-6`}>
          {cases.stories.map((s) => (
            <li key={s.id} id={s.id} className="grid scroll-mt-20 items-center gap-8 border-b border-line py-12 last:border-b-0 sm:py-16 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col items-start gap-4">
                <p className="font-mono text-3xl font-semibold tracking-tight text-accent-line">{s.time}</p>
                <h2 className="text-2xl leading-tight font-semibold tracking-tight text-balance"><Words text={s.title} /></h2>
                <p className="max-w-prose text-lg text-fg-2 text-pretty">{s.text}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-fg">{ui.uses}</span>
                  {s.uses.map((slug) => (
                    <a key={slug} href={href(PRODUCT_HREFS[SLUGS.indexOf(slug)]!)} className={buttonVariants({ variant: "secondary", size: "sm" })}>
                      {t.nav.productItems[SLUGS.indexOf(slug)]!.label}
                    </a>
                  ))}
                </div>
              </div>
              <Scene title={s.short} beats={s.scene} replay={ui.replay} />
            </li>
          ))}
        </ol>
        <Closing title={cases.endTitle} text={cases.endText} />
      </main>
      <Footer />
    </div>
  );
}
