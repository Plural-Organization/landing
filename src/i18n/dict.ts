// The shape every language fills in. English (en.ts) is the source; ru.ts and kk.ts are typed as Dict so a
// missing or extra string fails the build.
import type { en } from "./en";

export type Dict = typeof en;
export type Cell = string | boolean;
export type CompareGroup = { group: string; rows: [string, ...Cell[]][] };
export type PlanText = { name: string; unit: string; cta: string; headline: string; features: string[]; ribbon?: string };
export type PlanId = "personal" | "team-free" | "team-pro" | "enterprise";
export type QA = { q: string; a: string };
export type Line = { title: string; text: string };
