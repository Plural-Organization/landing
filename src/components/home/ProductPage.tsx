"use client";

import { getImageProps } from "next/image";
import { Badge } from "@/components/lime/ui/badge";
import { buttonVariants } from "@/components/lime/ui/button";
import { CopyButton } from "@/components/lime/ui/copy-button";
import type { PagesCopy, ProductCopy, Slug, Story } from "@/content/pages/types";
import { useI18n } from "@/i18n/context";
import { Words } from "./Ambient";
import { darkShot } from "./AppShot";
import Dither from "./Dither";
import Header from "./Header";
import { AGENT_PROMPT, WEB } from "./links";
import Scene from "./Scene";
import { Closing, Footer } from "./Sections";
import { DownloadButton } from "./DownloadButton";

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const h2 = "text-2xl leading-tight font-semibold tracking-tight text-balance";

type Img = { src: string; width: number; height: number };
const full = (name: string): Img => ({ src: `/shots/v4/${name}.png`, width: 2560, height: 1600 });
const phone = (name: string): Img => ({ src: `/shots/v4/m-${name}.png`, width: 860, height: 1864 });

// The real app: the whole window on a wide screen, a narrow window of the same view on a phone.
const SHOTS: Record<Slug, [wide: Img, narrow: Img]> = {
  handoff: [full("handoff"), phone("handoff")],
  context: [full("context"), phone("context")],
  rooms: [full("watch"), phone("watch")],
  connectors: [full("connectors"), phone("connectors")],
  approvals: [full("mission"), phone("mission")],
  apps: [full("chat"), phone("chat")],
};

const inDark = (img: Img): Img => ({ ...img, src: darkShot(img.src) ?? img.src });

function Shot({ slug, alt }: { slug: Slug; alt: string }) {
  const [wide, narrow] = SHOTS[slug];
  return (
    <>
      <Picture wide={wide} narrow={narrow} alt={alt} theme="on-light" />
      <Picture wide={inDark(wide)} narrow={inDark(narrow)} alt={alt} theme="on-dark" />
    </>
  );
}

function Picture({ wide, narrow, alt, theme }: { wide: Img; narrow: Img; alt: string; theme: "on-light" | "on-dark" }) {
  // Lazy, so the one of the other theme, which is not displayed, is not downloaded.
  const common = { alt, sizes: "(min-width: 1152px) 1040px, 92vw", loading: "lazy" as const };
  const { props: { srcSet: desktop } } = getImageProps({ ...common, ...wide });
  const { props: img } = getImageProps({ ...common, ...narrow });
  return (
    // Never wider than half the capture's pixels, so it stays sharp on a dense screen.
    <picture className={`mx-auto block w-full ${theme}`} style={{ maxWidth: wide.width / 2 }}>
      <source media="(min-width: 640px)" srcSet={desktop} width={wide.width} height={wide.height} />
      <img {...img} alt={alt} className="block h-auto w-full rounded-panel border border-line shadow-overlay" />
    </picture>
  );
}

type Props = {
  page: ProductCopy;
  /** Which capture of the app the page shows. */
  shot: Slug;
  ui: PagesCopy["ui"];
  /** A moment of the use case page where this part shows up. */
  story?: Story;
  /** Links to the pages next to this one, with their language already in the address. */
  others: { title: string; links: { href: string; label: string; note: string }[] };
  /** The setup prompt for the reader's own agent, on the agents' pages. */
  prompt?: { title: string; text: string; copy: string };
};

// The page of one part of the product (/product/…) or of one agent (/agents/…): the same shape, different words.
export default function ProductPage({ page, shot, ui, story, others, prompt }: Props) {
  const { t, href } = useI18n();
  return (
    <div className="min-h-dvh">
      <Header />
      <main>
        <section aria-labelledby="page-title" className={`${wrap} grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2`}>
          <div className="flex flex-col items-start gap-5">
            <h1 id="page-title" className="text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
              <Words text={page.title} load />
            </h1>
            <p className="lead-in max-w-prose text-lg text-fg-2 text-pretty">{page.lead}</p>
            <div className="lead-in flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <DownloadButton label={t.hero.download} />
              <a href={WEB} className={buttonVariants({ variant: "outline", size: "lg" })}>{t.hero.browser}</a>
            </div>
          </div>
          <Scene title={page.sceneTitle} beats={page.scene} replay={ui.replay} />
        </section>

        <section aria-labelledby="shot-title" className={`${wrap} py-8`}>
          <div className="relative isolate flex flex-col gap-8 overflow-hidden rounded-sheet border border-line px-3 pt-8 pb-3 sm:px-10 sm:pt-12 sm:pb-10">
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <Dither />
            </div>
            <div className="mx-auto flex max-w-xl flex-col gap-2 rounded-panel bg-page p-5 text-center shadow-card">
              <h2 id="shot-title" className={h2}>{page.shotTitle}</h2>
              <p className="text-base text-fg-2 text-pretty">{page.shotText}</p>
            </div>
            <Shot slug={shot} alt={page.shotTitle} />
          </div>
        </section>

        <section aria-labelledby="steps-title" className={`${wrap} py-16`}>
          <h2 id="steps-title" className={`${h2} text-center`}><Words text={page.stepsTitle} /></h2>
          <ol className="how relative mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
            {page.steps.map((s, k) => (
              <li key={s.title} className="rise flex flex-col gap-3">
                <span className="how__num">{k + 1}</span>
                <h3 className="mt-2 text-lg font-semibold text-fg">{s.title}</h3>
                <p className="text-base text-fg-2 text-pretty">{s.text}</p>
              </li>
            ))}
          </ol>
          {prompt && (
            <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-3 rounded-sheet bg-surface p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-fg">{prompt.title}</h3>
                <CopyButton value={AGENT_PROMPT} variant="secondary" size="sm" data-track="copy_agent_prompt">{prompt.copy}</CopyButton>
              </div>
              <p className="text-base text-fg-2 text-pretty">{prompt.text}</p>
              {/* The prompt is for the agent, so it stays in English in every language. */}
              <pre lang="en" className="max-h-72 overflow-auto rounded-panel border border-line bg-page p-4 font-mono text-sm whitespace-pre-wrap text-fg">{AGENT_PROMPT}</pre>
            </div>
          )}
        </section>

        <section aria-labelledby="details-title" className={`${wrap} py-12`}>
          <h2 id="details-title" className={h2}><Words text={page.detailsTitle} /></h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {page.details.map((d) => (
              <li key={d.title} className="rise flex flex-col gap-2 rounded-sheet bg-surface p-6">
                <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold text-fg">
                  {d.title}
                  {d.soon && <Badge variant="outline">{ui.soon}</Badge>}
                </h3>
                <p className="text-base text-fg-2 text-pretty">{d.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="limits-title" className={`${wrap} grid gap-6 py-12 md:grid-cols-3`}>
          <h2 id="limits-title" className={h2}>{page.limitsTitle}</h2>
          <ul className="flex flex-col divide-y divide-line border-y border-line md:col-span-2">
            {page.limits.map((l) => (
              <li key={l} className="py-4 text-base text-fg text-pretty">{l}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="related-title" className={`${wrap} py-12`}>
          <div className="flex flex-col items-start gap-3 rounded-sheet border border-line p-6 sm:p-8">
            <h2 id="related-title" className={h2}>{ui.related}</h2>
            {story && (
              <a href={href(`/use-cases#${story.id}`)} className="flex min-h-11 flex-col gap-1 text-fg no-underline">
                <span className="text-lg font-semibold underline underline-offset-4">{story.title}</span>
                <span className="max-w-prose text-base text-fg-2 text-pretty">{story.text}</span>
              </a>
            )}
            <a href={href("/use-cases")} className={buttonVariants({ variant: "secondary" })}>{ui.allUseCases}</a>
          </div>
        </section>

        <nav aria-labelledby="more-title" className={`${wrap} py-12`}>
          <h2 id="more-title" className={h2}>{others.title}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.links.map((o) => (
              <li key={o.href}>
                <a href={o.href} className="surf flex h-full flex-col gap-1 rounded-panel border border-line bg-page p-4 text-fg no-underline">
                  <span className="text-base font-semibold">{o.label}</span>
                  <span className="text-sm text-fg-2">{o.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
