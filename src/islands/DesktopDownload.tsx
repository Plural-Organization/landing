"use client";

import { AppleLogo } from "@phosphor-icons/react";
import { buttonClass } from "../components/ButtonLink";
import { DESKTOP } from "../data/site";
import { track, type CtaLocation, type DesktopArch } from "../lib/analytics";
import { useArch } from "./useArch";

const CHIP: Record<DesktopArch, string> = { arm64: "Apple silicon", x64: "Intel" };

function record(arch: DesktopArch, location: CtaLocation) {
  track("cta_clicked", { cta: "download_mac", location });
  track("desktop_download_clicked", { arch, location });
}

// The primary call to action: Plural Code for the visitor's Mac, Apple silicon unless the browser says Intel.
export function DownloadButton({ location, className = "" }: { location: CtaLocation; className?: string }) {
  const { arch } = useArch();
  return (
    <a href={DESKTOP[arch]} onClick={() => record(arch, location)} className={`${buttonClass("primary", "lg")} ${className}`}>
      <AppleLogo size={18} weight="fill" />
      Download for Mac
    </a>
  );
}

// The other build, for a Mac the guess got wrong.
export function OtherChipLink({ location, className = "" }: { location: CtaLocation; className?: string }) {
  const { arch, known } = useArch();
  const other: DesktopArch = arch === "arm64" ? "x64" : "arm64";
  return (
    <a href={DESKTOP[other]} onClick={() => record(other, location)} className={className}>
      {known ? `${CHIP[other]} Mac?` : "Intel Mac?"}
    </a>
  );
}
