"use client";

import { DESKTOP } from "@/data/site";
import { useArch } from "@/islands/useArch";

/** The newest desktop build for this Mac, from the release of Plural itself. Apple silicon unless the browser says Intel. */
export function useDownload(): string {
  return DESKTOP[useArch().arch];
}
