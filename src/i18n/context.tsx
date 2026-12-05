"use client";

import { createContext, useContext, type ReactNode } from "react";
import { type Locale, localePath } from "./config";
import type { Dict } from "./dict";
import { DICTS } from "./dicts";

type I18n = { locale: Locale; t: Dict; href: (path: string) => string };

const Ctx = createContext<I18n | null>(null);

/** Gives every client component the page's language and its strings. All three dictionaries ship to the
 *  browser, so the strings may include small functions for plurals and numbers. */
export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <Ctx.Provider value={{ locale, t: DICTS[locale], href: (path) => localePath(locale, path) }}>{children}</Ctx.Provider>;
}

export function useI18n(): I18n {
  const v = useContext(Ctx);
  if (!v) throw new Error("useI18n outside I18nProvider");
  return v;
}
