// The words of the product and use case pages. They are plain data, so the page picks one language on the
// server and only that one reaches the browser (unlike the dictionaries in src/i18n).

export const SLUGS = ["tasks", "handoff", "context", "rooms", "connectors", "approvals", "apps"] as const;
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
  /** A second capture, where a part of the product has two screens worth seeing. */
  extra?: { title: string; text: string };
};

export type Story = {
  id: string;
  /** Which of the page's groups it belongs to. */
  group: 0 | 1 | 2;
  /** The trouble, in the words a person would use for it. */
  pain: string;
  /** The name of the example conversation. */
  short: string;
  /** What changes, in one line, and the situation behind it. */
  title: string;
  text: string;
  /** What the person does, step by step. */
  steps: string[];
  scene: Beat[];
  result: string;
  uses: Slug[];
};

/** The words inside each product page's first screen (components/home/stages). Every page has a drawing of its own. */
export type StagesCopy = {
  tasks: {
    /** The five stops of a task, from a line in the chat to a merged pull request. */
    stops: { label: string; note: string }[];
    idea: string;
    task: string;
    done: string;
    add: string;
    took: string;
    failed: string;
    fixed: string;
    opened: string;
    merged: string;
    closed: string;
  };
  handoff: { from: string; to: string; task: string; progress: string; note: string; give: string; take: string; waiting: string; free: string; empty: string; working: string; again: string };
  context: { toggle: string; before: string; after: string; pasted: string; page: string; pageText: string; pinned: string; sessions: string[]; knows: string; beforeNote: string; afterNote: string };
  rooms: { toggle: string; before: string; after: string; closed: string; tiles: { who: string; doing: string; state: "running" | "waiting" | "done"; status: string }[]; beforeNote: string; afterNote: string };
  connectors: { toggle: string; before: string; after: string; people: string[]; hub: string; countBefore: string; countAfter: string; uses: string; beforeNote: string; afterNote: string };
  approvals: { who: string; prompt: string; asks: string; command: string; why: string; once: string; session: string; reject: string; block: string; results: { once: string; session: string; reject: string; block: string }; waiting: string; again: string };
  apps: { pick: string; places: { label: string; title: string; text: string }[] };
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
    youDo: string;
    youGet: string;
  };
  stages: StagesCopy;
  product: Record<Slug, ProductCopy>;
  cases: {
    meta: { title: string; description: string };
    title: string;
    lead: string;
    groups: [string, string, string];
    stories: Story[];
    endTitle: string;
    endText: string;
  };
};
