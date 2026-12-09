import type { Metadata } from "next";
import PricingPage from "@/components/home/PricingPage";
import { hasLocale } from "@/i18n/config";
import { DICTS } from "@/i18n/dicts";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/pricing">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = DICTS[lang].meta;
  return pageMetadata(lang, "/pricing", { title: t.pricingTitle, description: t.pricingDescription });
}

export default function Page() {
  return <PricingPage />;
}
