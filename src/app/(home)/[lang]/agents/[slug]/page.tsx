import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import AgentPage from "@/components/home/AgentPage";
import { AGENT_PAGES, AGENT_SLUGS, type AgentSlug, PAGES } from "@/content/pages";
import { hasLocale, localePath } from "@/i18n/config";
import { DICTS } from "@/i18n/dicts";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const hasSlug = (value: string): value is AgentSlug => (AGENT_SLUGS as readonly string[]).includes(value);

// Which capture of the app each agent's page shows: the one where that kind of agent is at work.
const SHOT = { "claude-code": ["watch", "m-watch"], codex: ["watch", "m-watch"], plural: ["mission", "m-mission"], other: ["mission", "m-mission"] } as const satisfies Record<AgentSlug, unknown>;

export const dynamicParams = false;
export function generateStaticParams() {
  return AGENT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/agents/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !hasSlug(slug)) return {};
  return pageMetadata(lang, `/agents/${slug}`, AGENT_PAGES[lang].pages[slug].meta);
}

export default async function Page({ params }: PageProps<"/[lang]/agents/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !hasSlug(slug)) notFound();
  const agents = AGENT_PAGES[lang];
  const nav = DICTS[lang].nav;
  const k = AGENT_SLUGS.indexOf(slug);
  const others = AGENT_SLUGS.map((s, i) => ({ slug: s, href: localePath(lang, `/agents/${s}`), ...nav.agentItems[i]! })).filter((o) => o.slug !== slug);
  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, [{ name: "Plural", path: "/" }, { name: nav.agentItems[k]!.label, path: `/agents/${slug}` }])} />
      <AgentPage
        page={agents.pages[slug]}
        shot={[...SHOT[slug]]}
        ui={PAGES[lang].ui}
        story={PAGES[lang].cases.stories.find((s) => s.uses.includes("handoff"))}
        others={{ title: agents.more, links: others }}
        prompt={agents.prompt}
      />
    </>
  );
}
