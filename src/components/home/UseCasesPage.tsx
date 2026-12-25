"use client";

import { useEffect, useState } from "react";
import { ArrowDown, CheckmarkFilled, Icon } from "@/components/lime/icon";
import { buttonVariants } from "@/components/lime/ui/button";
import { type PagesCopy, SLUGS, type Story } from "@/content/pages/types";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/lime/utils";
import { quote } from "@/lib/quote";
import { DotBackdrop } from "@/components/fx/dot-cut/backdrop";
import { Words } from "./Ambient";
import Header from "./Header";
import { PRODUCT_HREFS } from "./links";
import Scene from "./Scene";
import { Closing, Footer } from "./Sections";

// /use-cases: the visitor finds their own trouble first, in the words they would use for it, then sees what to do in
// Plural and what comes out. Every case has the same three parts, so the second one is already easy to read.

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";

/** Which case is being read, for the list that stays beside them. */
function useReading(ids: string[]) {
  const [id, setId] = useState(ids[0]!);
  const key = ids.join();
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setId(e.target.id);
    }, { rootMargin: "-25% 0px -65% 0px" });
    for (const i of key.split(",")) seen.observe(document.getElementById(i)!);
    return () => seen.disconnect();
  }, [key]);
  return id;
}

function Case({ story, ui }: { story: Story; ui: PagesCopy["ui"] }) {
  const { t, href, locale } = useI18n();
  return (
    <article id={story.id} aria-labelledby={`${story.id}-title`} className="scroll-mt-28 overflow-hidden rounded-sheet border border-line bg-surface shadow-card">
      <header className="flex flex-col gap-3 p-6 sm:p-8">
        <h3 id={`${story.id}-title`} className="max-w-2xl text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">{quote(story.pain, locale)}</h3>
        <p className="max-w-prose text-base text-fg-2 text-pretty">{story.text}</p>
      </header>
      <div className="grid gap-8 border-t border-line p-6 sm:p-8 xl:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-semibold text-accent-line">{ui.youDo}</h4>
          <ol className="flex flex-col gap-4">
            {story.steps.map((s, k) => (
              <li key={s} className="grid grid-cols-[1.75rem_1fr] gap-3 text-base text-fg text-pretty">
                <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-accent-wash text-sm font-semibold text-accent-line tabular-nums">{k + 1}</span>
                <span className="pt-0.5">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <Scene title={story.short} beats={story.scene} replay={ui.replay} className="shadow-none" />
      </div>
      <footer className="flex flex-col gap-4 bg-accent-wash p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <Icon icon={CheckmarkFilled} size={24} className="mt-0.5 shrink-0 text-accent-line" />
          <div className="flex flex-col gap-1">
            <h4 className="text-sm font-semibold text-accent-line">{ui.youGet}</h4>
            <p className="text-lg font-semibold text-fg text-balance">{story.title}</p>
            <p className="max-w-prose text-base text-fg text-pretty">{story.result}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 ps-9">
          <span className="text-sm text-fg-2">{ui.uses}</span>
          {story.uses.map((slug) => (
            <a key={slug} href={href(PRODUCT_HREFS[SLUGS.indexOf(slug)]!)} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "bg-page")}>
              {t.nav.productItems[SLUGS.indexOf(slug)]!.label}
            </a>
          ))}
        </div>
      </footer>
    </article>
  );
}

export default function UseCasesPage({ copy }: { copy: PagesCopy }) {
  const { locale } = useI18n();
  const { cases, ui } = copy;
  const groups = cases.groups.map((title, k) => ({ title, stories: cases.stories.filter((s) => s.group === k) }));
  const reading = useReading(groups.flatMap((g) => g.stories.map((s) => s.id)));
  return (
    <div className="min-h-dvh">
      <Header />
      <main>
        {/* The home page's dot field, under the header and out of the way of the words. */}
        <section aria-labelledby="page-title" className="relative isolate overflow-hidden">
          <DotBackdrop className="mp-dots -z-10" />
          <div className={cn(wrap, "py-12 sm:py-20")}>
          <h1 id="page-title" className="max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-[3.5rem] sm:leading-[1.04]">
            <Words text={cases.title} load />
          </h1>
          <p className="lead-in mt-5 max-w-prose text-lg text-fg-2 text-pretty">{cases.lead}</p>
          <nav aria-label={ui.jump} className="lead-in mt-10 grid gap-x-3 gap-y-8 lg:grid-cols-3">
            {groups.map((g) => (
              <div key={g.title} className="flex flex-col gap-3">
                <h2 className="text-base font-semibold text-fg-2">{g.title}</h2>
                <ul className="flex flex-1 flex-col gap-2">
                  {g.stories.map((s) => (
                    <li key={s.id} className="flex flex-1">
                      <a href={`#${s.id}`} className="surf group flex min-h-20 flex-1 items-center justify-between gap-4 rounded-panel border border-line bg-surface p-4 text-fg no-underline shadow-card">
                        <span className="text-base leading-snug font-medium text-pretty">{quote(s.pain, locale)}</span>
                        <Icon icon={ArrowDown} size={20} className="shrink-0 text-fg-3 transition-transform group-hover:translate-y-0.5 group-hover:text-accent-line" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          </div>
        </section>

        <div className={cn(wrap, "grid gap-12 pb-12 lg:grid-cols-[15rem_minmax(0,1fr)]")}>
          <nav aria-label={ui.jump} className="hidden lg:block">
            <ol className="sticky top-28 flex flex-col border-s border-line">
              {groups.flatMap((g) => g.stories).map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={reading === s.id ? "true" : undefined} className="-ms-px flex min-h-9 items-center border-s-2 border-transparent py-1.5 ps-4 text-sm text-fg-2 no-underline hover:text-fg aria-[current=true]:border-accent-line aria-[current=true]:font-medium aria-[current=true]:text-fg">{s.short}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="flex min-w-0 flex-col gap-16">
            {groups.map((g) => (
              <section key={g.title} aria-label={g.title} className="flex flex-col gap-5">
                <h2 className="text-lg font-semibold text-fg-2">{g.title}</h2>
                {g.stories.map((s) => <Case key={s.id} story={s} ui={ui} />)}
              </section>
            ))}
          </div>
        </div>
        <Closing title={cases.endTitle} text={cases.endText} />
      </main>
      <Footer />
    </div>
  );
}
