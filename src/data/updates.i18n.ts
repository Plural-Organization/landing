import type { Locale } from "@/i18n/config";
import { EARLIER, type Release, RELEASES } from "./updates";
import { EARLIER_KK, RELEASES_KK } from "./updates.kk";
import { EARLIER_RU, RELEASES_RU } from "./updates.ru";

const TEXT = { ru: { releases: RELEASES_RU, earlier: EARLIER_RU }, kk: { releases: RELEASES_KK, earlier: EARLIER_KK } };

/** The release notes in a language, falling back to English for any release not yet translated. */
export function releasesIn(locale: Locale): Release[] {
  if (locale === "en") return RELEASES;
  const t = TEXT[locale].releases;
  return RELEASES.map((r) => {
    const x = t[r.version];
    if (!x) return r;
    return { ...r, title: x.title, summary: x.summary, changes: x.changes, shot: r.shot && x.alt ? { ...r.shot, alt: x.alt } : r.shot };
  });
}

export function earlierIn(locale: Locale) {
  if (locale === "en") return EARLIER;
  const t = TEXT[locale].earlier;
  return EARLIER.map((e) => ({ ...e, line: t[e.version] ?? e.line }));
}
