import type { Metadata } from "next";
import { type Locale, LOCALES, localePath } from "@/i18n/config";

// What search engines and link previews read. One place, so every page says the same things the same way.

/** The address the site is served at; relative links in metadata are made absolute against it. */
export const SITE_URL = "https://plrl.host";
export const SITE_NAME = "Plural";

// A fixed card (public/og.png), the same in every language: the title is the brand and what it is.
export const OG_IMAGE = { url: "/og.png?v=2", width: 1200, height: 630, alt: "Plural, the multiplayer AI workspace, in dark mode, next to the line Your agents, your team." };

// hreflang takes a language alone (en, ru, kk); the region adds nothing here.
export function alternates(locale: Locale, path: string) {
  const languages: Record<string, string> = Object.fromEntries(LOCALES.map((l) => [l, localePath(l, path)]));
  languages["x-default"] = path;
  return { canonical: localePath(locale, path), languages };
}

const OG_LOCALE: Record<Locale, string> = { en: "en_US", ru: "ru_RU", kk: "kk_KZ" };

/** Title, description, canonical, hreflang and the social card of one page. A page's own `openGraph` replaces the layout's, so each page gives it whole. */
export function pageMetadata(locale: Locale, path: string, text: { title: string; description: string }): Metadata {
  const url = localePath(locale, path);
  return {
    title: text.title,
    description: text.description,
    alternates: alternates(locale, path),
    openGraph: {
      title: text.title,
      description: text.description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: text.title, description: text.description, images: [OG_IMAGE.url] },
  };
}
