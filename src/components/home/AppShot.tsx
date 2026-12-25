import { cn } from "@/lib/lime/utils";
import { PHONE, type ShotName, shotUrl, srcSet, WIDE } from "@/lib/shots";
import type { Theme } from "@/lib/theme";

// A capture of the app comes in both themes. The theme is set before the first paint and flips without a render, so
// both are in the page and CSS shows one. They are lazy, and a lazy image that is not displayed is not downloaded.

type Shot = { alt: string; sizes: string; className?: string };
type Wide = Shot & {
  name: ShotName;
  /** The app's phone screen to show below 640px, where the whole window is too small to read. */
  phone?: PhoneName;
  phoneSizes?: string;
};
export type PhoneName = "m-tasks" | "m-chapters" | "m-handoff" | "m-chat" | "m-context" | "m-connectors" | "m-mission" | "m-watch" | "m-done";

const THEMES: Theme[] = ["light", "dark"];
const only = (theme: Theme) => (theme === "light" ? "on-light" : "on-dark");

/** The whole window of the app. */
export function AppShot({ name, alt, sizes, phone, phoneSizes = "92vw", className }: Wide) {
  return THEMES.map((theme) => (
    <picture key={theme} className={only(theme)}>
      {phone && <source media="(max-width: 639px)" srcSet={srcSet(phone, theme, PHONE)} sizes={phoneSizes} width={PHONE.width} height={PHONE.height} />}
      <img src={shotUrl(name, theme, 1280)} srcSet={srcSet(name, theme, WIDE)} sizes={sizes} width={WIDE.width} height={WIDE.height} alt={alt} loading="lazy" decoding="async" className={cn("block h-auto w-full", className)} />
    </picture>
  ));
}

/** The app on a phone. */
export function PhoneShot({ name, alt, sizes, className }: Shot & { name: PhoneName }) {
  return THEMES.map((theme) => (
    <picture key={theme} className={only(theme)}>
      <img src={shotUrl(name, theme, 480)} srcSet={srcSet(name, theme, PHONE)} sizes={sizes} width={PHONE.width} height={PHONE.height} alt={alt} loading="lazy" decoding="async" className={cn("block h-auto w-full", className)} />
    </picture>
  ));
}
