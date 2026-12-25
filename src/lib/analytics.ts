import posthog, { type CaptureResult } from "posthog-js";
import { BUILDS, REPO } from "@/data/site";
import { hasLocale, stripLocale } from "@/i18n/config";
import { campaignProperties, getCampaign, type Campaign } from "./campaign";

// The one place the site talks to PostHog. Analytics is off unless the build has a project key, so a fork or a
// local run sends nothing. No cookies, no recording of clicks or screens: only page visits and the events named
// here. The one thing kept in the browser is the visit's campaign tags, in sessionStorage (lib/campaign.ts).
// Clicks are read in one place (trackClicks below) from the links and buttons themselves, so a new page or
// button needs no code here: a link to a download, the web app, GitHub or the docs counts wherever it is, and a
// copy button counts when it carries data-track.

// `next dev` with NEXT_PUBLIC_ANALYTICS_DRY_RUN=1 runs the SDK with a stand-in key and logs each event as it would
// leave, after scrubbing, instead of sending it. Production builds ignore the flag.
const DRY_RUN = process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_ANALYTICS_DRY_RUN === "1";
const KEY = DRY_RUN ? "phc_dry_run" : process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = DRY_RUN ? "http://127.0.0.1:9" : "https://eu.i.posthog.com";

export type CtaLocation = "hero" | "header" | "menu" | "install" | "footer" | "page";
export type DesktopArch = "arm64" | "x64";
type CampaignTags = Pick<Campaign, "utm_source" | "utm_medium" | "utm_campaign">;
type DownloadCta = "download_mac" | "download_windows" | "download_linux";
type Cta = DownloadCta | "copy_curl" | "copy_agent_prompt" | "open_web" | "github" | "docs";
// The page an event came from, without its language, and the language apart: one funnel per page, any language.
type Where = { page: string; locale: string };

// What was downloaded, by the names the count of release files uses (release_downloads in the Plural repository).
type Build = { os: "darwin" | "windows" | "linux"; arch: DesktopArch; format: "dmg" | "exe" | "appimage" | "deb" };

type Events = {
  command_copied: { command: string };
  cta_clicked: { cta: Cta; location: CtaLocation };
  desktop_download_clicked: Build & { location: CtaLocation };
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
  const lang = window.location.pathname.split("/")[1] ?? "";
  const where: Where = { page: stripLocale(window.location.pathname), locale: hasLocale(lang) ? lang : "en" };
  const payload: Events[Name] & CampaignTags & Where = { ...campaignProperties(), ...where, ...properties };
  if (process.env.NODE_ENV === "development") console.info("[track]", name, payload);
  if (started) posthog.capture(name, payload, { send_instantly: true });
}

const COPIES: Record<string, Cta> = { copy_curl: "copy_curl", copy_agent_prompt: "copy_agent_prompt" };

/** Which part of the page a click came from, by the landmark around it. The first section of the page is the hero. */
function locate(el: Element): CtaLocation {
  if (el.closest("[role=dialog]")) return "menu";
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  if (el.closest("#how")) return "install";
  const section = el.closest("main > section, main > div > section");
  return section && section === document.querySelector("main section") ? "hero" : "page";
}

const DOWNLOADS: Record<string, { cta: DownloadCta; build: Build }> = {
  [BUILDS.macArm]: { cta: "download_mac", build: { os: "darwin", arch: "arm64", format: "dmg" } },
  [BUILDS.macIntel]: { cta: "download_mac", build: { os: "darwin", arch: "x64", format: "dmg" } },
  [BUILDS.windows]: { cta: "download_windows", build: { os: "windows", arch: "x64", format: "exe" } },
  [BUILDS.linuxAppImage]: { cta: "download_linux", build: { os: "linux", arch: "x64", format: "appimage" } },
  [BUILDS.linuxDeb]: { cta: "download_linux", build: { os: "linux", arch: "x64", format: "deb" } },
  [BUILDS.linuxDebArm]: { cta: "download_linux", build: { os: "linux", arch: "arm64", format: "deb" } },
};

/** What a link or button is, or null for every other click. */
function ctaOf(el: Element): { cta: Cta; build?: Build } | null {
  const copy = el.closest("[data-track]")?.getAttribute("data-track");
  if (copy && COPIES[copy]) return { cta: COPIES[copy] };
  const a = el.closest("a[href]");
  if (!a) return null;
  const href = a.getAttribute("href") ?? "";
  // Before GitHub: the builds are files of its releases.
  const download = DOWNLOADS[href];
  if (download) return download;
  if (href === "/app" || href.startsWith("/app/") || href.startsWith("/app?")) return { cta: "open_web" };
  if (href.startsWith(REPO)) return { cta: "github" };
  if (href === "/docs" || href.startsWith("/docs/") || href.startsWith("https://plrl.host/docs")) return { cta: "docs" };
  return null;
}

let listening = false;

/** Counts the clicks on downloads, the web app, GitHub, the docs and the copy buttons, wherever they are. */
export function trackClicks(): void {
  if (listening || !started) return;
  listening = true;
  document.addEventListener(
    "click",
    (event) => {
      const el = event.target instanceof Element ? event.target : null;
      const found = el && ctaOf(el);
      if (!el || !found) return;
      const location = locate(el);
      track("cta_clicked", { cta: found.cta, location });
      if (found.build) track("desktop_download_clicked", { ...found.build, location });
    },
    { capture: true },
  );
}
