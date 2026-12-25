import type { Locale } from "@/i18n/config";

/** Puts a person's words in the quotation marks of the language, and turns marks already inside into the inner kind. */
export function quote(text: string, locale: Locale) {
  if (locale === "en") return `“${text.replace(/[“”]/g, (c) => (c === "“" ? "‘" : "’"))}”`;
  return `«${text.replace(/[«»]/g, (c) => (c === "«" ? "„" : "“"))}»`;
}
