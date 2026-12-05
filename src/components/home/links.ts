// Where every link on the home page goes. Pages from the site plan that do not exist yet point at the
// section of this page that covers them, so no link is dead.
export const DOWNLOAD = "https://github.com/Plural-Organization/plural-code/releases/latest";
export const REPO = "https://github.com/Plural-Organization/Plural";
export const WEB = "/app";
export const DOCS = "/docs";
export const UPDATES = "/updates";
export const INSTALL = "curl -fsSL https://raw.githubusercontent.com/Plural-Organization/Plural/main/install.sh | sh";

export const PRODUCT = [
  { label: "Rooms", note: "Watch and prompt one agent together", href: "/#workspace" },
  { label: "Channels", note: "Shared context per area of work", href: "/#features" },
  { label: "Inbox", note: "Send a task to a person", href: "/#features" },
  { label: "Context", note: "Pull what another room knows", href: "/#features" },
  { label: "Approvals", note: "Every write waits for the host", href: "/#features" },
  { label: "Desktop, web, terminal, phone", note: "Join from anywhere", href: "/#surfaces" },
];

export const AGENTS = [
  { label: "Claude Code", note: "Anthropic's coding agent", href: "/#agents" },
  { label: "Codex", note: "OpenAI's coding agent", href: "/#agents" },
  { label: "Plural agent", note: "Ours, with any model", href: "/#agents" },
  { label: "Other models", note: "Gemini, DeepSeek, Ollama and more", href: "/#agents" },
];
