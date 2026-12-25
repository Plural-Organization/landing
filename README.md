# plural · landing

The landing page for [Plural](https://github.com/Plural-Organization/Plural), a workspace where a team and its agents work together. Built with [Next.js](https://nextjs.org) (App Router) and React.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build      # production build in .next/
npm run start      # serve the production build
```

Node 22 or newer.

## Layout

```text
src/
├── app/(home)/[lang]/     home, pricing and updates, in en, ru and kk
├── app/(site)/            privacy and terms
├── components/home/       the sections of the current site
├── i18n/                  every string; en.ts is the source
├── data/updates*.ts       release notes
└── v2/content.ts          plan ids and links
public/shots/v4/           screenshots of the real app, the originals; the same in the dark theme in dark/
public/shots/v5/           the WebP files the site serves, made from v4 by scripts/shots.sh
public/video/              the picture shown before the demo plays (home/Demo.tsx); a new one gets a new number
```

The screenshots are taken from Plural's own UI (`app/` in the main repository) against its fake hub with a demo organization, at 1280×800 and 2x. Retake them when the app's layout changes, then run `sh scripts/shots.sh`; the files are cached for good, so raise the folder's number.

## Deploy

Deployed on Vercel, which detects Next.js with no config. The page is prerendered at build time. CI builds every push and pull request.

`WEB_CLIENT` in `src/data/site.ts` points to the web client. It links to the client's source until the web client has its own address.

## Analytics

PostHog (EU), set up in `src/lib/analytics.ts`: no cookies, page visits and copied commands only. It runs only in a build that has `NEXT_PUBLIC_POSTHOG_KEY`; without it nothing is sent. The PostHog project must have cookieless server hash mode on, or it drops every event. A change to what is collected also changes `/privacy`.

## License

Apache 2.0. (Plural itself is GPL-3.0-or-later.)
