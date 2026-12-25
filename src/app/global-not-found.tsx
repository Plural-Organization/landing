import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "@fontsource-variable/inter";
import "@/components/lime/styles.css";
import { Ambient } from "@/components/home/Ambient";
import NotFoundPage from "@/components/home/NotFoundPage";
import { THEME_SCRIPT } from "@/lib/theme";
import "@/components/home/game.css";
import "@/components/home/navy.css";
import { DEFAULT_LOCALE, hasLocale, LOCALE_HEADER, type Locale } from "@/i18n/config";
import { I18nProvider } from "@/i18n/context";
import { DICTS } from "@/i18n/dicts";
import { LimePortalProvider } from "@/lib/lime/portal";
import { SITE_URL } from "@/lib/seo";

// The 404 page of the whole site. Next renders it without any layout, so it carries the same document as
// (home)/[lang]/layout.tsx. It gets no params either: the language comes from src/proxy.ts in a header.
async function requestLocale(): Promise<Locale> {
  const value = (await headers()).get(LOCALE_HEADER) ?? "";
  return hasLocale(value) ? value : DEFAULT_LOCALE;
}

export async function generateMetadata(): Promise<Metadata> {
  const t = DICTS[await requestLocale()].notFound;
  return {
    metadataBase: new URL(SITE_URL),
    icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
    title: t.metaTitle,
    description: t.text,
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", colorScheme: "light dark" };

export default async function GlobalNotFound() {
  const lang = await requestLocale();
  return (
    <html lang={lang} suppressHydrationWarning>
      <body className="lime min-h-dvh bg-page text-fg antialiased">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <I18nProvider locale={lang}>
          <Ambient />
          <LimePortalProvider>
            <NotFoundPage />
          </LimePortalProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
