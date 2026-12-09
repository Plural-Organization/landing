import type { Metadata } from "next";
import { notFound } from "next/navigation";
import UseCasesPage from "@/components/home/UseCasesPage";
import { PAGES } from "@/content/pages";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/use-cases">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMetadata(lang, "/use-cases", PAGES[lang].cases.meta);
}

export default async function Page({ params }: PageProps<"/[lang]/use-cases">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <UseCasesPage copy={PAGES[lang]} />;
}
