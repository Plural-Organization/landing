// The site's languages. English is the default and lives at the bare paths (/, /pricing, /updates);
// Russian and Kazakh sit under /ru and /kk. src/proxy.ts maps the bare paths onto /en inside the app.
export const LOCALES = ["en", "ru", "kk"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** The request header src/proxy.ts puts the language of a /ru or /kk address in, for the 404 page. */
export const LOCALE_HEADER = "x-plural-locale";

export const hasLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

/** BCP 47 tags for Intl formatting and <html lang>. */
export const LOCALE_TAG: Record<Locale, string> = { en: "en-US", ru: "ru-RU", kk: "kk-KZ" };

/** Each language in its own words, for the switcher. */
export const LOCALE_NAME: Record<Locale, string> = { en: "English", ru: "Русский", kk: "Қазақша" };
export const LOCALE_SHORT: Record<Locale, string> = { en: "EN", ru: "RU", kk: "KZ" };

/** A site path in a language: English keeps the bare path, the others get their prefix. Anchors and
 *  absolute URLs pass through. */
export function localePath(locale: Locale, path: string): string {
  if (!path.startsWith("/")) return path;
  if (locale === DEFAULT_LOCALE) return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** The path without its language prefix: /ru/pricing → /pricing, /kk → /. */
export function stripLocale(pathname: string): string {
  const m = pathname.match(/^\/(en|ru|kk)(?=\/|$)/);
  if (!m) return pathname || "/";
  return pathname.slice(m[0].length) || "/";
}

/** Only these pages are translated; the rest of the site (privacy, terms, /app, /docs) stays as it is. */
export const isLocalized = (path: string) => ["/", "/pricing", "/updates", "/use-cases"].includes(path) || path.startsWith("/product/") || path.startsWith("/agents/");
