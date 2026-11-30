"use client";

import { useEffect, useState } from "react";
import type { DesktopArch } from "../lib/analytics";

type HighEntropy = { getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string }> };

// Only Chromium browsers say which chip a Mac has (User-Agent Client Hints). Safari and Firefox do not, and most Macs
// sold since 2020 are Apple silicon, so arm64 is the default and the other build is one link away.
let detected: Promise<DesktopArch | null> | null = null;

function detect(): Promise<DesktopArch | null> {
  detected ??= (async () => {
    try {
      const data = (navigator as Navigator & { userAgentData?: HighEntropy }).userAgentData;
      const { architecture } = (await data?.getHighEntropyValues?.(["architecture"])) ?? {};
      return architecture === "arm" ? "arm64" : architecture === "x86" ? "x64" : null;
    } catch {
      return null;
    }
  })();
  return detected;
}

// The chip to offer first, and whether the browser actually said so.
export function useArch(): { arch: DesktopArch; known: boolean } {
  const [found, setFound] = useState<DesktopArch | null>(null);
  useEffect(() => {
    let live = true;
    detect().then((arch) => { if (live) setFound(arch); });
    return () => { live = false; };
  }, []);
  return { arch: found ?? "arm64", known: found !== null };
}
