"use client";

import { Button } from "@heroui/react";
import { Check, Copy } from "@phosphor-icons/react";
import { useState } from "react";
import { track, type CtaLocation } from "../lib/analytics";

export default function CopyButton({ text, location, label = "Copy install command" }: { text: string; location?: CtaLocation; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
      track("command_copied", { command: text });
      // The install command is a call to action; other commands (plural update) are not.
      if (location) track("cta_clicked", { cta: "copy_curl", location });
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 1600);
  };

  return (
    <Button size="sm" variant="primary" onPress={copy} aria-label={label} className="shrink-0">
      {state === "copied" ? <Check size={15} weight="bold" /> : <Copy size={15} />}
      {state === "copied" ? "Copied" : state === "failed" ? "Press ⌘C" : "Copy"}
    </Button>
  );
}
