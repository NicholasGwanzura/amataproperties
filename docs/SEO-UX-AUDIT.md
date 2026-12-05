# Amata Properties: SEO and UX/UI audit

Audited: 5 Dec 2026, local build (`npm run dev`, demo mode with no database). Method: rendered HTML from every public route, robots.txt and sitemap.xml, a code review, and a visual walkthrough at 375px (mobile) and about 600–800px (tablet).

**Overall verdict:** the design is polished, but the site is close to invisible to search. Its commercial pages (developments and stands) are missing from the sitemap and carry no structured data. The home page targets no search phrase, and the only lead form produces nothing you can track. Fix the P0 items before launch.

---

## P0: launch blockers

| # | Issue | Evidence | Fix |
|---|---|---|---|
| 1 | **Unlicensed "Netflix Sans" is the site's body font.** Netflix Sans is Netflix's proprietary typeface. Shipping its TTFs publicly is a copyright and licence risk, and it's visible to anyone who opens DevTools. | `public/fonts/NetflixSans-*.ttf`, `app/globals.css:30,62,70,142`, `tailwind.config.ts:10` | Remove the files. Use Instrument Sans (already installed through `@fontsource`) or Geist (already in `public/fonts`). |
| 2 | **The domain isn't settled.** The code falls back to `amataproperties.co.zw` and the email uses `.co.zw`, but `.env.example` says `amataproperties.com`. Canonicals, the sitemap, OG URLs and `robots.txt` all come from `NEXT_PUBLIC_APP_URL`, so a wrong value sends every signal to the wrong host. | `config/app.ts:14`, `.env.example`, `app/robots.ts`, `app/sitemap.ts` | Choose one canonical host and set it in production env. 301 every other host and `www`/non-`www` to it at the edge. |
| 3 | **Development and stand pages aren't in the sitemap.** These are the money pages. The sitemap is a hardcoded list of 7 static URLs. | `app/sitemap.ts` | Generate entries from the DB: every `/developments/[slug]` with its real `updatedAt` as `lastModified`, plus `/legal/*`. |
| 4 | **The sitemap lists `/news`, which is a soft redirect.** It returns **200** with a `<meta refresh>` to `/faq`, no `<h1>`, and a canonical pointing at the home page. Google reads that as a duplicate or soft-404. | `curl /news` → 200 + `http-equiv="refresh"`; `app/news/page.tsx` | Remove it from the sitemap and do a real 301/308 in `next.config.ts` `redirects()`. Also decide what happens to `/news/[slug]`, which is still live, reads the DB, and has no canonical, so it inherits the home page's canonical. |
| 5 | **The home page has no metadata of its own.** The title is just "Amata Properties" (16 chars), with no keyword or location. Brand-only titles don't rank for "stands for sale Harare" and similar searches. | `app/page.tsx` has no `metadata` export | Set a title like "Residential Stands for Sale in Harare & Zimbabwe \| Amata Properties" and a description with a call to action and location. |
| 6 | **The contact form only opens WhatsApp.** It isn't saved, emailed or tracked. A desktop visitor without WhatsApp Web hits a dead end, and you can't measure conversions at all. | `app/contact/_form.tsx:22-41` (`window.open(waLink…)`) | POST to an API route (store the lead and email it through Resend, which is already a dependency), then offer WhatsApp as a second option on the success screen. |
| 7 | **There's no analytics or Search Console verification.** `NEXT_PUBLIC_GA_ID` is in `.env.example` but nothing reads it. | Grep finds no gtag/GTM; no `verification` in metadata | Add GA4 (or Plausible) through `next/script`, plus `metadata.verification.google`. Track clicks on `tel:`, `wa.me` and form submits as conversions. |

## P1: high impact

| # | Issue | Evidence | Fix |
|---|---|---|---|
| 8 | **The only structured data is FAQPage.** There's no `RealEstateAgent`/`LocalBusiness` (NAP, geo, opening hours), no `WebSite`, no `BreadcrumbList`, and nothing for developments (`Place`/`Product`+`Offer`/`Residence`). The local pack and rich results are wide open. | `app/faq/page.tsx:43` is the only JSON-LD | Add `RealEstateAgent` to the root layout using `config/company.ts`, `BreadcrumbList` and `Place`/`Offer` on development detail pages, and `WebSite` on the home page. |
| 9 | **The H1 rotates every 6.5s and carries no keywords.** The home H1 belongs to a carousel slide ("Find your next place to build."). Users lose the message mid-read, and the H1 says nothing about stands, Harare or Zimbabwe. | `components/hero-slider.tsx:8-65,96` | Use one static, keyword-bearing H1 (for example "Residential stands for sale in Harare and across Zimbabwe") and make the rotating lines `<p>`. Consider stopping autoplay. |
| 10 | **Empty states on the money pages.** `/developments` and the home page's developments section show "No developments listed yet". In production, if the DB is empty or the query fails (the error is silently swallowed in `app/page.tsx:12-19`), Google indexes a thin page. | Screenshots; `/developments` is about 800 words, mostly chrome | Never launch with zero listings. Log the error instead of swallowing it, and `noindex` `/developments` while it's empty. |
| 11 | **Social cards are generic.** `og:title` is "Amata Properties" on every page except `/developments`, and `/developments` has **no `og:image`** because its page-level `openGraph` replaces the root one. WhatsApp shares, your main channel, will look identical for every page. | Rendered `<meta property="og:*">` | Set `openGraph.title`, `url` and `images` on each page. Development pages should use the hero image. |
| 12 | **Everything is `force-dynamic` with no caching.** Home, listing and detail pages render on every request, which hurts TTFB on Zimbabwean mobile networks and Core Web Vitals. | `app/page.tsx:1`, `developments/page.tsx:1`, `[slug]/page.tsx:12` | Use `export const revalidate = 300` (ISR) and revalidate on admin edits. |
| 13 | **Assets are heavy.** The hero source is a 2.3 MB PNG. There are about 2 MB of Cormorant TTFs (not woff2) and about 440 KB of Netflix Sans TTFs, and two font systems load (fontsource and local `@font-face`). | `public/amata-hero.png`, `public/fonts/*` | Convert the hero to AVIF/WebP (under 250 KB). Switch fonts to `next/font` (it subsets and outputs woff2), keep 2 families at most, and add `images.formats: ['image/avif','image/webp']`. |
| 14 | **Wrong locale signals.** `<html lang="en">`, while the manifest says `en-ZW` and OG says `en_ZW`. | `app/layout.tsx` | Use `lang="en-ZW"`. |

## P2: UX/UI

| # | Issue | Evidence | Fix |
|---|---|---|---|
| 15 | **Navigation labels don't match.** The nav says "Properties" but goes to `/developments`, whose page says "Developments". The "Reserve a Stand" CTA also just goes to `/developments`. | Mobile menu; `Reserve a Stand` href = `/developments` | Use one name everywhere ("Developments" or "Stands for sale"). Make "Reserve a Stand" lead into a reservation flow, or rename it "View stands". |
| 16 | **The sticky header takes about 15% of a mobile screen.** The announcement bar plus the header come to about 120px of 812px, and the bar's text wraps to 2 lines at 375px. | Mobile screenshots | Hide the announcement bar on scroll or on mobile, and shrink the header to about 56–64px. |
| 17 | **The floating WhatsApp button covers content.** On mobile it sits over body text and the footer's last lines. The Next.js dev badge isn't an issue in production. | Mobile screenshots | Add bottom padding to `main` and the footer that matches the button's size, or tuck the button into the header on scroll. |
| 18 | **Tap targets are too small.** On `/contact`, 21 links or buttons are under 32px, and the carousel dots are 6px tall. | DOM measurement at 375px | Make every control at least 44×44px (add padding to the dot buttons). |
| 19 | **Generic "Learn more →" links.** The home service cards repeat "Learn more" five times, and they're plain `<a>` instead of `next/link`. | `app/page.tsx:46` | Use descriptive anchor text ("Explore residential developments") and `next/link`. |
| 20 | **Trust is thin for a real-estate buyer.** There are no social profiles (they're blank in config), the company registration number is blank, and there are no testimonials, agent faces, completed projects or REIZ/EAC membership. | `config/company.ts:30,62-66` | Fill in the registration and EAC licence numbers and the socials, and add a team section and proof points. In Zimbabwe's market, buyers need this before they pay deposits. |
| 21 | **Scroll-reveal cards render transparent until scrolled into view.** They're CSS `animation-timeline: view()`. Fast scrolling shows big blank blocks, and some crawler screenshot tools capture them empty. | `app/globals.css:43-49` | Use a smaller translate and opacity starting at 0.6, or reveal only above-the-fold-plus-one. |

## P3: hygiene

- `robots.txt` `Host:` is a full URL. The directive is Yandex-only and takes a bare host. Remove it.
- Login, forgot-password and reset-password are disallowed in robots but have no `noindex`, so they can still get indexed through links. Add `robots: { index: false }`. Do the same for `app/not-found.tsx` (it already outputs `noindex`, which is fine) and send `X-Robots-Tag: noindex` on dashboard routes.
- `app/opengraph-image.tsx` names the "Manrope" font but never loads it. Load the brand font or drop the reference.
- There are two manifests (`public/manifest.json` and `app/manifest/route.ts`) with different descriptions, one of which mentions "leasing and managing property". Delete one.
- The middleware matcher excludes `favicon.ico`, which doesn't exist. Add a real `app/favicon.ico` for legacy clients.
- `config/company.ts` has duplicate phone entries (`phone3`/`phone4`).
- `/developments?…` filter URLs canonicalise correctly to `/developments` (good). Keep it that way.

## What's already good

- Every public page server-renders its content. Text is in the initial HTML, not fetched client-side.
- Every public page has exactly one H1, and all images have alt text and use `next/image`.
- `/about`, `/services`, `/faq`, `/contact` and `/legal/*` have unique titles, descriptions and canonicals.
- The FAQ has valid FAQPage JSON-LD, and the 404 page returns a real 404 with `noindex`.
- NAP is centralised in `config/company.ts` and consistent across the footer, contact page and FAQ.
- `robots.txt` correctly blocks every dashboard area and the API.
- The `prefers-reduced-motion` fallback works, the carousel has a pause button, and there's no horizontal overflow on mobile.

## Not verified

- Production data: demo mode had no DB, so development detail pages, galleries and stand maps weren't rendered or reviewed.
- Lighthouse or Core Web Vitals on the production build (the dev server isn't representative).
- The live domain's DNS, HTTPS, redirects or current Google index status.
