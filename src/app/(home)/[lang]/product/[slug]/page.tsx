import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductPage from "@/components/home/ProductPage";
import { PAGES, SLUGS, type Slug } from "@/content/pages";
import { hasLocale } from "@/i18n/config";
import { alternates } from "@/i18n/meta";

const hasSlug = (value: string): value is Slug => (SLUGS as readonly string[]).includes(value);

export const dynamicParams = false;
export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/product/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !hasSlug(slug)) return {};
  return { ...PAGES[lang].product[slug].meta, alternates: alternates(lang, `/product/${slug}`) };
}

export default async function Page({ params }: PageProps<"/[lang]/product/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !hasSlug(slug)) notFound();
  return <ProductPage slug={slug} copy={PAGES[lang]} />;
}
