import posthog, { type CaptureResult } from "posthog-js";

// The one place the site talks to PostHog. Analytics is off unless the build has a project key, so a fork or a
// local run sends nothing. No cookies or browser storage, no recording of clicks or screens: only page visits and
// the events named here.

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = "https://eu.i.posthog.com";

type Events = {
  command_copied: { command: string };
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

function scrub(event: CaptureResult | null): CaptureResult | null {
  if (!event) return null;
  return {
    ...event,
    properties: withoutSecrets(event.properties) as CaptureResult["properties"],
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

export function startAnalytics(): void {
  if (!KEY || asksNotToBeTracked()) return;
  posthog.init(KEY, {
    api_host: HOST,
    defaults: "2026-05-30",
    cookieless_mode: "always",
    before_send: scrub,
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

export function track<Name extends keyof Events>(name: Name, properties: Events[Name]): void {
  if (started) posthog.capture(name, properties);
}
