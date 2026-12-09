import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import Header from "@/components/home/Header";
import Pricing from "@/components/home/Pricing";
import { Agents, Closing, Faq, Features, Footer, Hero, HowItWorks } from "@/components/home/Sections";
import { hasLocale } from "@/i18n/config";
import { DICTS } from "@/i18n/dicts";
import { faqSchema, siteSchema } from "@/lib/schema";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = DICTS[lang];
  return (
    <>
      <JsonLd data={[...siteSchema(lang, t.meta), faqSchema(t.faq.items)]} />
      <Header />
      <main>
        <Hero />
        <Agents />
        <Features />
        <HowItWorks />
        <Pricing />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
