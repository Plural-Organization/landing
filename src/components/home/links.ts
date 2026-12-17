// Where every link on the site goes. Labels live in the dictionaries (src/i18n), in the same order as these
// lists.
import { AGENT_SLUGS, SLUGS } from "@/content/pages/types";

export const REPO = "https://github.com/Plural-Organization/Plural";
export const WEB = "/app";
export const DOCS = "/docs";
export const UPDATES = "/updates";
export const DOWNLOAD = "/download";
export const USE_CASES = "/use-cases";
export const INSTALL = "curl -fsSL https://raw.githubusercontent.com/Plural-Organization/Plural/main/install.sh | sh -s -- --app";

/** Site paths; pass them through href() from useI18n() so they keep the reader's language. */
export const PRODUCT_HREFS = SLUGS.map((slug) => `/product/${slug}`);
export const AGENT_HREFS = AGENT_SLUGS.map((slug) => `/agents/${slug}`);

// What a person pastes into the agent they already use to set Plural up. A copy of daemonPrompt() in the app
// (app/src/lib/install.ts in the Plural repository): keep the two the same.
export const AGENT_PROMPT = [
  "Set up Plural on this computer so I can start rooms from the Plural website. Run the steps yourself without asking me questions. Stop only if a step fails, or when a step needs me (marked below).",
  "",
  "1. Check the system with `uname -sm`. Plural runs on macOS and Linux; on Windows stop and tell me to use WSL.",
  "2. Install it into my home folder, without sudo:",
  "   curl -fsSL https://raw.githubusercontent.com/Plural-Organization/Plural/main/install.sh -o /tmp/plural-install.sh",
  "   sh /tmp/plural-install.sh",
  '3. Sign in. This opens my browser and I approve it there (needs me). It also starts the daemon in the background. Wait until it prints "Linked to" and "daemon is running":',
  "   plural login",
  "4. Check it answers: curl -s http://127.0.0.1:47831/v1/status",
  "",
  "Then tell me to go back to the Plural page and press Allow when my browser asks to access the local network (needs me).",
  "Do not read my files, keys or environment variables, do not use sudo, and do not run anything that is not listed here. When you are done, reply with one line: PLURAL_OK, or what went wrong.",
].join("\n");
