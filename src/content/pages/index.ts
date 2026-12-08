import type { Locale } from "@/i18n/config";
import { en } from "./en";
import { kk } from "./kk";
import { ru } from "./ru";
import type { PagesCopy } from "./types";

export const PAGES: Record<Locale, PagesCopy> = { en, ru, kk };
export * from "./types";
