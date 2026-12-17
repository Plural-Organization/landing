"use client";

import { AppleLogo, DownloadSimple, LinuxLogo, WindowsLogo } from "@phosphor-icons/react";
import { useState } from "react";
import { Badge } from "@/components/lime/ui/badge";
import { Button, buttonVariants } from "@/components/lime/ui/button";
import { CopyButton } from "@/components/lime/ui/copy-button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/lime/ui/dialog";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/lime/utils";
import { useDownload } from "./useDownload";

// The desktop app's download for the visitor's system, marked beta. On a Mac the click starts the download as a
// plain link does and opens a short guide beside it: open the disk image, start Plural, and, since the beta is not
// signed by Apple yet, the one command that lets macOS open it. Windows and Linux get their build without the
// guide; a phone or a system we cannot tell goes to /download.

export const UNQUARANTINE = "xattr -dr com.apple.quarantine /Applications/Plural.app";

const LOGO = { mac: AppleLogo, windows: WindowsLogo, linux: LinuxLogo } as const;

type Props = { label: string; variant?: "primary" | "solid"; size?: "sm" | "lg"; className?: string };

export function DownloadButton({ label, variant = "primary", size = "lg", className }: Props) {
  const { t } = useI18n();
  const { platform, href: download } = useDownload();
  const [open, setOpen] = useState(false);
  const desktop = platform === "mac" || platform === "windows" || platform === "linux" ? platform : null;
  const Logo = desktop ? LOGO[desktop] : DownloadSimple;
  return (
    <>
      <a href={download} onClick={platform === "mac" ? () => setOpen(true) : undefined} className={cn(buttonVariants({ variant, size }), "gap-2", className)}>
        {size === "lg" ? <Logo size={18} weight="fill" aria-hidden /> : null}
        {size === "lg" && desktop ? t.download.for[desktop] : label}
        <span className="rounded-full bg-current/15 px-1.5 text-[0.6875rem] leading-[1.125rem] font-semibold tracking-wide">
          <span className="sr-only">, </span>
          {t.download.beta}
        </span>
      </a>
      {platform === "mac" ? <InstallDialog open={open} onOpenChange={setOpen} download={download} /> : null}
    </>
  );
}

function InstallDialog({ open, onOpenChange, download }: { open: boolean; onOpenChange: (open: boolean) => void; download: string }) {
  const { t } = useI18n();
  const d = t.download;
  const last = d.steps.length - 1;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md">
        <DialogHeader>
          <span aria-hidden className="mb-1 flex size-11 items-center justify-center rounded-full bg-accent-wash text-fg">
            <DownloadSimple size={22} weight="bold" />
          </span>
          <DialogTitle className="flex items-center gap-2">
            {d.title}
            <Badge variant="accent">{d.beta}</Badge>
          </DialogTitle>
          <DialogDescription>{d.text}</DialogDescription>
        </DialogHeader>
        <ol className="flex flex-col gap-4">
          {d.steps.map((step, index) => (
            <li key={step.title} className="flex gap-3">
              <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-2 text-sm font-semibold text-fg tabular-nums">
                {index + 1}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1 pt-0.5">
                <p className="font-medium text-fg">{step.title}</p>
                <p className="text-sm text-pretty text-fg-2">{step.text}</p>
                {index === last ? (
                  <>
                    <div className="mt-1.5 flex items-center gap-2 rounded-control border border-line bg-surface py-1 ps-3 pe-1">
                      <span aria-hidden className="font-mono text-sm text-fg-2 select-none">$</span>
                      <code className="min-w-0 flex-1 overflow-x-auto font-mono text-[13px] whitespace-nowrap text-fg [scrollbar-width:none]">{UNQUARANTINE}</code>
                      <CopyButton value={UNQUARANTINE} label={d.copy} size="icon-sm" />
                    </div>
                    <p className="text-xs text-pretty text-fg-2">{d.why}</p>
                  </>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        <DialogFooter className="items-center sm:justify-between">
          <a href={download} className="text-sm text-fg-2 underline-offset-4 hover:text-fg hover:underline">
            {d.again}
          </a>
          <Button onClick={() => onOpenChange(false)}>{d.close}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
