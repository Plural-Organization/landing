import { LEGAL, REPO } from "@/data/site";
import { type Locale, localePath } from "@/i18n/config";
import { SITE_NAME, SITE_URL } from "./seo";

// The structured data of the site (schema.org), built from the same words the pages show.

const abs = (locale: Locale, path: string) => `${SITE_URL}${localePath(locale, path)}`;

/** Who we are and what the product is, for the home page of each language. */
export function siteSchema(locale: Locale, text: { description: string }) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.svg`,
      sameAs: ["https://github.com/Plural-Organization", REPO, "https://pypi.org/project/plural-agent/"],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: locale,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#app`,
      name: SITE_NAME,
      alternateName: ["Plural Workspaces", "Plural AI", "plrl"],
      description: text.description,
      url: abs(locale, "/"),
      applicationCategory: "DeveloperApplication",
      operatingSystem: "macOS, Windows, Linux, Web",
      downloadUrl: `${REPO}/releases/latest`,
      license: LEGAL.license,
      publisher: { "@id": `${SITE_URL}/#organization` },
      // The free plan only. The paid plan has no billing behind it yet, so no price is claimed for it.
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free for one person and for teams of up to three." },
    },
  ];
}

export function faqSchema(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };
}

/** Where a page sits: Home, then the pages above it, then itself. Paths are site paths without a language. */
export function breadcrumbSchema(locale: Locale, trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, k) => ({ "@type": "ListItem", position: k + 1, name: item.name, item: abs(locale, item.path) })),
  };
}
