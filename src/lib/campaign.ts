// Campaign tags (utm_*) from the address a visitor arrived on. The analytics visitor id changes daily, so the
// channel is kept for the visit in sessionStorage: later events and the link to the web client still carry it.
// Only these tags are kept, only in a strict shape, and nothing else from the address ever goes into a link.

export type Campaign = { utm_source?: string; utm_medium?: string; utm_campaign?: string; utm_content?: string };

// utm_content is kept for PostHog's own properties; links and CTA events carry the first three.
const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
const LINK_KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;
const STORAGE_KEY = "plural.campaign";
// docs/utm.md: lowercase words and hyphens. Anything else (an email, a long id) is dropped, not stored.
const VALUE = /^[a-z0-9][a-z0-9._-]{0,63}$/;

let current: Campaign | null = null;

function fromAddress(search: string): Campaign {
  const params = new URLSearchParams(search);
  const campaign: Campaign = {};
  for (const key of KEYS) {
    const value = params.get(key)?.trim().toLowerCase();
    if (value && VALUE.test(value)) campaign[key] = value;
  }
  return campaign;
}

function fromStorage(): Campaign {
  try {
    const stored = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) ?? "null") as Record<string, unknown> | null;
    if (!stored || typeof stored !== "object") return {};
    const campaign: Campaign = {};
    for (const key of KEYS) {
      const value = stored[key];
      if (typeof value === "string" && VALUE.test(value)) campaign[key] = value;
    }
    return campaign;
  } catch {
    return {};
  }
}

// Called once per page load, before analytics starts. A new set of tags replaces the stored one whole.
export function captureCampaign(): Campaign {
  if (typeof window === "undefined") return {};
  const landed = fromAddress(window.location.search);
  if (landed.utm_source) {
    current = landed;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(landed));
    } catch {
      // Storage can be blocked; the tags then last for this page only.
    }
  } else {
    current = fromStorage();
  }
  return current;
}

export function getCampaign(): Campaign {
  if (current === null) captureCampaign();
  return current ?? {};
}

// The three tags CTA events carry.
export function campaignProperties(): Pick<Campaign, (typeof LINK_KEYS)[number]> {
  const campaign = getCampaign();
  const properties: Pick<Campaign, (typeof LINK_KEYS)[number]> = {};
  for (const key of LINK_KEYS) if (campaign[key]) properties[key] = campaign[key];
  return properties;
}

// The web client's first page view reads the channel from its own address.
export function withCampaign(href: string): string {
  const properties = campaignProperties();
  if (!properties.utm_source) return href;
  const url = new URL(href, window.location.origin);
  for (const key of LINK_KEYS) {
    const value = properties[key];
    if (value) url.searchParams.set(key, value);
  }
  return url.origin === window.location.origin ? `${url.pathname}${url.search}${url.hash}` : url.toString();
}
