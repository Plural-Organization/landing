import posthog, { type CaptureResult } from "posthog-js";
import { campaignProperties, getCampaign, type Campaign } from "./campaign";

// The one place the site talks to PostHog. Analytics is off unless the build has a project key, so a fork or a
// local run sends nothing. No cookies, no recording of clicks or screens: only page visits and the events named
// here. The one thing kept in the browser is the visit's campaign tags, in sessionStorage (lib/campaign.ts).

// `next dev` with NEXT_PUBLIC_ANALYTICS_DRY_RUN=1 runs the SDK with a stand-in key and logs each event as it would
// leave, after scrubbing, instead of sending it. Production builds ignore the flag.
const DRY_RUN = process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_ANALYTICS_DRY_RUN === "1";
const KEY = DRY_RUN ? "phc_dry_run" : process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = DRY_RUN ? "http://127.0.0.1:9" : "https://eu.i.posthog.com";

export type CtaLocation = "hero" | "header" | "menu" | "install" | "footer";
export type DesktopArch = "arm64" | "x64";
type CampaignTags = Pick<Campaign, "utm_source" | "utm_medium" | "utm_campaign">;

type Events = {
  command_copied: { command: string };
  cta_clicked: { cta: "download_mac" | "copy_curl" | "open_web" | "github" | "docs"; location: CtaLocation };
  desktop_download_clicked: { arch: DesktopArch; location: CtaLocation };
};

// An address can carry a secret in its query or fragment (a room invite is ?join=…), and the web client shares
// this origin, so it can arrive here as a referrer. Campaign tags are read into their own properties before this.
function withoutSecrets(value: unknown): unknown {
  if (typeof value === "string") return /^https?:\/\//i.test(value) ? value.replace(/[?#].*$/, "") : value;
  if (Array.isArray(value)) return value.map(withoutSecrets);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, withoutSecrets(item)]));
  }
  return value;
}

// PostHog reads utm_* from the address only on the page the visitor landed on. Events on later pages of the visit
// (a page view after following a link here) get the tags kept for the visit, unless the event already has its own.
function withCampaign(properties: CaptureResult["properties"]): CaptureResult["properties"] {
  const campaign = getCampaign();
  const filled = { ...properties };
  for (const [name, value] of Object.entries(campaign)) if (filled[name] == null) filled[name] = value;
  return filled;
}

function scrub(event: CaptureResult | null): CaptureResult | null {
  if (!event) return null;
  return {
    ...event,
    properties: withoutSecrets(withCampaign(event.properties)) as CaptureResult["properties"],
    $set: withoutSecrets(event.$set) as CaptureResult["$set"],
    $set_once: withoutSecrets(event.$set_once) as CaptureResult["$set_once"],
  };
}

// Checked here: in cookieless mode the SDK sends events whatever its own respect_dnt option says.
function asksNotToBeTracked(): boolean {
  const { doNotTrack, globalPrivacyControl } = navigator as Navigator & { globalPrivacyControl?: boolean };
  return doNotTrack === "1" || globalPrivacyControl === true;
}

let started = false;

function logInstead(event: CaptureResult | null): null {
  const scrubbed = scrub(event);
  if (scrubbed) console.info("[posthog dry run]", scrubbed.event, scrubbed.properties);
  return null;
}

export function startAnalytics(): void {
  if (!KEY || asksNotToBeTracked()) return;
  posthog.init(KEY, {
    api_host: HOST,
    defaults: "2026-05-30",
    cookieless_mode: "always",
    before_send: DRY_RUN ? logInstead : scrub,
    // Everything that would otherwise be switched on from the project settings stays off here, in code.
    autocapture: false,
    capture_heatmaps: false,
    capture_dead_clicks: false,
    capture_exceptions: false,
    capture_performance: false,
    disable_session_recording: true,
    disable_surveys: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
  });
  started = true;
}

// Every event carries the visit's campaign tags, so each launch channel gets its own funnel. A click often leaves the
// page (the web client) or starts a download, so it is sent at once rather than batched.
export function track<Name extends keyof Events>(name: Name, properties: Events[Name]): void {
  const payload: Events[Name] & CampaignTags = { ...campaignProperties(), ...properties };
  if (process.env.NODE_ENV === "development") console.info("[track]", name, payload);
  if (started) posthog.capture(name, payload, { send_instantly: true });
}
