// Where every link on the site goes. Labels live in the dictionaries (src/i18n), in the same order as these
// lists. Pages from the site plan that do not exist yet point at the section that covers them, so no link is dead.
import { SLUGS } from "@/content/pages/types";

export const REPO = "https://github.com/Plural-Organization/Plural";
export const WEB = "/app";
export const DOCS = "/docs";
export const UPDATES = "/updates";
export const USE_CASES = "/use-cases";
export const INSTALL = "curl -fsSL https://raw.githubusercontent.com/Plural-Organization/Plural/main/install.sh | sh -s -- --app";

/** Site paths; pass them through href() from useI18n() so they keep the reader's language. */
export const PRODUCT_HREFS = SLUGS.map((slug) => `/product/${slug}`);
export const AGENT_HREFS = ["/#agents", "/#agents", "/#agents", "/#agents"];
