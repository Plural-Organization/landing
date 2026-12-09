// The words of the product and use case pages. They are plain data, so the page picks one language on the
// server and only that one reaches the browser (unlike the dictionaries in src/i18n).

export const SLUGS = ["handoff", "context", "rooms", "connectors", "approvals", "apps"] as const;
export type Slug = (typeof SLUGS)[number];

// The pages for each agent a team can bring, in the order of the nav's Agents menu.
export const AGENT_SLUGS = ["claude-code", "codex", "plural", "other"] as const;
export type AgentSlug = (typeof AGENT_SLUGS)[number];

/** One line of an example conversation. */
export type Beat =
  | { who: string; say: string }
  | { agent: string; say: string }
  | { tool: string; detail?: string; waiting?: true };

export type Line = { title: string; text: string; soon?: true };

export type ProductCopy = {
  meta: { title: string; description: string };
  title: string;
  lead: string;
  /** What the example conversation shows, said once for everyone. */
  sceneTitle: string;
  scene: Beat[];
  shotTitle: string;
  shotText: string;
  stepsTitle: string;
  steps: Line[];
  detailsTitle: string;
  details: Line[];
  limitsTitle: string;
  limits: string[];
};

export type Story = {
  id: string;
  time: string;
  /** The short name for the row of jump links. */
  short: string;
  title: string;
  text: string;
  scene: Beat[];
  uses: Slug[];
};

export type PagesCopy = {
  ui: {
    replay: string;
    related: string;
    allUseCases: string;
    more: string;
    uses: string;
    jump: string;
    soon: string;
  };
  product: Record<Slug, ProductCopy>;
  cases: {
    meta: { title: string; description: string };
    title: string;
    lead: string;
    stories: Story[];
    endTitle: string;
    endText: string;
  };
};
