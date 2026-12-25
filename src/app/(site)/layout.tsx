import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@/components/lime/styles.css";
import { Ambient } from "@/components/home/Ambient";
import "@/components/home/game.css";
import "@/components/home/navy.css";
import { LimePortalProvider } from "@/lib/lime/portal";
import { I18nProvider } from "@/i18n/context";
import { SITE_URL } from "@/lib/seo";
import { THEME_SCRIPT } from "@/lib/theme";

// The legal pages. They are in English only, in the same design and theme as the rest of the site.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", colorScheme: "light dark" };

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="lime min-h-dvh bg-page text-fg antialiased">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <I18nProvider locale="en">
          <Ambient />
          <LimePortalProvider>{children}</LimePortalProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
