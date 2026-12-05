import type { Metadata } from "next";
import PricingPage from "@/components/home/PricingPage";
import { hasLocale } from "@/i18n/config";
import { DICTS } from "@/i18n/dicts";
import { alternates } from "@/i18n/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/pricing">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = DICTS[lang].meta;
  return { title: t.pricingTitle, description: t.pricingDescription, alternates: alternates(lang, "/pricing") };
}

export default function Page() {
  return <PricingPage />;
}
