"use client";

import { useEffect, useState } from "react";
import { armOf, type Platform, platformOf } from "../lib/platform";

export type { Platform } from "../lib/platform";

type UAData = { platform?: string; mobile?: boolean };

// The visitor's system, read after the page loads, so the server and the first render agree (null until then).
export function usePlatform(): { platform: Platform | null; arm: boolean } {
  const [found, setFound] = useState<{ platform: Platform | null; arm: boolean }>({ platform: null, arm: false });
  useEffect(() => {
    const data = (navigator as Navigator & { userAgentData?: UAData }).userAgentData;
    const ua = navigator.userAgent;
    const platform = data?.mobile ? "mobile" : platformOf(ua, data?.platform ?? navigator.platform ?? "", navigator.maxTouchPoints ?? 0);
    setFound({ platform, arm: armOf(ua) });
  }, []);
  return found;
}
