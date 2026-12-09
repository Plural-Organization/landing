import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Everything public is open to everyone, search engines and the crawlers of AI assistants alike: the site is
// how people and assistants learn what Plural is. The web app and its files are the product, not pages to index.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/app", "/assets/", "/art/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
