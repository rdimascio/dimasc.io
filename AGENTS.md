# dimasc.io

Ryan DiMascio's site. The offer: a live workshop that teaches small business owners to build, launch and update their own website with ChatGPT, Claude or Gemini, plus free articles and videos. No done-for-you work or retainers. The workshop is $97 per seat, paid once (`WORKSHOP_PRICE_USD` in `src/site.ts`). Never show a date until Ryan sets one, and never promise a Google rank or a ChatGPT mention. It is a static Lesto 0.2 app on Cloudflare Workers. Every page is prerendered by `lesto build` into `out/www`. `worker.ts` serves those files and a 404, and handles one form: `POST /check`.

## Commands

| Task | Command |
|---|---|
| Install | `bun install` |
| Dev server | `bun run dev` |
| Full check before any push | `bun run gate` (typecheck, tests, build) |
| Deploy | `bun run deploy`, only when Ryan says so |

## Content

- Home (`/`, `src/ui/home.tsx`): one screen in the "Octavo" look (EB Garamond on travertine, small caps, lapis italic links). It has a few sentences, no nav, no price, no pictures and no script. The links inside the last sentence are the calls to action. Copy is sentence case with no em dashes. The free-lesson link shows only once an article is published.
- The Octavo frame (`src/ui/octavo.tsx`, `.octavo*` styles in `app/styles/app.css`) also wraps `/workshop` and `/check/sent`, so the path home → workshop → list form → thank-you is one look. These pages draw their own running head and foot, so `src/app.ts` registers them before `.layout()`. Every other page keeps the studio layout until it moves. The worker-rendered retry and problem pages (`src/check.ts`) still use the studio styles.
- `TODO(ryan):` marks a question only Ryan can answer.
- Offer cards: `content/plans/NN-name.md` (a `label`; the workshop also has its `price`), shown on `/workshop#offer`. FAQ: `content/faq/NN-name.md`, shown and marked up as `FAQPage` only on `/workshop#questions`. Workshop steps: `content/process/NN-name.md`, ordered by `step`, shown on `/workshop#how`.
- Retired routes (`/services*`, `/orange-county`, `/process`) answer with a 301 from `RETIRED_ROUTES` in `src/redirect.ts`. `/work`, `/work/request` and the old case study pages (`/work/stanford-ecorner`, `/work/blackstone`, `/work/holt-international`) 301 to `/about`. `/agents`, `/agents/sent`, `/agents/kit` and `/agents/teardown` 301 to `/`.
- Articles: `content/articles/<slug>.md` (`starter-ideas.md` is a draft list of titles), served at `/articles/<slug>`. Copy `_template.md`. `draft: true` keeps it off the public site; set `draft: false` to publish. The articles index, nav link, the home page's free-lesson link and `/articles/feed.xml` appear only once one article is published.
- Preview drafts (articles): `PREVIEW_DRAFTS=1 bun run build`, then `bunx wrangler dev --local-upstream localhost:8787`. Without that flag the Worker sees `http://dimasc.io` and the https redirect loops on every page.
- Work history: `content/experience/NN-company.md`, shown on `/` and `/about`. Unknown facts stay as `# TODO(ryan):` YAML comments and are never rendered. Demo videos live in `assets/demos` (clip under 4 MB, full video under 25 MB) and are served at `/media/demos`.
- Studio pages ship no executable script. JSON-LD data blocks (`application/ld+json`, built in `src/structured-data.ts`) are allowed. One approved exception: the Cloudflare Turnstile `api.js` script, only on the form page (`CHECK_FORM_PAGES` in `src/check.ts`: `/workshop`). Motion is CSS only (view transitions, scroll-driven reveals) and is off under `prefers-reduced-motion`.
- Workshop list form: shown on `/workshop#list`, posts to `/check` (`src/check.ts`), plain HTML. Name + email are required; website + note are optional. The email subject reads "workshop list". The only script is the Turnstile widget. The Worker checks the `cf-turnstile-response` token with siteverify (secret: the `TURNSTILE_SECRET_KEY` Worker secret) before it stores anything. A missing or failed token, a hostname outside `TURNSTILE_HOSTNAMES`, or a siteverify error gets a retry page with the form re-filled (escaped) and a fresh widget, with no store and no email. Failures log only an event name and the siteverify error codes (Workers Logs). Local tests use Cloudflare's test keys. Each request is stored in the `REQUESTS` KV namespace under `check:<iso time>:<id>`, then emailed to `ryan@dimasc.io` when an `EMAIL` (`send_email`) binding exists. Per-IP limit: the `CHECK_LIMITER` binding. Never log a request's fields; log only its id.
- Google Ads click ids: when the form page is served with `gclid`, `gbraid` or `wbraid` in the query, the Worker fills hidden fields with them (charset `[A-Za-z0-9_-]`, max 200) and the serve time as `clicked_at`. `POST /check` stores them and adds an `ad click:` line to the email. No tracking script, no cookies. `node scripts/export-ad-leads.mjs --days 30` prints an offline-conversion CSV for Google Ads (click id + time only). `/privacy` describes all of this; keep it true when the form changes.
- Attribution carry-through: when any page is served with valid utm tags, `ref` or a click id, the Worker adds them (plus `clicked_at`) to every link to the form page (`withParamsCarried` in `src/check.ts`), so they reach the form from any landing page. No cookies. Those responses get `cache-control: private, no-store`; pages without params stay untouched.
- Server-side events: the Worker writes Workers Analytics Engine data points (`EVENTS` binding, dataset `dimasc_events`, `src/measure.ts`): `page_view` per HTML page view (bots skipped), `form_view` on the form page, then `form_submit`, `turnstile_fail`, `stored`, `emailed`. Blobs are only: event, path, referrer host (`self` for same-site), utm_source/medium/campaign, a has-click-id flag. Never an IP, a name, an email, a message, a click id value or a full referrer URL. A failed write never changes a response. `/privacy` says this; keep it true.
- Weekly report: `DIMASC_CF_ACCOUNT_ID=... DIMASC_ANALYTICS_TOKEN=... node scripts/weekly-report.mjs` prints visits, form views, submits, leads + top sources, last 7 days vs the 7 before. The token needs only Account Analytics:Read.
- Read stored requests: `bunx wrangler kv key list --binding REQUESTS --remote --prefix check:`, then `bunx wrangler kv key get --binding REQUESTS --remote "<key>"`.
- Site social card: `assets/og.png` (`STUDIO_OG_IMAGE`). Edit `scripts/og-studio.html`, then run `bun scripts/og-studio.ts` to render it again (needs `playwright-core install chromium-headless-shell` once).
- Shop audit pages (`/for/<slug>`, `src/shops.ts`, `src/ui/shop.tsx`): one private pitch page per prospect, linked only from Ryan's own emails. Data is `content/for/<slug>.json` and preview cards are `assets/for/<slug>-og.png`. Both are gitignored, because this repo is public. The source of truth is the private repo `rdimascio/dimasc-hq` at `trades-ops/audits/pages/`. Copy them in before a build that should include the pages. A build without them ships no shop pages. Pages are noindex/nofollow (meta and `X-Robots-Tag`), outside the sitemap, and the slug ends in 4 random characters. Render cards with `bun scripts/shop-og.ts`. Every claim must come from a saved lookup in `trades-ops/audits/<slug>.json`. Each finding's `fix` is a change the owner makes by asking an AI; `plan` is what they do in the workshop. The CTA goes to `/workshop#list`.
- Frontmatter schemas live in `lesto.content.ts`. A file that fails its schema fails the build.
- CSS is inlined: after `lesto build`, `lesto.build.ts` replaces the `/styles.css` link in every built HTML page with a `<style>` block (`src/inline-css.ts`), so pages need no render-blocking stylesheet request. `/styles.css` is still emitted for the Worker-rendered pages (form retry, 404). Fonts stay external, preloaded via the `Link` header in `_headers`, with size-matched local fallbacks and `font-display: optional`. The Octavo pages (`OCTAVO_ROUTES`) use only EB Garamond (`@fontsource/eb-garamond`, `OCTAVO_FONTS`): each of their rules in `_headers` detaches the studio font preloads (`! Link`) and preloads EB Garamond instead.

## Rules

- Never publish a phone number or a street address, in copy or in JSON-LD.
- Never name a client without their permission. Leave `client` out instead.
- Only numbers that can be proved. No invented results.
- Never mention internal or employer work, its tools or its ticket ids.
- No third-party scripts, client-side analytics or cookies without Ryan's yes. The Turnstile script on the form page is the one approved exception. Measurement is server-side only.
- No logic in code comments.
- Conventional single-line commits: `type(scope): summary`.
- Secrets: none in this repo. Never commit `.env` or `.dev.vars`.
- Do not touch `out/` or `bun.lock` by hand.
