import type { AgentSlug, ProductCopy } from "./types";

/** The words of the pages for each agent a team can bring (/agents/…). They reuse the shape of a product page. */
export type AgentsCopy = {
  /** The block that hands the setup to the reader's own agent. */
  prompt: { title: string; text: string; copy: string };
  /** The heading over the links to the other agents' pages. */
  more: string;
  pages: Record<AgentSlug, ProductCopy>;
};
