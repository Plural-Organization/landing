import type { Locale } from "@/i18n/config";
import { en } from "./en";
import { kk } from "./kk";
import { ru } from "./ru";
import { agentsEn } from "./agents.en";
import { agentsKk } from "./agents.kk";
import { agentsRu } from "./agents.ru";
import type { AgentsCopy } from "./agents.types";
import type { PagesCopy } from "./types";

export const PAGES: Record<Locale, PagesCopy> = { en, ru, kk };
export const AGENT_PAGES: Record<Locale, AgentsCopy> = { en: agentsEn, ru: agentsRu, kk: agentsKk };
export type { AgentsCopy };
export * from "./types";
