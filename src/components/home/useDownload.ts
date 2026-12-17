"use client";

import { BUILDS, DESKTOP } from "@/data/site";
import { useI18n } from "@/i18n/context";
import { useArch } from "@/islands/useArch";
import { type Platform, usePlatform } from "@/islands/usePlatform";
import { DOWNLOAD } from "./links";

/** The newest desktop build for this computer, from the release of Plural itself: the Mac build for its chip
 *  (Apple silicon unless the browser says Intel), the Windows installer, or the Linux AppImage (the .deb on ARM).
 *  A phone, a tablet or a system we cannot tell gets the /download page with every build. */
export function useDownload(): { platform: Platform | null; href: string } {
  const { href } = useI18n();
  const { arch, known } = useArch();
  const { platform, arm } = usePlatform();
  if (platform === "mac") return { platform, href: DESKTOP[arch] };
  if (platform === "windows") return { platform, href: BUILDS.windows };
  if (platform === "linux") return { platform, href: arm || (known && arch === "arm64") ? BUILDS.linuxDebArm : BUILDS.linuxAppImage };
  return { platform, href: href(DOWNLOAD) };
}
