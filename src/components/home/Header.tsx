"use client";

import { useEffect, useState } from "react";
import LogoMark from "@/components/LogoMark";
import { ChevronDown, Icon, LogoGithub, Menu } from "@/components/lime/icon";
import { Button, buttonVariants } from "@/components/lime/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/lime/ui/dropdown-menu";
import { cn } from "@/lib/lime/utils";
import { AGENTS, DOCS, DOWNLOAD, PRODUCT, REPO, UPDATES } from "./links";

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

/** Flat sticky header. It gets its bottom line only once the page scrolls under it. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 4);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={cn("sticky top-0 z-10 border-b bg-page", scrolled ? "border-line" : "border-transparent")}>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
        <a href="#top" className="me-4 flex items-center gap-2 rounded-md text-lg font-semibold tracking-tight text-fg no-underline">
          <LogoMark size={24} />
          plural
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          <NavMenu label="Product" items={PRODUCT} />
          <NavMenu label="Agents" items={AGENTS} />
          <a href="#pricing" className={buttonVariants({ variant: "ghost", size: "sm" })}>Pricing</a>
          <a href={DOCS} className={buttonVariants({ variant: "ghost", size: "sm" })}>Docs</a>
          <a href={UPDATES} className={buttonVariants({ variant: "ghost", size: "sm" })}>Updates</a>
        </nav>

        <div className="ms-auto flex items-center gap-2">
          <a href={REPO} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hidden sm:inline-flex")}>
            <Icon icon={LogoGithub} size={16} />
            GitHub
          </a>
          <a href={DOWNLOAD} className={buttonVariants({ variant: "solid", size: "sm" })}>Download</a>

          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Open menu" className="md:hidden" />}>
              <Icon icon={Menu} size={20} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-60">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Product</DropdownMenuLabel>
                {PRODUCT.map((item) => (
                  <DropdownMenuItem key={item.label} render={<a href={item.href} />}>{item.label}</DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem render={<a href="#agents" />}>Agents</DropdownMenuItem>
              <DropdownMenuItem render={<a href="#pricing" />}>Pricing</DropdownMenuItem>
              <DropdownMenuItem render={<a href={DOCS} />}>Docs</DropdownMenuItem>
              <DropdownMenuItem render={<a href={UPDATES} />}>Updates</DropdownMenuItem>
              <DropdownMenuItem render={<a href={REPO} />}>GitHub</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
