import type { ReactNode } from "react";
import Header from "./home/Header";
import { Footer } from "./home/Sections";

export type LegalSection = { id: string; title: string; body: ReactNode };

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const prose = "flex max-w-prose flex-col gap-3 text-base leading-relaxed text-fg-2 text-pretty [&_a]:text-fg [&_a]:underline [&_a]:underline-offset-4 [&_li]:ms-5 [&_li]:list-disc [&_strong]:font-semibold [&_strong]:text-fg [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2";

/** Shared frame of the legal pages: the site's header, the short version, a table of contents and the text. */
export default function LegalPage({ title, updated, short, sections }: { title: string; updated: string; short: string[]; sections: LegalSection[] }) {
  return (
    <div className="min-h-dvh">
      <Header promo={false} />
      <main className={`${wrap} flex flex-col gap-10 py-10 sm:py-16`}>
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">{title}</h1>
          <p className="text-base text-fg-2">Last updated {updated}</p>
        </div>
        <section aria-labelledby="short-title" className="flex flex-col gap-4 rounded-sheet bg-surface p-4 sm:p-8">
          <h2 id="short-title" className="text-xl font-semibold tracking-tight">The short version</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {short.map((line) => (
              <li key={line} className="rounded-panel bg-page p-4 text-base text-fg text-pretty shadow-card">{line}</li>
            ))}
          </ul>
        </section>
        <div className="grid gap-10 lg:grid-cols-4 lg:gap-12">
          <nav aria-label="On this page">
            <ol className="grid grid-cols-2 gap-x-2 lg:sticky lg:top-24 lg:grid-cols-1">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex min-h-9 items-center rounded-control px-3 py-1 text-sm text-fg-2 no-underline hover:bg-surface hover:text-fg">{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="flex min-w-0 flex-col gap-10 lg:col-span-3">
            {sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="flex scroll-mt-24 flex-col gap-3 border-t border-line pt-8">
                <h2 id={`${s.id}-title`} className="text-xl font-semibold tracking-tight text-fg">{s.title}</h2>
                <div className={prose}>{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
