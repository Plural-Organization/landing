import type { Theme } from "./theme";

// The captures of the app: made ahead in a few widths by scripts/shots.sh and served as they are, so no visitor waits
// for an image to be resized. Retake them in public/shots/v4 (and its dark folder), then run the script.

/** The whole window of the app, 2560 by 1600. */
export type ShotName = "tasks" | "chapters" | "files" | "handoff-ask" | "handoff" | "approval" | "chat" | "context" | "connectors" | "mission" | "watch" | "done";

const DIR = "/shots/v5";
export const WIDE = { widths: [828, 1280, 1920, 2560], width: 2560, height: 1600 };
export const PHONE = { widths: [480, 860], width: 860, height: 1864 };

export const shotUrl = (name: string, theme: Theme, width: number) => `${DIR}/${theme === "dark" ? "dark/" : ""}${name}-${width}.webp`;
export const srcSet = (name: string, theme: Theme, { widths }: { widths: number[] }) => widths.map((w) => `${shotUrl(name, theme, w)} ${w}w`).join(", ");
