"use client";

import { useEffect, useState } from "react";
import { Asleep, Icon, Light } from "@/components/lime/icon";
import { buttonVariants } from "@/components/lime/ui/button";
import { cn } from "@/lib/lime/utils";

/** Light or dark, as the desktop app offers. The choice is kept in this browser; the first visit follows the system. */
export function ThemeToggle() {
  const [dark, setDark] = useState(true);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  const flip = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("plural.theme", next); } catch {}
    setDark(!dark);
  };
  const label = dark ? "Light theme" : "Dark theme";
  return (
    <button type="button" onClick={flip} aria-label={label} title={label} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "w-(--control-sm) px-0")}>
      <Icon icon={dark ? Light : Asleep} size={16} />
    </button>
  );
}

/** Sets the theme before the first paint, so the page never flashes the other one. */
export const THEME_SCRIPT = `try{var t=localStorage.getItem("plural.theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}`;
