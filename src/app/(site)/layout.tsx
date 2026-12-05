import type { Metadata, Viewport } from "next";
import { Figtree, Geist_Mono, IBM_Plex_Mono, Unbounded } from "next/font/google";
import type { ReactNode } from "react";
import "../globals.css";

// Body and headings: Figtree, friendly and round. The loud lines: Unbounded, wide heavy caps.
const sans = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const caps = Unbounded({ subsets: ["latin"], variable: "--font-caps" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
// The terminal capture in the product demo was drawn in Plex Mono; it keeps it so the cells line up.
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex" });

const title = "Plural · the shared room for your coding agent";
const description =
  "Your agent's context lives with one person. Plural puts the team in the same session, in the terminal or the browser: everyone watches and prompts one agent, and every write waits for the host.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  openGraph: { title, description, type: "website" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`dark ${caps.variable} ${sans.variable} ${mono.variable} ${plex.variable}`} data-theme="dark">
      <head>
        <noscript>
          <style>{".reveal, .pop { opacity: 1 !important; transform: none !important; }"}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
