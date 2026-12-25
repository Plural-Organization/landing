"use client";

import { ThemeToggle } from "./ThemeToggle";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LogoMark from "@/components/LogoMark";
import { ChevronDown, Earth, Icon, LogoGithub, Menu } from "@/components/lime/icon";
import { Badge } from "@/components/lime/ui/badge";
import { Button, buttonVariants } from "@/components/lime/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@/components/lime/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/lime/ui/dropdown-menu";
import { isLocalized, LOCALE_NAME, LOCALE_SHORT, LOCALES, localePath, stripLocale } from "@/i18n/config";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/lime/utils";
import { shortLeft, useTimeLeft } from "./Countdown";
import { DOCS, DOWNLOAD, PRODUCT_HREFS, REPO, UPDATES, USE_CASES } from "./links";
import { DownloadButton } from "./DownloadButton";
import { PROMO } from "./promo";

type Link = { label: string; note?: string; href: string };

function NavMenu({ label, items }: { label: string; items: Link[] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="sm" />}>
        {label}
        <Icon icon={ChevronDown} size={16} className="text-fg-3" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-64">
        {items.map((item) => (
          <DropdownMenuItem key={item.label} render={<a href={item.href} />} className="flex-col items-start gap-0">
            <span className="text-sm font-medium text-fg">{item.label}</span>
            {item.note && <span className="text-sm text-fg-2">{item.note}</span>}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** The language picker: the same page in each language. English is first and is the default. */
function LanguageMenu({ path }: { path: string }) {
  const { locale, t } = useI18n();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="sm" aria-label={`${t.lang.label}: ${LOCALE_NAME[locale]}`} />}>
        <Icon icon={Earth} size={16} />
        {LOCALE_SHORT[locale]}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t.lang.label}</DropdownMenuLabel>
          {LOCALES.map((l) => (
            <DropdownMenuItem key={l} render={<a href={localePath(l, path)} hrefLang={l} lang={l} aria-current={l === locale ? "true" : undefined} />}>
              <span className="flex-1">{LOCALE_NAME[l]}</span>
              <span className="text-sm text-fg-3">{LOCALE_SHORT[l]}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** The menu below the wide breakpoint: the whole screen, with rows a thumb can hit. */
function MobileMenu({ product, pages, path }: { product: Link[]; pages: Link[]; path: string }) {
  const { t, href } = useI18n();
  const row = "flex min-h-12 flex-col justify-center rounded-field px-3 py-2 text-base font-medium text-fg no-underline active:bg-surface-2 aria-[current=page]:bg-surface-2";
  // A link to a section of the page you are on does not reload it, so the menu closes on every choice.
  const link = (item: Link) => (
    <li key={item.label}>
      <DialogClose nativeButton={false} render={<a href={item.href} aria-current={item.href === href(path) ? "page" : undefined} />} className={row}>
        {item.label}
        {item.note && <span className="text-sm font-normal text-fg-2">{item.note}</span>}
      </DialogClose>
    </li>
  );
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="ghost" size="icon" aria-label={t.nav.openMenu} className="lg:hidden" />}>
        <Icon icon={Menu} size={20} />
      </DialogTrigger>
      <DialogContent className="start-0 top-0 flex h-dvh max-h-none w-screen max-w-none translate-x-0 translate-y-0 gap-4 rounded-none p-4 rtl:translate-x-0">
        <DialogTitle className="flex min-h-8 items-center">
          <DialogClose nativeButton={false} render={<a href={href("/")} />} className="flex min-h-8 items-center gap-2 rounded-md text-fg no-underline">
            <LogoMark size={24} />
            plural
          </DialogClose>
        </DialogTitle>
        <nav aria-label={t.nav.main} className="flex flex-col gap-4">
          <ul className="flex flex-col">{pages.map(link)}</ul>
          <div className="flex flex-col gap-1 border-t border-line pt-4">
            <p className="px-3 text-sm font-semibold text-fg-2">{t.nav.product}</p>
            <ul className="grid sm:grid-cols-2">{product.map(link)}</ul>
          </div>
        </nav>
        {/* The button's own class sets position, so the pinning is on its wrapper. */}
        <div className="sticky -bottom-4 -mx-4 -mb-4 mt-auto flex shrink-0 flex-col bg-raised p-4">
          <DownloadButton label={t.hero.download} />
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** The sale strip over the header, while the offer runs. */
function PromoBar({ left }: { left: number }) {
  const { t, href } = useI18n();
  return (
    <a href={href("/pricing")} className="flex min-h-10 items-center justify-center gap-2 ink-panel bg-ink px-4 py-2 text-center text-sm text-fg-inverse no-underline">
      <Badge variant="accent">−{PROMO.proOff}%</Badge>
      <span>{t.promo.bar(PROMO.proOff, PROMO.months, shortLeft(left, t))}</span>
      <span className="hidden font-medium underline underline-offset-4 sm:inline">{t.promo.see}</span>
    </a>
  );
}

/** Flat sticky header. It gets its bottom line only once the page scrolls under it. */
export default function Header({ promo = true }: { promo?: boolean }) {
  const { t, href } = useI18n();
  const left = useTimeLeft();
  const live = PROMO.on && left !== null && left > 0;
  const path = stripLocale(usePathname() ?? "/");
  const onPricing = path === "/pricing";
  const onUpdates = path === "/updates";
  const onCases = path === USE_CASES;
  const onDownload = path === DOWNLOAD;
  const product = t.nav.productItems.map((item, k) => ({ ...item, href: href(PRODUCT_HREFS[k]!) }));
  const pages: Link[] = [
    { label: t.nav.useCases, href: href(USE_CASES) },
    { label: t.nav.download, href: href(DOWNLOAD) },
    { label: t.nav.pricing, href: href("/pricing") },
    { label: t.nav.docs, href: DOCS },
    { label: t.nav.updates, href: href(UPDATES) },
    { label: t.nav.github, href: REPO },
  ];
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    // Only crosses the threshold matter; scrolling further down does not touch React.
    let was: boolean | null = null;
    const on = () => {
      const now = window.scrollY > 4;
      if (now !== was) { was = now; setScrolled(now); }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      {promo && live && <PromoBar left={left} />}
      <header className={cn("sticky top-0 z-10 border-b bg-page", scrolled ? "border-line" : "border-transparent")}>
        <span aria-hidden="true" className="meter" />
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
          <a href={href("/")} className="me-4 flex items-center gap-2 rounded-md text-lg font-semibold tracking-tight text-fg no-underline">
            <LogoMark size={24} />
            plural
          </a>

          <nav aria-label={t.nav.main} className="hidden items-center gap-1 lg:flex">
            <NavMenu label={t.nav.product} items={product} />
            <a href={href(USE_CASES)} aria-current={onCases ? "page" : undefined} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), onCases && "bg-surface-2 text-fg")}>{t.nav.useCases}</a>
            <a href={href(DOWNLOAD)} aria-current={onDownload ? "page" : undefined} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), onDownload && "bg-surface-2 text-fg")}>{t.nav.download}</a>
            <a href={href("/pricing")} aria-current={onPricing ? "page" : undefined} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), onPricing && "bg-surface-2 text-fg")}>
              {t.nav.pricing}
              {live && <Badge variant="accent">−{PROMO.proOff}%</Badge>}
            </a>
            <a href={DOCS} className={buttonVariants({ variant: "ghost", size: "sm" })}>{t.nav.docs}</a>
            <a href={href(UPDATES)} aria-current={onUpdates ? "page" : undefined} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), onUpdates && "bg-surface-2 text-fg")}>{t.nav.updates}</a>
          </nav>

          <div className="ms-auto flex items-center gap-2">
            {isLocalized(path) && <LanguageMenu path={path} />}
            <ThemeToggle />
            <a href={REPO} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden xl:inline-flex")}>
              <Icon icon={LogoGithub} size={16} />
              {t.nav.github}
            </a>
            <DownloadButton label={t.nav.download} variant="solid" size="sm" className="max-sm:hidden" />

            <MobileMenu product={product} pages={pages} path={path} />
          </div>
        </div>
      </header>
    </>
  );
}
