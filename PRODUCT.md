# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated: Astro with static output, deployed on Vercel. Chosen because:
- One shared layout covers every app's support, privacy and terms pages.
- Astro's image pipeline handles the many real screenshots.
- No client JavaScript is shipped by default, which keeps the site free of trackers.
- reallycoolapps.com already uses Vercel DNS.

## Users

- **People who use or are considering one of the apps.** Most arrive on an iPhone, from an App Store listing's Support, Privacy Policy or Marketing link, or from a link inside an app's Settings. They want help, the privacy policy or terms, or a way to contact the makers.
- **Apple App Review.** It checks that every listed Privacy Policy and Support URL loads and matches the app.
- **Visitors to the front page.** They are curious who makes these apps and what else the studio has, and they leave for the App Store.

## Product Purpose

reallycoolapps.com is the single home for Really Cool Apps, a small two-person studio (Jordan and a co-founder) that makes iPhone apps. It replaces four scattered GitHub Pages sites:
- `schloppy-bois/peepal-support`
- `smallpotatoes-collab/pedometer-pro-support`
- `smallpotatoes-collab/habitflow-support`
- `fhc-apps/fhc-apps.github.io`

**The site's main job is hosting the support, privacy and terms pages** that the App Store and the apps link to. The front page comes second. It is a light funnel: someone who lands on a privacy page can go to the homepage, and the homepage helps them discover the other apps. It shows the published apps through real screenshots and links each one to the App Store. Support, privacy and terms pages live on the same site but are tucked away rather than featured.

The move succeeds when both of these hold:
- Every published app's support and legal URLs resolve on reallycoolapps.com.
- Every old URL compiled into a shipped build still reaches the right page.

## Positioning

Every app shown is a real, shipping App Store app, presented with its own screenshots.

The current policies share a factual thread:
- No accounts and no ads.
- Data stays on the device, or in the user's own iCloud for Groom Room.
- The only analytics anywhere is Pedometer Pro 1.2's opt-in, anonymous usage statistics (PostHog).

Withdrawn on 2026-12-01: the user said the apps will collect user data and show ads going forward. The front page must not claim privacy, no ads, no accounts, a number of apps or a team size. Per-app facts describe each app's current policy, and must change when that policy does.

## Operating Context

- **App Store Connect:** each app's listing has Privacy Policy, Support and optional Marketing URL fields.
- **URLs compiled into builds:**
  - Pedometer Pro: `PedometerPro/ContentView.swift`
  - Health from Home: `HealthFromHome/App/AppLinks.swift`
  - Groom Room: `appstore-1` branch
  - Holoface: `Holoface/Settings/AppLinks.swift`, which points at pages that don't exist yet
- **Hosting:** Vercel, with the domain registered 2026-12-01 through Vercel. GitHub Pages can't send server redirects, so redirects from the old sites have to happen on the GitHub Pages side.

## Capabilities and Constraints

**Front page**
- Shows only the four published apps: Pedometer Pro, HabitFlow, Groom Room and Health from Home.
- In-progress apps (PeePal, Holoface, Boredom, 3D Print Scrap Log) don't appear until they ship.

**Per-app pages to carry over**

| App | Pages |
|---|---|
| Pedometer Pro | support, privacy |
| HabitFlow | landing, support, privacy |
| Groom Room | landing, support, privacy |
| Health from Home | landing, support, privacy, terms |

**Legal text**
- It's factual. It moves over as written.
- Two kinds of edit are expected:
  - The sentences that say the site is hosted by GitHub Pages.
  - The publisher name, which becomes Really Cool Apps.
- Any substantive policy change needs the user's review.
- Effective dates change only when the policy changes.

**The site itself**
- No analytics scripts, trackers, forms or cookies. The Pedometer Pro and PeePal policies state this about the support site, so the site has to keep it true.

**App names**

| Name | Notes |
|---|---|
| Pedometer Pro | |
| HabitFlow | One word |
| Groom Room | |
| Health from Home | Home-screen name: "Health Home" |

**App Store IDs**

| App | App Store ID |
|---|---|
| Pedometer Pro | 6813226288 |
| Groom Room | 6822161878 |
| Health from Home | 6829136339 |
| HabitFlow | Unknown, still to be supplied |

**Undecided**
- **Contact address:** every page currently uses goodmeatsoftware@gmail.com. A reallycoolapps.com address would need email set up first, because the domain has no MX records.
- **Old-URL redirects:** how they will be done.
- **Unlisted pages for in-progress apps:** whether Holoface and the others get them before they ship.

## Brand Commitments

- **Studio name:** Really Cool Apps.
- **Domain:** reallycoolapps.com.
- **App names:** exactly as listed above.
- **Publisher:** the site and its pages present Really Cool Apps as the maker. Legal pages can still name the App Store seller where the law requires it.
- **No claims in the studio voice (binding, 2026-12-01):** front-page copy stays generic. It may not make claims about data practices, advertising, how many apps there are, or how many people make them.
- **Tone (confirmed by the user, binding):** "Really Cool Apps" is a fun name, and the site can carry that energy lightly, but it must never look silly, goofy or cartoonish. Wit belongs in small doses; craft carries the rest.
- **Voice:** the existing support and legal pages are plain, direct and short, and lead with an "In short" summary. This is observed, not yet confirmed as binding.

## Evidence on Hand

**Real App Store screenshots**

| App | Source |
|---|---|
| Groom Room | `schloppy-bois/groom-room`, branch `appstore-1`: `docs/store/screenshots/01-home.png` to `06-calendar-week.png` |
| Health from Home | `schloppy-bois/health-from-home-store-screenshots`: `exports/` (a zip, `ios/` and `preview.jpg`) |
| Pedometer Pro | `harrisheeb/Pedometer`: `marketing/concepts/*-appstore-1320x2868.png` (captioned promotional composites for the 6.9" slot, not bare screens) |
| HabitFlow | `smallpotatoes-collab/habitflow-support`: `assets/today.png`, `month.png`, `year.png`, `growth.png` (the site notes these show synthetic sample data) |

**App icons**
- HabitFlow: `smallpotatoes-collab/habitflow-support/assets/icon.png`
- Pedometer Pro: `harrisheeb/Pedometer/marketing/icon-candidates/` (the final icon hasn't been identified)
- Groom Room and Health from Home: icons not located yet

**Listing copy**
- Groom Room: `groom-room@appstore-1:docs/store/listing.md`
- Pedometer Pro: `harrisheeb/Pedometer/APP_STORE_SUBMISSION.txt`

**Current support and legal sources**
- `smallpotatoes-collab/pedometer-pro-support` (`privacy.html`, `index.html`)
- `smallpotatoes-collab/habitflow-support`
- `fhc-apps/fhc-apps.github.io` (`groom-room/`, `health-from-home/`)

**Absent, and must not be invented**
- Testimonials, reviews, ratings, download counts, press, awards or customer logos.
- HabitFlow's app source and App Store ID.

## Product Principles

1. **The apps are the content.** Use real screenshots of shipping apps, never mocked-up or invented UI.
2. **Support and legal pages are infrastructure.** They need stable URLs and accurate text, and must work from App Store and in-app links. Never break a URL a shipped build depends on.
3. **Say only what's true.** Privacy claims match each app's actual policy, with no fabricated social proof.
4. **Practise what the policies promise.** The site has no analytics, trackers or cookies.
5. **One home that grows.** Shipping a new app means adding its pages here, not starting another site.
