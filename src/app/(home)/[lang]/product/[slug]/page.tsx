import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import ProductStory from "@/components/home/ProductStory";
import { PAGES, SLUGS, type Slug } from "@/content/pages";
import { hasLocale, localePath } from "@/i18n/config";
import { DICTS } from "@/i18n/dicts";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const hasSlug = (value: string): value is Slug => (SLUGS as readonly string[]).includes(value);

export const dynamicParams = false;
export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/product/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !hasSlug(slug)) return {};
  return pageMetadata(lang, `/product/${slug}`, PAGES[lang].product[slug].meta);
}

export default async function Page({ params }: PageProps<"/[lang]/product/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !hasSlug(slug)) notFound();
  const copy = PAGES[lang];
  const nav = DICTS[lang].nav;
  const page = copy.product[slug];
  const others = SLUGS.map((s, k) => ({ slug: s, href: localePath(lang, `/product/${s}`), ...nav.productItems[k]! })).filter((o) => o.slug !== slug);
  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, [{ name: "Plural", path: "/" }, { name: nav.productItems[SLUGS.indexOf(slug)]!.label, path: `/product/${slug}` }])} />
      <ProductStory
        page={page}
        slug={slug}
        stages={copy.stages}
        ui={copy.ui}
        stories={copy.cases.stories.filter((s) => s.uses.includes(slug))}
        others={{ title: copy.ui.more, links: others }}
      />
    </>
  );
}
