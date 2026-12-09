import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@/components/lime/styles.css";
import { Ambient } from "@/components/home/Ambient";
import "@/components/home/game.css";
import "@/components/home/violet.css";
import { LimePortalProvider } from "@/lib/lime/portal";
import { I18nProvider } from "@/i18n/context";
import { SITE_URL } from "@/lib/seo";

// The legal pages. They are in English only, in the same design as the rest of the site.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", colorScheme: "light" };

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="lime min-h-dvh bg-page text-fg antialiased">
        <I18nProvider locale="en">
          <Ambient />
          <LimePortalProvider>{children}</LimePortalProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
