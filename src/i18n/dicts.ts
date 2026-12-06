import type { Locale } from "./config";
import type { Dict } from "./dict";
import { en } from "./en";
import { kk } from "./kk";
import { ru } from "./ru";

export const DICTS: Record<Locale, Dict> = { en, ru, kk };
