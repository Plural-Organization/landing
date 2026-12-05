import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Unbounded } from "next/font/google";
import "@/components/lime/styles.css";
import "@/components/home/game.css";
import { LimePortalProvider } from "@/lib/lime/portal";

// The loud caps on the playful bits: wide and heavy.
const caps = Unbounded({ subsets: ["latin"], weight: ["800"], variable: "--font-caps" });

const title = "Plural · one workspace for your team and its coding agents";
const description =
  "Channels, shared rooms and an inbox around the coding agents your team already runs. The agent stays on your computer; your team watches, prompts and approves in the same room.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  openGraph: { title, description, type: "website" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", colorScheme: "light" };

// The home page is built on Lime (design.how): a white page, warm greys and one lime action.
// It has its own root layout so the dark site theme on the other pages never reaches it.
export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={caps.variable}>
      <body className="lime min-h-dvh bg-page text-fg antialiased">
        <LimePortalProvider>{children}</LimePortalProvider>
      </body>
    </html>
  );
}
