# reallycoolapps.com

The website for Really Cool Apps: a front page for our iPhone apps, plus each app's support, privacy and terms pages.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

Static [Astro](https://astro.build) site, intended for Vercel. No analytics, no cookies.

## Where things live

| Path | What |
|---|---|
| `src/data/apps.ts` | The published apps: names, App Store IDs, facts, colours, screenshots, page links. Add a new app here. |
| `src/content/legal/<app>/<page>.html` | Support, privacy and terms text, ported verbatim from each app's old GitHub Pages site. `sources.json` records the source commit and every edit made during the port. |
| `src/pages/` | `/` (home), `/<app>/` (one app), `/<app>/support/`, `/privacy/`, `/terms/` |
| `src/components/` | `Hero`, `AppSheet`, `DocPage`, `SiteHeader` (with the light/dark switch), `Footer` |
| `src/assets/` | App Store icons and real app screenshots (each PNG embeds its origin) |
| `PRODUCT.md`, `DESIGN.md` | Product truth and the design system |

## Changing a privacy policy

Edit the app's file in `src/content/legal/`, and update the effective date at the top of the policy when the policy itself changes.
