# Campaign links (UTM)

Every link we post for the launch carries three tags, so PostHog can split each funnel (visit, `cta_clicked`, `desktop_download_clicked`, web client sign-in) by channel.

## Rules

- Lowercase letters, digits and hyphens only. No spaces, no underscores, no capitals. The site drops any value that does not match `^[a-z0-9][a-z0-9._-]{0,63}$`, and lowercases the rest.
- One spelling per source. `x`, never `twitter` or `X`. `hackernews`, never `hn`.
- `utm_source` is required. Without it the site keeps no tags.
- Never put a name, email or anything about a person in a tag. Tags end up in analytics and in the link to the web client.
- `utm_content` is optional and tells apart two links in the same campaign (`bio`, `pinned`, `reply`). PostHog records it; the site does not pass it on to the web client.

## Values

| Tag | Allowed values |
|---|---|
| `utm_source` | `x`, `producthunt`, `hackernews`, `telegram`, `github` |
| `utm_medium` | `social` (our own posts), `creator` (someone else posts for us), `launch` (a launch platform), `community` (a group or chat we post in), `referral` (a link from a page, such as a README) |
| `utm_campaign` | `<name>-<yyyy>-<mm>`: `launch-2026-12`, `ph-2026-12`, `show-hn-2026-12` |

Add a new source or medium here before using it.

## Ready-made links

| Channel | Link |
|---|---|
| X, our launch post | `https://plrl.host/?utm_source=x&utm_medium=social&utm_campaign=launch-2026-12` |
| X, a creator's post | `https://plrl.host/?utm_source=x&utm_medium=creator&utm_campaign=launch-2026-12` |
| Product Hunt | `https://plrl.host/?utm_source=producthunt&utm_medium=launch&utm_campaign=ph-2026-12` |
| Hacker News, Show HN | `https://plrl.host/?utm_source=hackernews&utm_medium=launch&utm_campaign=show-hn-2026-12` |
| Telegram | `https://plrl.host/?utm_source=telegram&utm_medium=community&utm_campaign=launch-2026-12` |
| GitHub README | `https://plrl.host/?utm_source=github&utm_medium=referral&utm_campaign=launch-2026-12` |

For two links in one channel, add `&utm_content=<slot>`, for example `...&utm_campaign=launch-2026-12&utm_content=bio`.

## How the tags travel

1. The visitor lands on `plrl.host/?utm_source=...`. `src/lib/campaign.ts` reads the tags, validates them and keeps them in `sessionStorage` (`plural.campaign`) for the visit. A new set of tags replaces the old one.
2. PostHog records the tags from the address on that first page. `before_send` strips query strings from recorded URLs, but the tags are their own event properties and survive. Later events in the visit get the stored tags filled in.
3. `cta_clicked`, `desktop_download_clicked` and `command_copied` carry `utm_source`, `utm_medium` and `utm_campaign`.
4. The link to the web client (`/app`) gets `?utm_source=...&utm_medium=...&utm_campaign=...`, so the web client's first page view carries the channel. Nothing else is ever added to a link.

The analytics visitor id resets daily (cookieless mode), so a visitor who comes back the next day without a tagged link counts as direct.

## Checking a link locally

```sh
NEXT_PUBLIC_ANALYTICS_DRY_RUN=1 npm run dev
```

Open `http://localhost:3000/?utm_source=x&utm_medium=social&utm_campaign=launch-2026-12`. The console logs each `track()` call (`[track]`) and each event as PostHog would send it (`[posthog dry run]`), and nothing is sent.
