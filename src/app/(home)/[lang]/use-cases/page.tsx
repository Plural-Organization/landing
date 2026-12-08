import type { Metadata } from "next";
import { notFound } from "next/navigation";
import UseCasesPage from "@/components/home/UseCasesPage";
import { PAGES } from "@/content/pages";
import { hasLocale } from "@/i18n/config";
import { alternates } from "@/i18n/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/use-cases">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { ...PAGES[lang].cases.meta, alternates: alternates(lang, "/use-cases") };
}

export default async function Page({ params }: PageProps<"/[lang]/use-cases">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <UseCasesPage copy={PAGES[lang]} />;
}
