import { type Locale, LOCALES, localePath } from "./config";

/** hreflang links for a page, so search engines show each reader their language. */
export function alternates(locale: Locale, path: string) {
  const languages: Record<string, string> = Object.fromEntries(LOCALES.map((l) => [l, localePath(l, path)]));
  languages["x-default"] = path;
  return { canonical: localePath(locale, path), languages };
}
