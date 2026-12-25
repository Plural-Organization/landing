"use client";

import { Badge } from "@/components/lime/ui/badge";
import { buttonVariants } from "@/components/lime/ui/button";
import type { PagesCopy, ProductCopy, Slug, StagesCopy, Story } from "@/content/pages/types";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/lime/utils";
import { quote } from "@/lib/quote";
import type { ShotName } from "@/lib/shots";
import { Words } from "./Ambient";
import { AppShot, type PhoneName } from "./AppShot";
import Dither from "./Dither";
import { DownloadButton } from "./DownloadButton";
import Header from "./Header";
import { WEB } from "./links";
import Scene from "./Scene";
import { Closing, Footer } from "./Sections";
import StoryField from "./StoryField";
import ApprovalsStage from "./stages/ApprovalsStage";
import AppsStage from "./stages/AppsStage";
import ConnectorsStage from "./stages/ConnectorsStage";
import ContextStage from "./stages/ContextStage";
import HandoffStage from "./stages/HandoffStage";
import RoomsStage from "./stages/RoomsStage";
import TasksStage from "./stages/TasksStage";

// The page of one part of the product. Each opens on its own drawing of the trouble it takes away, one the visitor can
// touch (stages/), and goes on in an order of its own: PLAN says which sections, how, and which captures.

const wrap = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const h2 = "text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl";

type Capture = [wide: ShotName, phone?: PhoneName];
type Section = "shot" | "extra" | "steps" | "details";
type Plan = {
  /** Where the words of the first screen stand: over its drawing, beside it, or split over it. */
  hero: "over" | "beside" | "split";
  shot: Capture;
  /** The capture in a dithered frame, beside its words, or across the page under them. */
  frame: "dither" | "beside" | "wide";
  extra?: Capture;
  /** Three columns on a line, a list beside the example conversation, or big rows. */
  steps: "line" | "scene" | "rows";
  details: "cards" | "lines";
  order: Section[];
};

const PLAN: Record<Slug, Plan> = {
  tasks: { hero: "over", shot: ["tasks", "m-tasks"], frame: "wide", extra: ["chapters", "m-chapters"], steps: "scene", details: "cards", order: ["shot", "steps", "extra", "details"] },
  handoff: { hero: "split", shot: ["handoff", "m-handoff"], frame: "beside", steps: "rows", details: "cards", order: ["steps", "shot", "details"] },
  context: { hero: "beside", shot: ["context", "m-context"], frame: "beside", extra: ["files"], steps: "line", details: "lines", order: ["steps", "shot", "extra", "details"] },
  rooms: { hero: "over", shot: ["watch", "m-watch"], frame: "dither", steps: "line", details: "lines", order: ["shot", "steps", "details"] },
  connectors: { hero: "split", shot: ["connectors", "m-connectors"], frame: "wide", steps: "scene", details: "lines", order: ["steps", "shot", "details"] },
  approvals: { hero: "beside", shot: ["mission", "m-mission"], frame: "dither", steps: "rows", details: "cards", order: ["details", "shot", "steps"] },
  apps: { hero: "over", shot: ["chat", "m-chat"], frame: "beside", steps: "line", details: "cards", order: ["steps", "shot", "details"] },
};

function Stage({ slug, stages, alt }: { slug: Slug; stages: StagesCopy; alt: string }) {
  switch (slug) {
    case "tasks": return <TasksStage copy={stages.tasks} people={{ dana: stages.rooms.tiles[2]!.who, bek: stages.rooms.tiles[1]!.who }} />;
    case "handoff": return <HandoffStage copy={stages.handoff} />;
    case "context": return <ContextStage copy={stages.context} />;
    case "rooms": return <RoomsStage copy={stages.rooms} />;
    case "connectors": return <ConnectorsStage copy={stages.connectors} />;
    case "approvals": return <ApprovalsStage copy={stages.approvals} />;
    case "apps": return <AppsStage copy={stages.apps} alt={alt} />;
  }
}

function Hero({ slug, page, plan, children }: { slug: Slug; page: ProductCopy; plan: Plan; children: React.ReactNode }) {
  const { t } = useI18n();
  const over = plan.hero === "over";
  const beside = plan.hero === "beside";
  const title = (
    <h1 id="page-title" className={cn("font-semibold tracking-tight text-balance", beside ? "text-3xl leading-tight sm:text-[3rem] sm:leading-[1.06]" : "text-3xl leading-tight sm:text-[3.5rem] sm:leading-[1.04]")}>
      <Words text={page.title} load />
    </h1>
  );
  const rest = (
    <>
      <p className="lead-in max-w-prose text-lg text-fg-2 text-pretty">{page.lead}</p>
      <div className={cn("lead-in flex w-full flex-col gap-3 sm:w-auto sm:flex-row", over && "justify-center")}>
        <DownloadButton label={t.hero.download} />
        <a href={WEB} className={buttonVariants({ variant: "outline", size: "lg" })}>{t.hero.browser}</a>
      </div>
    </>
  );
  return (
    <section aria-labelledby="page-title" className="relative isolate">
      <StoryField slug={slug} className="-top-24 h-[calc(100%+10rem)]" />
      <div className={cn(wrap, "py-12 sm:py-20", beside && "grid items-center gap-12 lg:grid-cols-2 lg:gap-14")}>
      {plan.hero === "split" ? (
        <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-14">
          {title}
          <div className="flex flex-col items-start gap-6">{rest}</div>
        </div>
      ) : (
        <div className={cn("flex flex-col gap-6", over ? "mx-auto max-w-3xl items-center text-center" : "items-start")}>{title}{rest}</div>
      )}
      <div data-stage className={cn("lead-in min-w-0", !beside && "mt-12 sm:mt-16")}>{children}</div>
      </div>
    </section>
  );
}

function Shot({ id, title, text, capture, frame, flip }: { id: string; title: string; text: string; capture: Capture; frame: Plan["frame"]; flip?: boolean }) {
  const [name, phone] = capture;
  const image = (sizes: string) => <AppShot name={name} phone={phone} alt={title} sizes={sizes} phoneSizes="88vw" className="rounded-panel border border-line shadow-overlay" />;
  if (frame === "beside") {
    return (
      <section aria-labelledby={id} className="overflow-hidden py-12 sm:py-20">
        <div className={cn(wrap, "grid items-center gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14", flip && "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]")}>
          <div className={cn("flex flex-col gap-3", flip && "lg:order-last")}>
            <h2 id={id} className={h2}><Words text={title} /></h2>
            <p className="max-w-prose text-lg text-fg-2 text-pretty">{text}</p>
          </div>
          {/* Larger than its column: it runs off the page's edge, so its words stay readable. */}
          <div className={cn("rise lg:w-[128%]", flip && "lg:-ms-[28%]")}>{image("(min-width: 1024px) 860px, 92vw")}</div>
        </div>
      </section>
    );
  }
  if (frame === "wide") {
    return (
      <section aria-labelledby={id} className={cn(wrap, "py-12 sm:py-20")}>
        <div className="grid items-end gap-3 md:grid-cols-2 md:gap-14">
          <h2 id={id} className={h2}><Words text={title} /></h2>
          <p className="max-w-prose text-lg text-fg-2 text-pretty">{text}</p>
        </div>
        <div className="rise mt-8">{image("(min-width: 1152px) 1104px, 92vw")}</div>
      </section>
    );
  }
  return (
    <section aria-labelledby={id} className={cn(wrap, "py-8")}>
      <div className="relative isolate flex flex-col gap-8 overflow-hidden rounded-sheet border border-line px-3 pt-8 pb-3 sm:px-10 sm:pt-12 sm:pb-10">
        <div aria-hidden="true" className="absolute inset-0 -z-10"><Dither /></div>
        <div className="mx-auto flex max-w-xl flex-col gap-2 rounded-panel bg-page p-5 text-center shadow-card">
          <h2 id={id} className={h2}>{title}</h2>
          <p className="text-base text-fg-2 text-pretty">{text}</p>
        </div>
        <div className="mx-auto w-full max-w-5xl">{image("(min-width: 1152px) 1024px, 92vw")}</div>
      </div>
    </section>
  );
}

function Steps({ page, look, replay }: { page: ProductCopy; look: Plan["steps"]; replay: string }) {
  if (look === "scene") {
    return (
      <section aria-labelledby="steps-title" className={cn(wrap, "grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-2 lg:gap-14")}>
        <div>
          <h2 id="steps-title" className={h2}><Words text={page.stepsTitle} /></h2>
          <ol className="mt-8 flex flex-col gap-6">
            {page.steps.map((s, k) => (
              <li key={s.title} className="grid grid-cols-[2.75rem_1fr] gap-x-4">
                <span className="how__num">{k + 1}</span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-semibold text-fg">{s.title}</h3>
                  <p className="text-base text-fg-2 text-pretty">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Scene title={page.sceneTitle} beats={page.scene} replay={replay} />
      </section>
    );
  }
  if (look === "rows") {
    return (
      <section aria-labelledby="steps-title" className={cn(wrap, "py-12 sm:py-20")}>
        <h2 id="steps-title" className={h2}><Words text={page.stepsTitle} /></h2>
        <ol className="mt-8 border-t border-line-strong">
          {page.steps.map((s) => (
            <li key={s.title} className="rise grid gap-2 border-b border-line-strong py-6 md:grid-cols-2 md:gap-14 md:py-8">
              <h3 className="text-2xl leading-tight font-semibold tracking-tight text-fg">{s.title}</h3>
              <p className="max-w-prose text-lg text-fg-2 text-pretty">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }
  return (
    <section aria-labelledby="steps-title" className={cn(wrap, "py-12 sm:py-20")}>
      <h2 id="steps-title" className={cn(h2, "text-center")}><Words text={page.stepsTitle} /></h2>
      <ol className="how relative mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
        {page.steps.map((s, k) => (
          <li key={s.title} className="rise flex flex-col gap-3">
            <span className="how__num">{k + 1}</span>
            <h3 className="mt-2 text-lg font-semibold text-fg">{s.title}</h3>
            <p className="text-base text-fg-2 text-pretty">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Details({ slug, page, look, soon }: { slug: Slug; page: ProductCopy; look: Plan["details"]; soon: string }) {
  const cards = look === "cards";
  return (
    <section aria-labelledby="details-title" className="relative isolate">
      <StoryField slug={slug} strength={0.7} className="-top-16 h-[calc(100%+8rem)]" />
      <div className={cn(wrap, "py-12 sm:py-20", !cards && "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14")}>
      <h2 id="details-title" className={h2}><Words text={page.detailsTitle} /></h2>
      <ul className={cn("grid sm:grid-cols-2", cards ? "mt-8 gap-3" : "gap-x-10 gap-y-8")}>
        {page.details.map((d) => (
          <li key={d.title} className={cn("rise flex flex-col gap-2", cards ? "rounded-sheet border border-line bg-surface p-6 shadow-card" : "border-t border-line-strong pt-4")}>
            <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold text-fg">
              {d.title}
              {d.soon && <Badge variant="outline">{soon}</Badge>}
            </h3>
            <p className="text-base text-fg-2 text-pretty">{d.text}</p>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}

type Props = {
  slug: Slug;
  page: ProductCopy;
  stages: StagesCopy;
  ui: PagesCopy["ui"];
  /** The situations on the use case page where this part helps. */
  stories: Story[];
  others: { title: string; links: { href: string; label: string; note: string }[] };
};

export default function ProductStory({ slug, page, stages, ui, stories, others }: Props) {
  const { href, locale } = useI18n();
  const plan = PLAN[slug];
  const sections: Record<Section, React.ReactNode> = {
    shot: <Shot key="shot" id="shot-title" title={page.shotTitle} text={page.shotText} capture={plan.shot} frame={plan.frame} />,
    extra: page.extra && plan.extra && <Shot key="extra" id="extra-title" title={page.extra.title} text={page.extra.text} capture={plan.extra} frame="beside" flip={plan.frame === "beside"} />,
    steps: <Steps key="steps" page={page} look={plan.steps} replay={ui.replay} />,
    details: <Details key="details" slug={slug} page={page} look={plan.details} soon={ui.soon} />,
  };
  return (
    <div className="min-h-dvh">
      <Header />
      <main>
        <Hero slug={slug} page={page} plan={plan}><Stage slug={slug} stages={stages} alt={page.shotTitle} /></Hero>
        {plan.order.map((s) => sections[s])}

        <section aria-labelledby="related-title" className={cn(wrap, "py-12")}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="related-title" className={h2}>{ui.related}</h2>
            <a href={href("/use-cases")} className={buttonVariants({ variant: "secondary" })}>{ui.allUseCases}</a>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(18rem,1fr))]">
            {stories.map((s) => (
              <li key={s.id}>
                <a href={href(`/use-cases#${s.id}`)} className="surf flex h-full flex-col gap-2 rounded-panel border border-line bg-page p-5 text-fg no-underline">
                  <span className="text-lg leading-snug font-semibold text-balance">{quote(s.pain, locale)}</span>
                  <span className="text-base text-fg-2 text-pretty">{s.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="limits-title" className={cn(wrap, "grid gap-6 py-12 md:grid-cols-3")}>
          <h2 id="limits-title" className="text-xl font-semibold tracking-tight">{page.limitsTitle}</h2>
          <ul className="flex flex-col divide-y divide-line border-y border-line md:col-span-2">
            {page.limits.map((l) => <li key={l} className="py-4 text-base text-fg text-pretty">{l}</li>)}
          </ul>
        </section>

        <nav aria-labelledby="more-title" className={cn(wrap, "py-12")}>
          <h2 id="more-title" className="text-xl font-semibold tracking-tight">{others.title}</h2>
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
