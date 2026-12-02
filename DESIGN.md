---
name: Really Cool Apps
description: A quiet, premium product page for Really Cool Apps under a dawn or night sky, led by a wireframe logo.
colors:
  paper: "#f7f7fa"
  ink: "#151922"
  ink-soft: "#464c5a"
  studio-accent: "#2f4fc4"
  studio-deep: "#1b2c6c"
  night-paper: "#0d1129"
  night-ink: "#eef0f7"
  night-ink-soft: "#a9aec2"
  night-accent: "#8fa2ff"
  dawn-lavender: "#e4dfff"
  dawn-sky: "#d6ecff"
  dawn-peach: "#ffe6d6"
  dawn-mint: "#dcf3e6"
  night-sky-top: "#070a14"
  night-sky-mid: "#0c1130"
  night-bloom: "#7c70ff"
  night-sheet-base: "#0e1222"
  board: "#151922"
  night-board: "#05070f"
  board-paper: "#f4f5f1"
  bezel: "#0b0c10"
  bezel-rim: "#4a4e58"
  pedometer-accent: "#2347d6"
  pedometer-deep: "#142a7a"
  pedometer-tint: "#e4e9fb"
  pedometer-card: "#2347d6"
  groom-accent: "#4d7a5c"
  groom-deep: "#2f5240"
  groom-tint: "#e3ece5"
  groom-card: "#5e8b6d"
  health-accent: "#5b43d6"
  health-deep: "#3a2a8c"
  health-tint: "#ebe7fc"
  health-card: "#7058e3"
  habitflow-accent: "#16804f"
  habitflow-deep: "#0f5e3a"
  habitflow-tint: "#e1f1e8"
  habitflow-card: "#1e8a58"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 1.3rem + 4.4vw, 4.6rem)"
    fontWeight: 720
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem)"
    fontWeight: 750
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.35
  brand:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  body-small:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
  label:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
rounded:
  focus: "3px"
  chip: "14px"
  sheet: "clamp(1rem, 0.6rem + 1vw, 1.75rem)"
  app-icon: "22.5%"
  bezel: "14% / 6.5%"
  screen: "13% / 6%"
  pill: "999px"
spacing:
  space-2: "1rem"
  space-3: "1.5rem"
  space-4: "2.5rem"
  space-5: "4rem"
  space-6: "clamp(4.5rem, 3rem + 6vw, 8rem)"
  edge: "clamp(1rem, 0.4rem + 2.6vw, 3rem)"
components:
  button-get:
    backgroundColor: "{colors.pedometer-accent}"
    textColor: "#ffffff"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0.65rem 1rem 0.7rem"
  button-get-hover:
    backgroundColor: "{colors.pedometer-deep}"
  chip-app:
    backgroundColor: "rgb(255 255 255 / 0.7)"
    textColor: "{colors.ink}"
    typography: "{typography.body-small}"
    rounded: "{rounded.chip}"
    padding: "0.55rem 0.8rem 0.55rem 0.55rem"
  chip-app-night:
    backgroundColor: "rgb(255 255 255 / 0.07)"
    textColor: "{colors.night-ink}"
  app-sheet:
    backgroundColor: "{colors.pedometer-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "clamp(1.5rem, 1rem + 2vw, 3rem) {spacing.edge}"
  nav-link:
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-small}"
  nav-link-hover:
    textColor: "{colors.ink}"
  footer-board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.board-paper}"
    padding: "{spacing.space-5} {spacing.edge}"
  phone-bezel:
    backgroundColor: "{colors.bezel}"
    rounded: "{rounded.bezel}"
    padding: "1.15%"
---

# Design System: Really Cool Apps

## Overview

**Creative North Star: "The Sky Above the Shelf"**

A quiet, premium product page. Each visit opens under a sky: a pastel dawn in light mode, a starry ink night in dark mode, chosen by the visitor's system setting until they flip the header's sun/moon switch, which their device remembers. Under that sky the real apps are the content. Four phones in real black bezels fan up from a pivot far below the fold, and below them each app gets its own colour-washed sheet of real screens, plain facts and one App Store button. The studio's name is fun; the page carries that lightly through the line "Why use an app when you could use a really cool app?" and lets craft carry the rest. The hero opens on the name set as one centred block: "Really Cool" over a big "Apps", each line sized so both run the same width, kept wide and short so the phone fan stays in the first view. Copy never makes claims about data practices, ads, the number of apps or the team.

Density is calm. One centred pitch, generous section spacing, and type that is heavy and tight only where it is display. Everything else is plain and readable. Atmosphere lives in the hero sky and stops there; the sheets and footer are flat, colour-led surfaces.

The confirmed rejections from the build's taste history are part of the system: it is fun but never cartoonish, and it refuses mascot heroes, catalogue grids and novelty interaction.

**Key Characteristics:**
- Two first-class themes, Dawn (light) and Night (dark), set on `<html data-theme>` before first paint: the visitor's saved choice, else `prefers-color-scheme`.
- Real App Store icons and real app screens with sample data; nothing mocked or drawn.
- One typeface, Bricolage Grotesque, self-hosted, heavy and tight in display, plain in body.
- Each app carries its own four-colour set (accent, deep, tint, card) that scopes its sheet and button. The logo is monochrome.
- Pure-CSS phone bezels; flat colour sheets; a dark footer board in both themes.

## Colors

A cool near-white or deep ink ground, an atmospheric sky in the hero only, and colour that belongs to the apps rather than to the studio.

### Primary
- **Studio Cobalt** (studio-accent / night-accent): the site-wide accent for focus rings, text selection and `accent-color`. Lightens to Periwinkle at night so it stays visible on ink. Inside an app sheet it is replaced by that app's accent.
- **Studio Navy** (studio-deep): site-level fallback for the deep role; in practice each sheet supplies its own deep.

### Secondary: the per-app sets
Each app in `src/data/apps.ts` owns four colours, set as custom properties on its sheet. `accent` and `deep` are text-safe on paper; `tint` is the light sheet wash; `card` is that app's card in the logo.
- **Pedometer Pro**: Pacer Blue accent, Midnight Blue deep, Ice Blue tint, card equal to accent.
- **Groom Room**: Sage accent, Pine deep, Mist Green tint, Fern card.
- **Health from Home**: Iris accent, Indigo deep, Lilac tint, Lavender card.
- **HabitFlow**: Clover accent, Forest deep, Mint Wash tint, Leaf card.

At night the sheet's ground is the app accent mixed 16% into Night Sheet Base (night-sheet-base) with a 1px border at 30% accent, and the app name is the accent mixed 45% with white.

### Tertiary: the skies
- **Dawn mesh** (dawn-lavender top left, dawn-sky top right, dawn-peach lower right, dawn-mint lower left): four soft radial washes over Paper, fading to Paper at the hero's foot, with fine grain multiplied at 10%.
- **Night sky** (night-sky-top through night-sky-mid into Night Paper): a vertical ink gradient (#070a14 → #0c1130 → #161a42 at 74% → Night Paper) under the procedural star field `public/bg/stars.png`, with one Violet Bloom (night-bloom at 38%) and a faint pink glow lighting the phones' shoulders, above the fade into the page. Grain sits at 16% in overlay.

### Neutral
- **Paper / Night Paper** (paper, night-paper): page ground.
- **Ink / Night Ink** (ink, night-ink): headings and body text.
- **Slate / Fog** (ink-soft, night-ink-soft): secondary text, nav links, facts, notes.
- **Board** (board in Dawn, night-board at Night) with **Board Paper** text: the footer.
- **Bezel Black** and **Bezel Rim** (bezel, bezel-rim): device frames only.
- Hairlines are mixes, not tokens: ink at 14% in the hero, the app deep at 18% into its tint in sheets, white at 10 to 14% at night.

### Named Rules
**The Borrowed Colour Rule.** Colour belongs to the apps. A surface about one app takes that app's accent, deep and tint and nothing else; studio-level surfaces stay neutral apart from the focus and selection accent.

**The Sky Stays Up Rule.** The dawn mesh, star field, bloom and grain live in the hero only. Every surface below it is flat colour.

## Typography

**Display Font:** Bricolage Grotesque (variable 200 to 800, self-hosted from `public/fonts/`, with ui-sans-serif, system-ui fallback)
**Body Font:** Bricolage Grotesque
**Label/Mono Font:** none; one family throughout.

**Character:** A grotesque with a little wobble in its terminals. Pulled heavy and tight it gives the headline its personality; at body weight it reads plain and friendly. Optical sizing is on.

### Hierarchy
- **Display** (720, fluid 2.4 to 4.6rem, 0.98): the hero pitch only, centred, max 18ch.
- **Headline** (750, fluid 1.75 to 2.5rem, 1): section titles ("A closer look", the footer title) and app names in sheets.
- **Title** (400, 1.25rem, 1.35): app taglines (max 30ch) and the footer contact line; at 750 and -0.02em for footer app names.
- **Brand** (700, 1.125rem, -0.02em): the wordmark beside the logo.
- **Body** (400, 1.0625rem, 1.55): running text; the hero subline grows fluidly to 1.3rem at 1.45, max 34ch.
- **Body Small** (0.9375rem): nav links (500), chip names (650), facts, support links.
- **Label** (0.8125rem): the sample-data note.

### Named Rules
**The Heavy Only at the Top Rule.** Weights above 650 and negative tracking belong to headings and the wordmark. Body, facts and labels stay at regular weight with default tracking.

## Layout

A centred, single-column page with a 80rem content cap (88rem for the footer) and a fluid side gutter (edge). The hero is centred: header bar, the name block and one line of copy, a row of four app chips (2 by 2 below 64rem, one row of four above), then the phone fan, cut by a soft fade into Paper so the page invites a scroll. Below, "A closer look" stacks the four app sheets with fluid gaps of 1 to 2rem. On wide screens (64rem and up) each sheet splits into an about column (18 to 22rem) and a row of screens up to 15rem each; on narrower screens the screens become a horizontal, snap-aligned scroller that bleeds to the viewport edges.

The fan uses four phones at 27% width rotated -24, -8, 8 and 24 degrees about a pivot at 190% of their height; under 48rem they grow to 38% and narrow to -17, -5.5, 5.5 and 17 degrees.

Section rhythm uses the space scale: space-6 between major sections, space-4 and space-5 inside the footer, space-3 under section titles. Safe-area insets are respected at the top bar and footer.

## Elevation & Depth

Mostly flat. Depth comes from the sky behind the hero and from the physical objects in it: phones, icons and screenshots carry soft, cool shadows because they are things, while sheets, chips and the footer are flat planes separated by colour and hairlines. The one translucent material is the frosted app chip.

### Shadow Vocabulary
- **Device drop** (`inset 0 0 0 1px #4a4e58, inset 0 0 0 2px #15161b, 0 2px 4px rgb(0 0 0 / 0.25), 0 40px 70px -30px rgb(0 0 0 / 0.7)`): phone bezels in the fan; the inset pair draws the metal rim.
- **Screen lift** (`0 1px 2px rgb(16 20 32 / 0.16), 0 18px 34px -20px rgb(16 20 32 / 0.5)`): screenshots inside app sheets.
- **Icon lift** (`0 1px 2px rgb(16 20 32 / 0.2), 0 6px 14px -6px rgb(16 20 32 / 0.35)`): the large app icon in a sheet.

### Named Rules
**The Only Objects Cast Shadows Rule.** Shadows belong to devices, screens and icons. Panels, chips, buttons and the footer never get one.

## Shapes

Soft and device-true. App icons use the iOS squircle proportion (22.5% radius) everywhere they appear. Bezels and screens use elliptical radii (14% / 6.5% and 13% / 6%) so they scale with the device rather than with the viewport. Sheets round fluidly from 1 to 1.75rem; chips use 14px; the App Store button is a full pill. Borders are 1px hairlines only. The logo is three rounded tiles (rx 22 on a 100 unit tile) stacked in isometric projection, outlined in the text colour and fading from the top tile down (opacity 1, 0.62, 0.34). It has no fills and no construction lines. It appears in the header (a 1.4px non-scaling line) and as the favicon, not in the hero.

## Components

### Buttons
Confident and quiet: one per app, never more.
- **Shape:** full pill (999px).
- **Primary ("Get it on the App Store"):** the app's accent with white text, 650 weight, a small inline-SVG up-right arrow.
- **Hover / Focus:** hover swaps to the app's deep (at Night, accent mixed 80% with white); active nudges down 1px; the focus ring takes the app's deep.

### Chips (app chips)
- **Style:** frosted glass (white at 70% in Dawn, 7% at Night, 10px backdrop blur) with a 1px ink hairline at 14%, the real App Store icon at 2.25rem, the app name and a small arrow that nudges up-right on hover. The link's accessible name adds ", on the App Store".
- **State:** hover darkens the border to 40% ink and lifts 1px on the shared ease-out.

### Cards / Containers (app sheets)
- **Corner Style:** fluid 1 to 1.75rem.
- **Background:** the app's tint in Dawn; accent-into-ink with an accent border at Night.
- **Shadow Strategy:** none (see Elevation).
- **Border:** Night only.
- **Internal Padding:** fluid 1.5 to 3rem by edge. Facts are a hairline-ruled list of neutral details only (device, minimum iOS); secondary links sit below the button, separated by middle dots.

### Navigation
Header bar with the logo and wordmark on the left and two text links on the right, kept on phones. Links are Slate at 500 weight, darken to Ink on hover, no underline. A 1px hairline closes the bar.

### Phone Fan (signature)
Four pure-CSS black bezels holding each app's first real screen, dealt from a pivot below the fold and dissolved into Paper by a gradient rather than a hard cut. Screens are real captures with sample data; the Dynamic Island is painted out so every device reads the same.

### Footer Board
A dark board in both themes (near-black ink by day, deeper night-board at night with a white hairline on top), listing every app's support, privacy and terms links under its icon, the contact address and a copyright colophon.

## Do's and Don'ts

### Do:
- **Do** keep Dawn and Night equally finished; every new surface gets both, styled from `[data-theme="dark"]`, never from a raw `prefers-color-scheme` query.
- **Do** scope a surface about one app with that app's accent, deep and tint from `src/data/apps.ts`, and add a full four-colour set when a new app ships.
- **Do** show apps through real App Store icons and real screens in pure-CSS bezels, with the sample-data note where screens carry sample data.
- **Do** keep app icons at the 22.5% squircle radius and device frames at their elliptical radii.
- **Do** use the ease-out curve (`cubic-bezier(0.16, 1, 0.3, 1)`) and 0.2s transitions for the few state changes, and honour reduced motion.
- **Do** self-host Bricolage Grotesque and keep it the only family.

### Don't:
- **Don't** make it cartoonish: no mascot heroes, illustrated characters or goofy display tricks; wit stays in small doses.
- **Don't** lay apps out as a catalogue grid of uniform cards.
- **Don't** add novelty interaction (cursor effects, scroll-jacking, draggable toys).
- **Don't** carry the sky's gradients, stars or grain onto sheets, footer or support pages.
- **Don't** put shadows on panels, chips or buttons.
- **Don't** mock up or redraw app UI, or show ratings, prices, reviews or download counts.
