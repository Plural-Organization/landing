import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "@/components/lime/styles.css";
import { Ambient } from "@/components/home/Ambient";
import "@/components/home/game.css";
import "@/components/home/violet.css";
import { LimePortalProvider } from "@/lib/lime/portal";
import { hasLocale, LOCALES } from "@/i18n/config";
import { I18nProvider } from "@/i18n/context";
import { DICTS } from "@/i18n/dicts";
import { alternates } from "@/i18n/meta";

// Every page in three languages: /en is served at the bare paths through src/proxy.ts, /ru and /kk as they are.
export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { title, description } = DICTS[lang].meta;
  return {
    title,
    description,
    icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
    openGraph: { title, description, type: "website", locale: lang },
    alternates: alternates(lang, "/"),
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", colorScheme: "light" };

// The site is built on Lime (design.how): a white page, warm greys and one accent action, in the desktop app's
// Violet (see violet.css). It has its own root layout so the dark theme of the legal pages never reaches it.
export default async function HomeLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang}>
      <body className="lime min-h-dvh bg-page text-fg antialiased">
        <I18nProvider locale={lang}>
          <Ambient />
          <LimePortalProvider>{children as ReactNode}</LimePortalProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
