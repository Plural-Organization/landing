"use client";

import { Asleep, Icon, Light } from "@/components/lime/icon";
import { buttonVariants } from "@/components/lime/ui/button";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/lime/utils";
import { prepareTheme, switchTheme, useTheme } from "./theme";
import "./theme.css";

/** Light or dark, as the desktop app offers. The choice is kept in this browser; the first visit follows the system. */
export function ThemeToggle() {
  const { t } = useI18n();
  const next = useTheme() === "dark" ? "light" : "dark";
  const label = t.theme[next];
  const prepare = () => { void prepareTheme(next); };
  return (
    <button type="button" onClick={(e) => { void switchTheme(next, e.currentTarget); }} onPointerEnter={prepare} onFocus={prepare} aria-label={label} title={label} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "w-(--control-sm) px-0")}>
      <span className="sky">
        <span className="sky__sun"><Icon icon={Light} size={16} /></span>
        <span className="sky__moon"><Icon icon={Asleep} size={16} /></span>
      </span>
    </button>
  );
}
