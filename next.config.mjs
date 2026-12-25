// The web client lives on its own deployment; /app serves it from here. Its files are relative
// (./assets/…), which from /app resolve to /assets/…, so that path goes to the client too. The client also references its
// start-page pixel art by the absolute path /art/…, so that goes to the client as well.
// Built by the `plural-app` Vercel project from `app/` of the Plural repository on every push to main.
const WEB_CLIENT = "https://plural-app-orpin.vercel.app";
const DOCS = "https://docs-six-lilac.vercel.app";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets several dev servers run side by side, each with its own build folder.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // The 404 page is src/app/global-not-found.tsx: the site has two root layouts, so no single layout can hold it.
  experimental: { globalNotFound: true },
  // The screenshots are text-heavy, so they use quality 90 (Next allows only 75 unless listed).
  images: { qualities: [75, 90] },
  // Lets a phone reach `next dev` through a Cloudflare quick tunnel; without it the page loads but never hydrates.
  allowedDevOrigins: ["*.trycloudflare.com"],
  // No other site may show a page of this domain in a frame: in the app, a click a person means for that
  // site could approve a command. 'self' and not 'none', because the app frames a page of its own.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
      // Files whose folder or name changes when they do, so a browser keeps them and never asks again.
      ...["/shots/v5/:path*", "/video/:path*", "/fonts/:path*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      })),
    ];
  },
  async rewrites() {
    return [
      { source: "/docs", destination: `${DOCS}/docs` },
      { source: "/docs/:path*", destination: `${DOCS}/docs/:path*` },
      { source: "/app", destination: `${WEB_CLIENT}/` },
      { source: "/app/:path*", destination: `${WEB_CLIENT}/:path*` },
      { source: "/assets/:path*", destination: `${WEB_CLIENT}/assets/:path*` },
      { source: "/art/:path*", destination: `${WEB_CLIENT}/art/:path*` },
    ];
  },
};

export default nextConfig;
