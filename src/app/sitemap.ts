import type { MetadataRoute } from "next";
import { AGENT_SLUGS, SLUGS } from "@/content/pages/types";
import { LOCALES, localePath } from "@/i18n/config";
import { SITE_URL } from "@/lib/seo";

// Every page in every language, each with its translations, so a reader is sent to the one in their language.
// No last-modified dates: they would be the build's, not the page's, and search engines learn to ignore them.
const PAGES = ["/", "/pricing", "/updates", "/download", "/use-cases", ...SLUGS.map((s) => `/product/${s}`), ...AGENT_SLUGS.map((s) => `/agents/${s}`)];

const url = (locale: (typeof LOCALES)[number], path: string) => `${SITE_URL}${localePath(locale, path)}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = PAGES.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: url(locale, path),
      alternates: { languages: { ...Object.fromEntries(LOCALES.map((l) => [l, url(l, path)])), "x-default": url("en", path) } },
    })),
  );
  // The legal pages are in English only.
  return [...pages, { url: `${SITE_URL}/privacy` }, { url: `${SITE_URL}/terms` }];
}
