import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@/components/lime/styles.css";
import { Ambient } from "@/components/home/Ambient";
import { THEME_SCRIPT } from "@/lib/theme";
import "@/components/home/game.css";
import "@/components/home/navy.css";
import { LimePortalProvider } from "@/lib/lime/portal";
import { hasLocale, LOCALES } from "@/i18n/config";
import { I18nProvider } from "@/i18n/context";
import { DICTS } from "@/i18n/dicts";
import { pageMetadata, SITE_URL } from "@/lib/seo";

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
    metadataBase: new URL(SITE_URL),
    icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
    ...pageMetadata(lang, "/", { title, description }),
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", colorScheme: "light dark" };

// The site is built on Lime (design.how): a white page, warm greys and one accent action, in the desktop app's
// colours, light and dark (see navy.css). The legal pages have a root layout of their own because they have no language.
export default async function HomeLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} suppressHydrationWarning>
      <body className="lime min-h-dvh bg-page text-fg antialiased">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <I18nProvider locale={lang}>
          <Ambient />
          <LimePortalProvider>{children as ReactNode}</LimePortalProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
