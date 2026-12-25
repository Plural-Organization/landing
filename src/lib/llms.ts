import { AGENT_PROMPT } from "@/components/home/links";
import { AGENT_PAGES, AGENT_SLUGS, PAGES, type ProductCopy, SLUGS } from "@/content/pages";
import { REPO } from "@/data/site";
import { en } from "@/i18n/en";
import { SITE_URL } from "./seo";

// /llms.txt and /llms-full.txt: the site in plain Markdown for AI assistants and the agents people ask about us
// (llmstxt.org). Built from the same English words as the pages, so it never says something the site does not.

const pages = PAGES.en;
const agents = AGENT_PAGES.en;
const link = (title: string, path: string, note: string) => `- [${title}](${SITE_URL}${path}): ${note}`;

function head() {
  return [`# Plural`, "", `> ${en.meta.description}`, "", en.closing.text, ""];
}

export function llmsIndex(): string {
  return [
    ...head(),
    "## Product",
    ...SLUGS.map((s) => link(pages.product[s].title, `/product/${s}`, pages.product[s].meta.description)),
    "",
    "## Agents",
    ...AGENT_SLUGS.map((s) => link(agents.pages[s].title, `/agents/${s}`, agents.pages[s].meta.description)),
    "",
    "## Use cases and pricing",
    link(pages.cases.title, "/use-cases", pages.cases.meta.description),
    link("Pricing", "/pricing", en.meta.pricingDescription),
    link("Updates", "/updates", en.meta.updatesDescription),
    "",
    "## Docs and code",
    `- [Documentation](${SITE_URL}/docs): installing Plural, rooms, agents, configuration and security.`,
    `- [Source code](${REPO}): the host, the clients and the protocol, GPL-3.0.`,
    `- [Releases](${REPO}/releases): the desktop app for macOS, Windows and Linux.`,
    "",
    "## Optional",
    link("Everything on this site in one file", "/llms-full.txt", "the text of every page above, with the FAQ."),
    link("Privacy Policy", "/privacy", "what Plural keeps and what stays on your computer."),
    link("Terms of Service", "/terms", "the terms for using Plural."),
    "",
  ].join("\n");
}

function section(page: ProductCopy, path: string) {
  return [
    `## ${page.title}`,
    "",
    `${SITE_URL}${path}`,
    "",
    page.lead,
    "",
    ...(page.extra ? [`### ${page.extra.title}`, "", page.extra.text, ""] : []),
    `### ${page.stepsTitle}`,
    ...page.steps.map((s, k) => `${k + 1}. ${s.title}. ${s.text}`),
    "",
    `### ${page.detailsTitle}`,
    ...page.details.map((d) => `- ${d.title}${d.soon ? " (coming next)" : ""}. ${d.text}`),
    "",
    `### ${page.limitsTitle}`,
    ...page.limits.map((l) => `- ${l}`),
    "",
  ];
}

export function llmsFull(): string {
  return [
    ...head(),
    "## Questions teams ask first",
    "",
    ...en.faq.items.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    ...SLUGS.flatMap((s) => section(pages.product[s], `/product/${s}`)),
    ...AGENT_SLUGS.flatMap((s) => section(agents.pages[s], `/agents/${s}`)),
    `## ${agents.prompt.title}`,
    "",
    agents.prompt.text,
    "",
    "```text",
    AGENT_PROMPT,
    "```",
    "",
    `## ${pages.cases.title}`,
    "",
    `${SITE_URL}/use-cases`,
    "",
    pages.cases.lead,
    "",
    ...pages.cases.stories.flatMap((s) => [`### ${s.pain}`, "", s.text, "", ...s.steps.map((x, k) => `${k + 1}. ${x}`), "", s.result, ""]),
  ].join("\n");
}
