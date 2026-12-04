export const DOWNLOAD = "https://github.com/Plural-Organization/plural-code/releases/latest";
export const REPO = "https://github.com/Plural-Organization/Plural";
export const WEB = "/app";
export const DOCS = "/docs";

export type Slide = {
  id: string;
  tab: string;
  isNew?: boolean;
  title: string;
  prompt: { who: string; text: string };
  image: string;
  primary: string;
  secondary: string;
};

/** The spotlight carousel: one card per thing v2 adds. */
export const SLIDES: Slide[] = [
  {
    id: "rooms",
    tab: "Shared rooms",
    isNew: true,
    title: "One room, the whole team",
    prompt: { who: "@aigerim", text: "Join the checkout room, read what the agent changed and approve the edit to cart.ts." },
    image: "/shots/session.jpg",
    primary: "Open a room",
    secondary: "How rooms work",
  },
  {
    id: "inbox",
    tab: "Inbox",
    isNew: true,
    title: "Send work to a person, not a chat",
    prompt: { who: "@bek", text: "Review the API change in the backend room before Friday. Fork it with my context if you need to." },
    image: "/shots/mission-control.jpg",
    primary: "See the inbox",
    secondary: "Task, ask, review",
  },
  {
    id: "pull",
    tab: "Pull context",
    isNew: true,
    title: "Pull what another room already knows",
    prompt: { who: "@plural", text: "Pull the card from the auth room and plan the login page against the same token format." },
    image: "/shots/agent-asks.jpg",
    primary: "Try a pull",
    secondary: "Card, briefing, history",
  },
  {
    id: "crew",
    tab: "Lend an agent",
    title: "Borrow a colleague's agent",
    prompt: { who: "@plural", text: "Ask the explore sub-agent how saving to localStorage would work here. Report only." },
    image: "/shots/crew.jpg",
    primary: "Meet the crew",
    secondary: "Sub-agents",
  },
  {
    id: "preview",
    tab: "Live preview",
    title: "Everyone sees the same preview",
    prompt: { who: "@dana", text: "Make the Add button match the brand and show it in the preview for everyone." },
    image: "/shots/preview.jpg",
    primary: "Share a preview",
    secondary: "Board and preview",
  },
  {
    id: "approvals",
    tab: "Approvals",
    title: "Every write waits for the host",
    prompt: { who: "@plural", text: "The agent wants to edit index.html. Allow once, for the session, or reject." },
    image: "/shots/approval.jpg",
    primary: "Set the rules",
    secondary: "Roles and approvals",
  },
];

export type Flow = {
  title: string;
  isNew?: boolean;
  text: string;
  tags: string[];
  image: string;
  cat: string;
};

export const CATEGORIES = [
  { id: "popular", label: "Popular", icon: "Fire" },
  { id: "channels", label: "Channels", icon: "Hash" },
  { id: "rooms", label: "Rooms", icon: "Door" },
  { id: "inbox", label: "Inbox", icon: "Tray" },
  { id: "agents", label: "Agents", icon: "Robot" },
  { id: "context", label: "Context", icon: "Stack" },
  { id: "safety", label: "Safety", icon: "ShieldCheck" },
] as const;

/** One-click flows: real things v2 does, grouped like a game menu. */
export const FLOWS: Flow[] = [
  { cat: "rooms", title: "Shared room", isNew: true, text: "Mark a room shared and its card shows up in the channel. Teammates join as viewers in one click; you grant writing.", tags: ["Rooms", "Viewer by default"], image: "/shots/session.jpg" },
  { cat: "inbox", title: "Task to a teammate", isNew: true, text: "Send a task, ask or review to a person. They start it now, queue it, fork a room with your context, or decline.", tags: ["Inbox", "task · ask · review"], image: "/shots/mission-control.jpg" },
  { cat: "context", title: "Pull a room card", isNew: true, text: "A card without a model: last prompts, changed files, branch, status. Plus a summary after a pause, on the owner's key.", tags: ["/context", "Card"], image: "/shots/agent-asks.jpg" },
  { cat: "channels", title: "Channel notes", isNew: true, text: "Pinned context is always in the prompt. Notes are a log read on demand: anyone proposes, an editor accepts.", tags: ["Channels", "Pinned · notes"], image: "/shots/board.jpg" },
  { cat: "channels", title: "Channel kits", text: "A channel declares the MCP servers and skills the team uses. Each person connects with their own keys, kept on their computer.", tags: ["MCP", "Skills"], image: "/shots/crew.jpg" },
  { cat: "agents", title: "Lend your agent", text: "A colleague's agent works on their laptop, in their folder, and answers in your room.", tags: ["Teammates", "Own computer"], image: "/shots/crew.jpg" },
  { cat: "agents", title: "Sub-agents", text: "The agent hands a scoped task to explore or grill-me and gets a short report back.", tags: ["Crew", "Fast model"], image: "/shots/crew.jpg" },
  { cat: "rooms", title: "Live preview and board", text: "The agent sketches a wireframe on the board, builds the page, and everyone in the room sees the same preview.", tags: ["/draw", "Preview"], image: "/shots/board.jpg" },
  { cat: "inbox", title: "Mission control", text: "Every approval and question across your rooms in one place. Answer from the card without opening the room.", tags: ["Inbox", "Desktop"], image: "/shots/mission-control.jpg" },
  { cat: "context", title: "Layered context", text: "Platform, organization, channel, project, room, pulled. A stable order for caching and a token budget per layer.", tags: ["Context", "Budgets"], image: "/shots/agent-asks.jpg" },
  { cat: "safety", title: "Approvals", text: "Writes and commands wait for the host. A task from a colleague never gets auto-approval.", tags: ["Policy", "Host decides"], image: "/shots/approval.jpg" },
  { cat: "safety", title: "Private stays private", text: "Private rooms never leave your computer. The upload code is in one open module with tests that say so.", tags: ["Open host", "GPL-3.0"], image: "/shots/session.jpg" },
];

export const LAYERS = [
  { name: "Platform", note: "How Plural works" },
  { name: "Organization", note: "Who you are as a team" },
  { name: "Channel", note: "Pinned + notes" },
  { name: "Project", note: "AGENTS.md" },
  { name: "Room", note: "This session" },
  { name: "Pulled", note: "Tagged with its source" },
];

export type Plan = {
  id: string;
  name: string;
  blurb: string;
  price: string;
  unit: string;
  cta: string;
  href: string;
  tone: "dark" | "lime" | "pink";
  ribbon?: string;
  headline: string;
  features: string[];
};

export const PLANS: Plan[] = [
  {
    id: "personal",
    name: "Personal",
    blurb: "For your own rooms",
    price: "$0",
    unit: "forever",
    cta: "Download free",
    href: DOWNLOAD,
    tone: "dark",
    headline: "Local private rooms",
    features: ["Your own models, keys, MCP and skills", "Join organizations as a guest", "Basic remote access", "Desktop, browser and terminal"],
  },
  {
    id: "team-free",
    name: "Team Free",
    blurb: "For a small crew getting started",
    price: "$0",
    unit: "up to 3 contributors",
    cta: "Start a team",
    href: WEB,
    tone: "dark",
    headline: "Up to 3 contributors",
    features: ["2 channels", "5 active shared rooms", "30 days of team history", "Basic room cards and inbox"],
  },
  {
    id: "team-pro",
    name: "Team Pro",
    blurb: "For teams that ship with agents",
    price: "$20",
    unit: "/ active contributor / month",
    cta: "Get Team Pro",
    href: WEB,
    tone: "lime",
    ribbon: "Most popular",
    headline: "Unlimited channels and rooms",
    features: [
      "Full organization and channel context",
      "Pull, fork, inbox tasks and review",
      "Server-side room cards",
      "Configurable retention",
      "Channel kits: MCP and skills",
      "Admin roles",
      "Summaries or full storage within quota",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    blurb: "For security reviews and scale",
    price: "Custom",
    unit: "talk to us",
    cta: "Contact sales",
    href: REPO,
    tone: "pink",
    ribbon: "Security first",
    headline: "SAML / SCIM",
    features: ["Audit log", "Retention policies", "Domain claiming", "Data residency", "Advanced security controls", "SLA and support"],
  },
];

/** Comparison table: a row per capability, a cell per plan (true, false or text). */
export const COMPARE: { group: string; rows: [string, ...(string | boolean)[]][] }[] = [
  {
    group: "Rooms",
    rows: [
      ["Local private rooms", true, true, true, true],
      ["Shared rooms", false, "5 active", "Unlimited", "Unlimited"],
      ["Channels", false, "2", "Unlimited", "Unlimited"],
      ["Contributors", "Just you", "Up to 3", "Per seat", "Custom"],
    ],
  },
  {
    group: "Context",
    rows: [
      ["Room cards", false, "Basic", "Server-side", "Server-side"],
      ["Org and channel context", false, false, true, true],
      ["Pull and fork", false, false, true, true],
      ["Team history", false, "30 days", "Configurable", "Policies"],
    ],
  },
  {
    group: "Admin and security",
    rows: [
      ["Admin roles", false, false, true, true],
      ["SAML / SCIM", false, false, false, true],
      ["Audit log", false, false, false, true],
      ["Data residency", false, false, false, true],
    ],
  },
];

export const FAQ = [
  { q: "Where does my code go?", a: "Nowhere new. The agent runs on the host's computer with the host's keys. Private rooms never leave it; shared rooms publish a card and, if your organization picks full storage, a log of events every member may see." },
  { q: "Who pays for the model?", a: "Whoever runs the agent, with their own key or subscription. Plural Workspaces charges for the team layer: channels, shared rooms, inbox and context." },
  { q: "What is an active contributor?", a: "Someone who prompted an agent in a shared room or sent work through the inbox in the billing month. Viewers and guests are free." },
  { q: "Which agents work in Plural?", a: "Plural's own agent, plus Claude Code, Codex and other harnesses. Models: Claude, GPT, Gemini, Grok, DeepSeek, OpenRouter, Ollama and any OpenAI-compatible endpoint." },
  { q: "Is it open source?", a: "The host, the clients and the protocol are GPL-3.0, so you can check in code what leaves your computer. The hub that keeps organizations and channels is run by us." },
];
