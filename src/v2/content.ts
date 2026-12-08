// The plans' ids and links. Their words are in src/i18n, their prices in components/home/promo.ts.
export const DOWNLOAD = "https://github.com/Plural-Organization/Plural/releases/latest";
export const REPO = "https://github.com/Plural-Organization/Plural";
export const WEB = "/app";

export type Plan = { id: "personal" | "team-free" | "team-pro" | "enterprise"; href: string; featured?: boolean };

export const PLANS: Plan[] = [
  { id: "personal", href: DOWNLOAD },
  { id: "team-free", href: WEB },
  { id: "team-pro", href: WEB, featured: true },
  { id: "enterprise", href: REPO },
];
