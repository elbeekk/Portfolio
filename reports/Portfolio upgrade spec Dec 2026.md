# Portfolio upgrade spec — December 2026

Research, critique and an implementation spec for elbek-mirzamakhmudov.uz. Written 14–15 Dec 2026 against the working tree (build `a1851e2c1887`). Nothing in the repo was changed except this file; the build was run once, which only regenerates the git-ignored output in `site/`.

How this was checked. The layout was first tried in a throwaway prototype injected at runtime into the local build. Then the code blocks of this file were extracted by script and applied to a scratch copy of the built site (three languages, three case studies), and that copy was driven in headless Chrome with real mouse, wheel, touch and keyboard events from 360 to 1920 px wide, in light and dark, with reduced motion, without JavaScript and in print. That second pass found ten defects in the first draft; they are fixed here and listed in appendix A. Numbers quoted as "measured" come from the scratch copy. Safari and Firefox were not tested. The scratch files live outside the repo and may disappear; this document is self-contained.

Labels: **MUST** = the upgrade does not hold together without it. **SHOULD** = clear gain, build after the MUSTs. **NICE** = polish.

---

## 0. Summary

### The signature idea: Paired

The site already has something almost no personal portfolio has: a working iPhone. Today it sits in a dark green box, starts locked, and has no connection to the rest of the page. The upgrade makes **the phone and the page one paired device**:

- **Whatever you read, the phone is already showing.** On desktop the phone leaves its box and becomes a sticky rail beside the hero, a text-first work index and the experience list. The row you scroll to, hover, focus or click opens that app (and that screen) in the phone with the existing iOS animations.
- **Whatever you do in the phone, the page follows.** Tap a tab inside the phone and the matching row and screenshot thumbnail light up; a caption above the phone names the screen ("Magnit — Catalog").
- **One appearance.** The page gets a dark theme. The header toggle and the phone's own Settings › Dark Mode switch are the same switch.
- **It introduces itself.** The lock screen carries three notifications, one per app. Once per session the phone unlocks itself and walks through the nine real screens (about 29 s, pausable, never under reduced motion).

Everything uses the existing phone, the existing nine screenshots and facts already on the site.

### Build order

| # | Item | Level |
|---|------|-------|
| M1 | Pair layout: phone becomes a sticky rail, green box removed | MUST |
| M2 | Hero: proof strip, "Email me" as primary action, live Tashkent time | MUST |
| M3 | Work index rows replace the pastel cards | MUST |
| M4 | Pair controller: page ↔ phone sync, quiet mode in `app.js` | MUST |
| M5 | Lock screen: three app notifications | MUST |
| M6 | One theme: page dark mode, header toggle, synced with the phone | MUST |
| M7 | Case-study page: facts, device cover, store buttons, next project, contact | MUST |
| M8 | Housekeeping forced by M1–M7 (analytics, print, noscript, dead code) | MUST |
| S1 | Self-running demo with pause control and touch indicator | SHOULD |
| S2 | Compact sticky header (desktop and tablet) | SHOULD |
| S3 | Experience joins the pair; stack chips; phone follows to its Experience app | SHOULD |
| S4 | Contact time line, footer colophon and size | SHOULD |
| S5 | Type polish: balance, mono numerals, serif fallback, RU headline size, no-break space before ★ | SHOULD |
| S6 | Cross-document view transitions, phone morphs into the case-study cover | SHOULD |
| S7 | Case-study lightbox | SHOULD |
| N1–N6 | Speculation rules, analytics events, key cleanup, UZ apostrophes, shortcuts, rating refresh | NICE |

### Three things only the owner can decide

1. **The Magnit rating count is stale.** The site says "124 ratings" in four strings per language (`proof_rating`, `magnit_rating`, `magnit_rated`, `magnit_result`). The public App Store lookup for the Uzbekistan storefront on 14 Dec 2026 returned an average of 4.79 from **220** ratings (Sawab: 4.4 from 20, which matches the site). This spec reuses the existing strings unchanged; the owner should update the number, drop the count, or automate it (N6).
2. **New wording.** Three kickers, three role labels and a few UI strings are new (section 8). They restate facts already on the site, but the Russian and Uzbek need a native read.
3. **Autoplay.** S1 starts a demo without being asked, once per session. It follows the accessibility rules (visible pause, one pass, stops on any interaction), but it is a taste call.

---

## 1. Fresh research: what it adds

This complements the two earlier reports. It does not repeat the sites or the list in `reports/Portfolio design inspiration 2026.md` (facts block, outcome headings, okina normalisation, split display type, colophon footer and so on); the one shared site is Flighty, cited there for its footer and here for its hero. It shares no portfolio with `reports/Creative mobile developer portfolios.md`, whose phone-shell concept the site already implements. Three research passes read about 110 further pages. Details marked "(markup)" were read from page source by a fetch-based pass; I re-checked six sites in a browser (marked "seen"). Treat the tallies as indicative, not exhaustive.

### 1.1 App makers and iOS developers

| Site | What it does | What this spec takes |
|------|--------------|----------------------|
| https://flighty.com (seen) | Two award badges directly under the lede; the hero phone is surrounded by the app's own notifications; a pill at the bottom steps through "Preflight / At the airport / After landing" | Proof directly under the lede (M2). Notifications as storytelling (M5). A caption and control beside a self-playing device (S1) |
| https://martinlexow.com | One repeating row per app: icon, name, platform, "In development since", text store link, three screenshots | The row anatomy in M3 |
| https://robb.is (seen) | Year column, entries carry version strings such as "Linear v1.58.0" | Mono metadata, catalogue feel |
| https://notbor.ing | Apps catalogued like products, with a SKU and a release date | Row numbers 01–03 in mono |
| https://nelson.co | Radical reduction: a year-grouped title list; a case page is one video and a credit | Text-first index, short case pages are fine if structured |
| https://philipcdavis.com | One-line intro, then a looping clip straight away | Show the product moving immediately (S1), without adding video files |
| https://family.co | One phone frame reused nine times with swapped content (markup) | Confirms one frame, many screens |
| https://culturedcode.com/things/ | A single award badge directly under the headline | One proof line per fact, no badge wall |
| https://viditb.com (seen) | Award badges attached to the project that won them | The award sits on the Camping row, not in a separate trophy area |
| https://bendodson.com/clients (seen) | "Available from September 2026" banner; "Ongoing contract since 2018" per client | Availability as a specific, dated line near the top |
| https://opalapp.com | Store badges, award logo, "4.8" and "200k+ ratings"; launch video pinned in a 300vh sticky section | Rating as proof; pinned device, but driven by content rather than a scroll-jacked video |
| https://tim.dev/apps | 15 apps as reverse-chronological cards; Auto/Light/Dark menu | Theme control in the header |
| https://lickability.com | "We'll get back to you within 2 business days" | The site already promises a reply within a day; keep it next to the email |
| https://fline.dev | Platform chips; four `hreflang` languages | Chips for stack and platform |
| https://nateparrott.com | Parodies engagement mechanics: clicks earn coins that unlock the résumé | Personality is welcome; never gate the résumé |

Tally over 46 app-maker and developer sites: **none of the personal sites had an interactive phone**; a star rating appeared on 1; awards or press on about 10; a manual theme control on 2 (25 followed the system); an availability line on 2; a résumé link on 4. Dedicated Flutter portfolios were weak (blogs or bios).

### 1.2 Editorial and interaction

| Site | What it does | Take |
|------|--------------|------|
| https://ishaanbedi.com (seen) | Project / Description / Year table; email with a Copy button; footer shows "Dublin, Ireland 17:36:47" | A live local-time line (M2, S4) |
| https://fredericlord.com (seen) | Numbered archive (No. / Project / Industry / Type / Year), city clock, recognition list | Numbered index, recognition as plain text |
| https://kasper.website | "Selected work 01–04", one sentence each plus where and when it shipped | The heading "Selected work"; one-sentence rows |
| https://jhey.dev | Footer as an instrument panel: status, time, revision short-hash, fixed-width readouts with sr-only text | Mono readouts; build hash in the footer (S4) |
| https://francoisbach.com | Footer sentence assembled from city and current time | The contact time line (S4) |
| https://martinfoucaut.com | Local time with its UTC offset | Same |
| https://henribredt.de | Appearance menu; colophon | Theme toggle; colophon |
| https://samhenri.gold | Two tag columns per card: "What I did / How I did it" | Chips that separate stack from proof |
| https://olivierlarose.com | Project / Category / Client / Year rows with a paragraph each | Row layout |
| https://sj.land | Sidebar numbered 1–9 (apparent number-key shortcuts) | N5, only with the WCAG 2.1.4 conditions |
| https://jespervos.com | Live footer with weather, now-listening and visitor counters (both counters read 0 when fetched) | A warning: live data that can look dead. Use only time, which cannot fail |

Tally over 67 portfolio pages: theme switch 7, local-time line 8, numbered sections 9, year-column index 6, availability 7, copy-email 4, build hash 2, colophon 5, view transitions 10, a visible language switch 1. Overused: greeting preloaders, now-playing widgets, visitor counters, decorative numbering, testimonial walls.

### 1.3 Sticky devices, autoplay and technique

| Source | Finding |
|--------|---------|
| https://www.klarna.com/us/ | Closest match to the pair: a stage with `position: sticky; top: 73px`, 560 px tall inside a 3244 px wrapper; scroll position steps through five labelled items beside phone-shaped videos (markup) |
| https://www.apple.com/os/ios/ | Auto-playing gallery with a sticky play/pause pill; starts when scrolled into view; about 6.5 s per card |
| https://www.apple.com/apple-pay/ | Hero animation with an explicit "Pause" button |
| https://monzo.com | Carousel advances about every 8 s with a 48×48 pause button; a separate three-step section uses buttons with `aria-current` beside a video |
| https://pudding.cool/process/scrollytelling-sticky/ and https://pudding.cool/process/responsive-scrollytelling/ | Sticky graphic plus stepped text; on narrow screens stack instead of pinning |
| https://www.nngroup.com/articles/scrolljacking-101/ | Do not take over the scroll. The pair only listens to it |
| https://www.nngroup.com/articles/designing-effective-carousels/ and https://www.w3.org/WAI/ARIA/apg/patterns/carousel/ | Auto-rotation needs a visible control placed before the rotating content, must stop on hover or focus, and must not restart by itself |
| https://web.dev/articles/building/a-theme-switch-component | Theme toggle pattern: attribute on the root, inline bootstrap to avoid a flash, `aria-pressed` or a labelled button |
| https://www.joshwcomeau.com/animation/linear-timing-function/ and https://linear-easing-generator.netlify.app/ | Spring curves through CSS `linear()` with a `cubic-bezier` fallback |
| https://developer.apple.com/videos/play/wwdc2023/10158/ | Apple's spring vocabulary (duration and bounce), used to pick the curve in 4.3 |

### 1.4 What the research says about this site

- The interactive phone is a real differentiator: no personal site in the sample has one. Product sites that pin a device (Klarna, Opal) drive videos. A pinned device that is actually interactive, driven by the page and driving it back, was not found anywhere.
- The best sites put **proof directly under the first sentence** and keep the work list **text-first** with small, real imagery. The current site buries proof in the timeline and spends its imagery on tilted pastel mock-ups that repeat the phone.
- Live details that cannot fail (local time, a build hash) read as care. Live details that depend on a service read as broken when they return nothing.
- A theme switch is still uncommon (7 of 67). A switch that is shared with a device on the page is new.

---

## 2. Critique of the current site

The test: a recruiter gives the page 30 seconds, mostly without clicking.

### 2.1 Desktop, 1440 × 900

Measured on the current build:

- Document height 3550 px. The H1 sits at y 232–405 in a 588 px column.
- The stage is 588 × 883 px at y 139–1022. The phone inside is 378 × 787 px at y 165–952, so **the phone is cut off by the fold** and its home indicator is never visible on arrival. At 1280 × 720 the phone hits its 310 px minimum and is cut just below the lock notification.
- About 380 px of empty paper sits under the intro column, beside the stage.
- Work starts at y 1076, experience at 2369, contact at 3064.

What a skimming recruiter gets and misses:

- **The work is locked away.** The phone opens on a lock screen with one notification that asks for a swipe. No app screen is visible until the visitor acts. The strongest asset is hidden behind an interaction most people will not try.
- **The phone is in a box.** A dark green panel, a dotted texture, concentric rings, a "Try an app" launcher and a "Preview notes" disclosure. Five layers of furniture around the one thing that should speak for itself, and a second colour world (green) next to the paper-and-clay page.
- **Proof is buried.** The Swift Student Challenge win is in the lede's third sentence; The Big Hack, the Academy and the rating appear only in the timeline or inside the phone. `i18n.json` already has four ready-made proof strings (`proof_ssc`, `proof_hack`, `proof_academy`, `proof_rating`) that no template uses.
- **The primary action points down.** "Explore my work ↓" is the solid button; contact is a text link to a section 3000 px away. A recruiter's actual next step, an email or a résumé, is not in the hero.
- **The cards duplicate the phone.** Each card shows two tilted screenshots on a pastel gradient (three more hues), then four or five links of equal weight (case study, "View screens", App Store, Google Play). The section heading "Mobile development projects" reads as search-engine filler.
- **No dark theme**, although the phone has one. The header scrolls away, so language and contact leave with it. The footer is set at 11 px.
- The serif accent is Georgia with no Android fallback, so the headline's second line changes character on Android.

### 2.2 Mobile, 390 × 844

- Document height 5100 px, no horizontal overflow. The header takes 110 px in two rows.
- H1 at y 178–277. The stage runs from y 531 to 1379 (351 × 847 px) with a 315 × 656 px phone.
- **Nothing above the fold proves anything**: headline, lede, a button that scrolls, a text link. The awards arrive around y 3400.
- Cards are about 560 px each and show the same tilted mock-ups. Tapping an app in the phone opens a full-screen sheet (good), but the phone still starts locked.

### 2.3 Case-study pages

- About 120 words each. Honest and well written, but the page has **no facts block**: role, platform, stack and outcome must be dug out of prose.
- The cover is one tilted screenshot on a pastel block, unrelated to the phone on the home page.
- Screenshot links open the raw `.webp` in the same tab. Store links are plain text at the bottom.
- The page **ends in a list of text links**. No next step, no contact. A reader who liked the story has to scroll up and find the nav.
- On mobile it is one long column (about 3600 px) with full-width screenshots stacked.

### 2.4 Cross-cutting

- `sf-pro.woff2` (184 KB) is preloaded for every viewport, although only the phone uses it.
- The print stylesheet is good (one clean page). It must survive the markup changes (M8).
- Uzbek copy mixes two characters for the apostrophe before a suffix ("Flutter’da" with U+2019 and "Flutterʼda" with U+02BC) and two spellings of "bakery" (N4).

---

## 3. The signature idea in detail

### 3.1 Concept

Pairing is what makes Apple devices feel like one thing: the watch unlocks the laptop, the phone becomes the remote. The page borrows that single metaphor and uses nothing else. No second gimmick, no WebGL, no preloader.

This is not concept 7 of the first report ("Pick up your phone"), which pairs the visitor's own handset through a relay server. Here the page is paired with the phone that is already on it, so it needs no server, no permission prompt and no second device, and it works for a recruiter who never touches anything.

The serif-italic clay voice already used for "in Tashkent." becomes a small system: it marks **where**. The headline says where the developer is. Each project gets a kicker in the same voice that says where the app is used: *At the till*, *On the way home*, *No signal*.

### 3.2 Behaviour by context

| Context | Phone | Page → phone | Phone → page | Demo |
|---------|-------|--------------|--------------|------|
| Desktop ≥ 1051 px | Sticky rail, right column, full height above the fold | Row at the reading line (42 % of viewport height), the row the mouse deliberately points at (140 ms), focused row, clicked thumbnail | Active row bar, thumbnail ring, caption | Once per session while the page is at the top |
| Tablet 761–1050 px | Beside the hero, not sticky | None on scroll. Thumbnails open the gallery | Row bar and caption still update | When 60 % visible |
| Phone ≤ 760 px | Centred under the hero | None. Thumbnails open the gallery; taps in the phone open the existing full-screen sheet | n/a | When 60 % visible, rendered inside the small phone; a tap opens the sheet |
| Reduced motion | Same layout | Same, but app changes are instant (existing `duration()` returns 0) | Same | Never starts by itself; the Play button still works |
| No JavaScript | Rail hidden (as today) | Thumbnails are plain links to the images | n/a | n/a |
| Pointer over the phone, or keyboard focus inside it | — | Suspended, so the page never changes the phone under the visitor's hand | Active | Stops on first pointer or key press |

### 3.3 Before and after (measured, 1440 × 900 unless noted)

| | Current | With this spec |
|---|---------|-----------|
| Phone fully visible on arrival | No (787 px tall, ends at y 952) | Yes (338 × 704 px, y 172–876) |
| Proof facts above the fold | 1, inside the lede | 4 in a strip, plus 3 apps named on the lock screen |
| Hero primary action | Scroll to work | Email |
| Work heading position | y 1076 | y 746 (visible on arrival, first row starts at 814) |
| Document height | 3550 px | 3363 px |
| Mobile 390: first proof | about y 3400 | y 417–567, with the email button at 586–634 |
| Mobile 390: document height | 5100 px | 5270 px |
| Hues beyond paper, ink and clay | Green stage, three pastel gradients, three index dots | None |

---

## 4. Foundations

### 4.1 Tokens (`site/styles.css`, extend the `:root` block)

Keep the existing tokens, including `--ios` (the phone's font stack), and add the rest. The page theme uses its **own attribute, `data-scheme`, on `<html>`**. Do not reuse `data-theme` there: `styles.css` lines 285–341 contain bare `[data-theme="dark"] …` selectors written for the phone, and they would match through the root.

```css
:root {
  color-scheme: light;
  --ink: #192720; --muted: #525e55; --paper: #f8f7f2; --line: #d8dcd2; --clay: #93462f;
  --surface: #efeee6;            /* quiet fills: language switch, chips, thumbnails, study frames */
  --solid: #192720; --on-solid: #fffdf3; --solid-hover: #334a3b;
  --panel: #21382b; --on-panel: #faf9ed; --on-panel-sub: #d4dfd0; --on-panel-eyebrow: #c3d0aa; --panel-edge: #21382b;
  --ok: #4c7e58; --focus: #14749d;
  --gutter: clamp(18px, 5vw, 80px);
  --header-h: 71px;              /* 13 + 44 (nav link min-height) + 13 + 1 border; measured */
  --phone-h: clamp(480px, calc(100svh - 196px), 780px);
  --mono: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace;
  --serif: Georgia, 'Noto Serif', 'Times New Roman', serif;
  --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ios: 'SF Pro iOS', -apple-system, 'SF Pro Text', system-ui, sans-serif;   /* unchanged */
  --spring: cubic-bezier(0.2, 0.9, 0.25, 1); --spring-ms: 520ms;
}
@supports (transition-timing-function: linear(0, 1)) {
  :root { --spring: linear(0, 0.131, 0.358, 0.562, 0.715, 0.821, 0.89, 0.934, 0.96, 0.977, 0.986, 0.992, 0.995, 0.997, 1); --spring-ms: 700ms; }
}
:root[data-scheme="dark"] {
  color-scheme: dark;
  --ink: #edf0e6; --muted: #a7b0a3; --paper: #0f1512; --line: #2a352e; --clay: #e39a78;
  --surface: #171f1a;
  --solid: #edf0e6; --on-solid: #0f1512; --solid-hover: #ffffff;
  --panel: #1a2a21; --panel-edge: #2f4437;
  --ok: #6fb07f; --focus: #7cc4e4;
}
/* No JavaScript: follow the system. Same values as the block above. */
@media (prefers-color-scheme: dark) {
  :root:not([data-scheme]) { color-scheme: dark; --ink: #edf0e6; --muted: #a7b0a3; --paper: #0f1512; --line: #2a352e; --clay: #e39a78; --surface: #171f1a; --solid: #edf0e6; --on-solid: #0f1512; --solid-hover: #ffffff; --panel: #1a2a21; --panel-edge: #2f4437; --ok: #6fb07f; --focus: #7cc4e4; }
}
```

Contrast (computed, WCAG 2.x ratio):

| Pair | Light | Dark |
|------|-------|------|
| ink on paper | 14.5 | 16.0 |
| muted on paper | 6.3 | 8.3 |
| clay on paper | 6.2 | 8.1 |
| muted on surface | 5.8 | 7.5 |
| clay on surface | 5.7 | 7.3 |
| focus ring on paper | 4.9 | 9.6 |
| contact panel text / sub-text | 11.9 / 9.2 | 14.2 / 10.9 |

`--line` is decorative (1.3–1.7) and must never carry meaning alone. Do not use `#6a756c` for text (4.48 on paper).

### 4.2 Type

- Manrope stays for everything outside the phone. No new font files.
- `--serif` replaces the two literal `Georgia, 'Times New Roman', serif` stacks (`.intro h1 em`, `.monogram`) and is used for the new kickers. Noto Serif covers Android.
- `--mono` (system stack, no download) is used for row numbers, the live time, the build hash and caption counters, always with `font-variant-numeric: tabular-nums`.
- `h1, h2, h3, .purpose, .proof dd { text-wrap: balance; }` and `p { text-wrap: pretty; }`. Both are progressive.
- Sizes are given per item below. The H1 keeps `clamp(54px, 5.65vw, 86px)`.

### 4.3 Motion

- One spring token (`--spring`, `--spring-ms`) for things that settle: the active-row bar, the theme-toggle icon. Hovers keep `--ease` at 200–260 ms.
- The phone keeps its own curves (`EASE_OPEN`, `EASE_CLOSE`, 520/460/440 ms). Do not touch them.
- The existing `@media (prefers-reduced-motion: reduce)` block stays as the global kill switch. S1 and S6 add their own guards.

---

## 5. MUST

### M1. Pair layout: the phone becomes a sticky rail

**Files:** `src/page.html`, `site/styles.css`.

**Markup.** Wrap hero, phone, work (and experience, see S3) in one grid. The phone subtree (`div.phone#phone` and everything inside) moves unchanged.

```html
<div class="pair wrap">
  <section class="hero">                      <!-- was: section.hero.wrap -->
    <div class="intro"> … see M2 … </div>
  </section>

  <div class="pair-rail" id="stage">          <!-- was: div.stage#stage > div.bench -->
    <div class="pair-bar">
      <p class="pair-caption" id="pairCaption">{{phone_label}}</p>
      <!-- S1 adds the Play/Pause button here, before the phone in DOM order -->
    </div>
    <div class="phone" id="phone" role="region" aria-label="{{phone_label}}"> … unchanged … </div>
  </div>

  <section class="apps section" id="apps" aria-labelledby="work-heading"> … see M3 … </section>
  <section class="experience section" id="experience"> … </section>   <!-- S3; without S3 leave it after .pair, with its .wrap -->
</div>
<section class="contact wrap" id="contact"> … </section>
```

Remove from `page.html`: `div.bench`, `div.launcher` (the "Try an app" list), `details.info#info` with `#appNotes` and the stage note. Remove `wrap` from the sections that moved inside `.pair`.

**CSS** (measured values).

```css
.pair { display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: "hero rail" "work rail" "exp rail"; column-gap: clamp(40px, 6vw, 96px); padding-bottom: clamp(40px, 6vw, 96px); }
.pair > .hero { grid-area: hero; display: block; padding-block: clamp(28px, 3.4vw, 52px) clamp(30px, 3.4vw, 48px); }
.pair > .apps { grid-area: work; padding-block: clamp(26px, 2.8vw, 40px) clamp(30px, 4vw, 56px); }
.pair .intro { padding: 0; }
.pair .section h2 { font-size: clamp(30px, 3vw, 44px); }
.pair > .apps h2 { margin-bottom: clamp(14px, 1.6vw, 22px); }

.pair-rail { grid-area: rail; align-self: start; position: sticky; top: calc(var(--header-h) + 19px); width: calc(var(--phone-h) * 436 / 908); margin-top: clamp(28px, 3.4vw, 52px); margin-bottom: 40px; container: rail / inline-size; }
.pair-rail .phone { width: 100%; }
.pair-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 40px; margin-bottom: 12px; color: var(--muted); font-size: 12px; font-weight: 650; }
/* up to two lines inside the 40 px bar, so no language is cut off */
.pair-caption { position: relative; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; min-width: 0; margin: 0; padding-left: 16px; line-height: 1.3; text-wrap: balance; }
.pair-caption::before { content: ''; position: absolute; left: 3px; top: calc(0.65em - 3.5px); width: 7px; height: 7px; border-radius: 50%; background: var(--ok); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ok) 10%, transparent); }
:root[data-scheme="dark"] .device { filter: drop-shadow(0 40px 50px rgba(0, 0, 0, .5)) drop-shadow(0 0 1px rgba(255, 255, 255, .35)); }

@media (min-width: 761px) and (max-width: 1050px) {
  :root { --phone-h: clamp(440px, min(62vw, calc(100svh - 190px)), 640px); }
  .pair { grid-template-areas: "hero rail" "work work" "exp exp"; column-gap: 28px; }
  .pair-rail { position: static; margin-bottom: 0; }
}
@media (max-width: 760px) {
  .pair { display: block; }
  .pair > .hero { padding-block: 30px 22px; }
  .pair-rail { position: static; width: min(72vw, 300px); margin: 0 auto 34px; }
}
@media (max-height: 600px) and (min-width: 1051px) { .pair-rail { position: static; } }
```

Without S2 the header stays static at 87 px, so use `.pair-rail { top: 24px; }` and `--phone-h: clamp(480px, calc(100svh - 212px), 780px)` to keep the whole phone above the fold on arrival (not tested).

Delete from `styles.css`: `.stage`, `.bench` and both pseudo-elements, `.launcher*`, `.launch-*`, `.info*`, `.stage-note`, `.studio-label`, `.stage :focus-visible` (keep `.contact :focus-visible`), the old `.phone { width: min(100%, clamp(310px, 42svh, 400px)) }` width, and the `.hero` grid rules in the 761–1050 and ≤760 blocks. Keep `id="stage"` so nothing else needs renaming.

**Sticky rules.** No ancestor of `.pair-rail` may get `overflow: hidden/auto/scroll` or a transform. `html:has(dialog[open]) { overflow: hidden }` is fine (root scroller). Use `svh`, not `vh`, so mobile browser chrome does not resize the phone.

**Acceptance**
- 1440 × 900: header 71 px; phone 338 × 704 px at y 172–876, fully above the fold with its home indicator visible; "Selected work" at y ≈ 746.
- 1280 × 720: phone 252 × 524 px, y 167–691. 1920 × 1080: 375 × 780 px, y 175–955. 1024 × 768: 278 × 578 px, y 158–736.
- The phone stays pinned from the hero to the end of `.pair`, then scrolls away before the contact panel. It never overlaps the header or the contact panel.
- 390 × 844: hero, then the phone centred at 281 × 585 px, then the work list.
- `document.documentElement.scrollWidth === innerWidth` at 360, 390, 820, 1024, 1440 after load and after a resize. (The injected prototype showed a transient overflow twice, right after a viewport change, from the 436 px `.device` box before `fitPhone()` re-ran. The scratch build never did, across more than 30 viewport and language combinations. Keep the check; if it appears, call `fitPhone()` on `load` as well.)
- No green panel, no dotted texture, no rings, no launcher.

### M2. Hero: proof, a real primary action, live time

**Files:** `src/page.html`, `site/styles.css`, `site/app.js`. No new strings.

```html
<div class="intro">
  <p class="eyebrow hero-role">{{role}}</p>
  <h1>{{h1_a}} <em>{{h1_b}}</em></h1>
  <p class="lede">{{lede}}</p>

  <dl class="proof">
    <div><dt>{{award}}</dt><dd>{{proof_ssc}}</dd></div>
    <div><dt>{{award}}</dt><dd>{{proof_hack}}</dd></div>
    <div><dt>{{education}}</dt><dd>{{proof_academy}}</dd></div>
    <div><dt>App Store</dt><dd>{{proof_rating}}</dd></div>
  </dl>

  <div class="actions">
    <a class="btn btn-solid" href="mailto:{{email}}">{{btn_email}}<span class="btn-arrow" aria-hidden="true">→</span></a>
    <button class="text-link" type="button" data-print hidden>{{print_resume}}</button>
  </div>

  <p class="availability"><span>{{available_short}}</span><span>{{tz_val}}<b class="js-tk-time"></b></span></p>
  <a id="languageSuggestion" class="lang-suggestion" hidden></a>
  <p class="print-contact"> … unchanged … </p>
</div>
```

All four proof strings and both labels already exist in `i18n.json` in three languages and are unused today. H1 and lede are untouched (SEO).

```css
.pair .lede { max-width: 50ch; }
.proof { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0 clamp(14px, 1.6vw, 24px); max-width: 820px; margin: 26px 0 0; padding: 0; }
.proof div { padding-top: 11px; border-top: 1px solid var(--line); }
.proof dt { font: 700 10px/1.4 'Manrope', system-ui, sans-serif; letter-spacing: 0.13em; text-transform: uppercase; color: var(--muted); }
.proof dd { margin: 5px 0 0; font-size: 14px; line-height: 1.35; font-weight: 650; letter-spacing: -0.015em; text-wrap: balance; }
.availability b { font: 500 12px/1 var(--mono); font-variant-numeric: tabular-nums; color: var(--ink); }
.availability b:empty { display: none; }
@media (max-width: 1050px) { .proof { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 12px; } }
@media (max-width: 760px) { .proof { margin-top: 22px; } }
:lang(ru) .intro h1 { font-size: clamp(44px, 4.55vw, 68px); letter-spacing: -0.066em; }
@media (max-width: 760px) { :lang(ru) .intro h1 { font-size: clamp(38px, 10.4vw, 60px); } }
```

**JS (`app.js`).**
- `tick()` (line 163) already derives Tashkent hours and minutes for `#locTime`. Reuse them at the end of the function: ``const tk = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; document.querySelectorAll('.js-tk-time').forEach((el) => { el.textContent = tk; });``
- Replace the two `$('printResume')` lines with `document.querySelectorAll('[data-print]').forEach((b) => { b.hidden = false; b.addEventListener('click', () => window.print()); });` and give the existing Experience button `data-print` too.

**Acceptance**
- 1440 × 900, EN: H1 on two lines (y 159–331), lede on three, the four proof cells on one row, button row at about y 566, availability at about y 639. All of it above the fold next to the full phone.
- RU: the H1 is two lines at 1440 ("Мобильный разработчик / в Ташкенте.") and three at 360, with no horizontal overflow. UZ: two lines at 1440.
- 390 × 844: proof is a 2 × 2 grid at y 417–567; the email button (586–634) is above the fold.
- The time shows Tashkent time in 24 h form in every language, changes on the minute, and is empty (hidden) without JavaScript. The phone's lock clock is untouched: it shows the visitor's own time, 12-hour in English as on iOS, so a visitor in UTC+5 can see 11:56 on the phone and 23:56 in this line. They answer different questions; leave both.
- "Email me" opens a mail draft. "Print résumé" opens the print dialog and the one-page résumé still prints (M8).

### M3. Work index rows replace the cards

**Files:** `src/page.html`, `src/i18n.json` (4 new keys), `site/styles.css`.

One row per app. The pastel `a.project-art` blocks, the `.mock` images, the "View screens" links and `nav.project-index` go away. IDs `#apps`, `#magnit`, `#sawab`, `#camping` stay.

```html
<section class="apps section" id="apps" aria-labelledby="work-heading">
  <h2 id="work-heading">{{work_h}}</h2>
  <ol class="work">
    <li class="work-row" id="magnit" data-app="magnit">
      <span class="work-n" aria-hidden="true">01</span>
      <div class="work-body">
        <p class="work-kicker">{{magnit_kicker}}</p>
        <h3><a href="{{home}}work/magnit/"><img class="work-icon" src="/assets/ios/icon-magnit.webp" width="40" height="40" alt=""><span>Magnit</span></a></h3>
        <p class="purpose">{{magnit_purpose}}</p>
        <p class="case">{{magnit_case}}</p>
        <ul class="work-meta">
          <li>Flutter</li><li>iOS / Android</li><li class="is-proof">{{magnit_rating}}</li>
        </ul>
        <p class="work-links">
          <a class="study-link" href="{{home}}work/magnit/">{{magnit_link}} <span aria-hidden="true">→</span></a>
          <a href="https://apps.apple.com/app/id6739335893" rel="noopener">App Store</a>
          <a href="https://play.google.com/store/apps/details?id=uz.aigroup.magnit.android" rel="noopener">Google Play</a>
        </p>
      </div>
      <ul class="work-screens">
        <li><a href="/assets/screens/magnit-home.webp" data-screen="home" aria-controls="phone" aria-label="Magnit — {{shot_home}}"><img src="/assets/screens/magnit-home.webp" width="804" height="1748" alt="" loading="lazy" decoding="async"></a></li>
        <li><a href="/assets/screens/magnit-catalog.webp" data-screen="catalog" aria-controls="phone" aria-label="Magnit — {{shot_catalog}}"><img … ></a></li>
        <li><a href="/assets/screens/magnit-cart.webp" data-screen="cart" aria-controls="phone" aria-label="Magnit — {{shot_cart}}"><img … ></a></li>
      </ul>
    </li>
    … sawab, camping …
  </ol>
</section>
```

Per row:

| | Magnit | Sawab | Camping |
|---|--------|-------|---------|
| Kicker | `magnit_kicker` | `sawab_kicker` | `camping_kicker` |
| Chips | Flutter · iOS / Android · `{{magnit_rating}}` | Flutter · iOS / Android · `{{sawab_rating}}` | SwiftUI · iPhone / iPad · `{{ssc_rating}}` |
| Screens (`data-screen`) | home, catalog, cart | home, product, cart | home, category, topic |
| Links | `magnit_link`, App Store, Google Play | `sawab_link`, App Store, Google Play | `camping_link`, App Store |

Take the label key for each thumbnail from `APP_UI[app].screens[screen].label` in `app.js`, so the page and the caption use the same words. Keep the existing store URLs exactly.

The thumbnails are the same nine files the phone displays. They add no new assets, and once loaded they make the phone's screen changes instant.

```css
.work { list-style: none; margin: 0; padding: 0; }
.work-row { position: relative; display: grid; grid-template-columns: 2.75rem minmax(0, 1fr) auto; column-gap: clamp(14px, 1.8vw, 26px); align-items: start; padding-block: clamp(24px, 2.5vw, 36px); border-top: 1px solid var(--line); scroll-margin-top: calc(var(--header-h) + 16px); }
.work-row::before { content: ''; position: absolute; inset: -1px 0 auto; height: 2px; background: var(--clay); transform: scaleX(0); transform-origin: 0 50%; transition: transform var(--spring-ms) var(--spring); }
.work-row[data-active]::before { transform: scaleX(1); }
.work-n { padding-top: 5px; font: 500 13px/1 var(--mono); font-variant-numeric: tabular-nums; color: var(--muted); transition: color 200ms; }
.work-row[data-active] .work-n { color: var(--clay); }
.work-kicker { margin: 0 0 8px; font: italic 400 18px/1.15 var(--serif); letter-spacing: -0.01em; color: var(--clay); }
.work-row h3 { margin: 0 0 10px; font-size: clamp(30px, 3vw, 44px); line-height: 1.05; letter-spacing: -0.055em; font-weight: 700; }
.work-row h3 a { display: inline-flex; align-items: center; gap: 14px; text-decoration: none; }
.work-row h3 a:hover span { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.14em; }
.work-icon { flex: none; width: 40px; height: 40px; border-radius: 10px; }
.work-row .purpose { max-width: 30ch; }
.work-row .case { max-width: 52ch; margin: 10px 0 14px; }
.work-meta { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 8px; padding: 0; list-style: none; }
.work-meta li { padding: 6px 10px; border-radius: 999px; box-shadow: inset 0 0 0 1px var(--line); color: var(--muted); font-size: 12px; line-height: 1; font-weight: 650; }
.work-meta .is-proof { color: var(--ink); }
.work-links { display: flex; align-items: center; flex-wrap: wrap; gap: 2px 18px; margin: 2px 0 0; }
.work-links a { display: inline-flex; align-items: center; gap: 5px; min-height: 44px; color: var(--muted); font-weight: 600; font-size: 13px; }
.work-links a:hover, .work-links .study-link { color: var(--ink); }
.work-links .study-link { font-weight: 800; }
.work-screens { display: flex; gap: 8px; margin: 4px 0 0; padding: 0; list-style: none; }
.work-screens a { display: block; width: clamp(60px, 5.4vw, 78px); aspect-ratio: 402 / 874; border-radius: 12px; overflow: hidden; background: var(--surface); box-shadow: 0 0 0 1px var(--line); transition: transform 260ms var(--ease), box-shadow 200ms; }
.work-screens img { display: block; width: 100%; height: 100%; object-fit: cover; }
@media (hover: hover) { .work-screens a:hover { transform: translateY(-3px); } }
.work-screens a[aria-current="true"] { box-shadow: 0 0 0 2px var(--clay), 0 8px 18px -10px #0006; }

@media (max-width: 760px) {
  .work-row { grid-template-columns: 2.1rem minmax(0, 1fr); row-gap: 16px; }
  .work-row h3 { font-size: 34px; }
  .work-screens { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
  .work-screens a { width: auto; border-radius: 14px; cursor: zoom-in; }
}
```

Delete the `.app-cards`, `.app-card`, `.project-art`, `.art-*`, `.mock`, `.case-icon`, `.project-copy`, `.project-links`, `.project-index`, `.screen-link`, `.featured` rules. Keep `.purpose` and `.case`. The `.art-*` gradients are also used by `.study-art` today; M7 removes that use.

**Acceptance**
- Three rows, numbered 01–03, each about 365–390 px tall at 1440 and about 640–670 px at 390.
- One accent colour. No pastel blocks, no tilted mock-ups, no coloured index dots.
- Each row has exactly one emphasised link (the case study). Store links are quiet.
- Thumbnails show the real screens upright, three per row. With JavaScript off they open the image.
- Every link target is at least 44 px tall; thumbnails are at least 60 × 130 px.

### M4. Pair controller and quiet mode

**File:** `site/app.js`. About 120 lines, plus eight one-line guards.

**4a. Quiet mode.** Page-driven changes must not move focus, send analytics, show the first-run hint or open the mobile sheet. The prototype confirmed the risk: after a scripted run `document.activeElement` was a hot zone inside the phone.

Add near `track`:

```js
// Phone changes made by the page (pair, demo): no focus moves, no analytics, no hint, no sheet.
let quiet = 0;
const quietly = (fn) => { quiet++; try { return fn(); } finally { quiet--; } };
```

Then guard these call sites (line numbers from the current file):

| Function | Line | Change |
|----------|------|--------|
| `unlock()` | 261 | `if (!quiet) track('phone_unlock');` |
| `launch()` | 662 | prefix the `phoneOpener = trigger` condition with `!quiet &&` |
| `launch()` | 680 | `if (!quiet) layer.querySelector('button, a')?.focus(…)` |
| `openSys()` | 692, 694 | `if (!quiet) track(…)`; `if (isNarrow() && !quiet) { openSheetSys(id); return; }` |
| `openApp()` | 703, 704, 711 | `if (!quiet) track(…)`; `if (isNarrow() && !quiet) { … }`; `if (!hinted && !quiet) { … }` |
| `showScreen()` | 745, 753 | both `.focus()` calls only `if (!quiet)` |
| `popScreen()` | 762 | `.focus()` only `if (!quiet)` |
| `goHome()` | 845 | the `.focus()` line only `if (!quiet)` |

**4b. The controller.** Add after the launcher section.

```js
// ---------- Pair: the page and the phone show the same thing ----------
const pairCaption = $('pairCaption');
const rows = [...document.querySelectorAll('.work-row')];
const followTargets = [...rows, $('experience')].filter((el) => el && el.closest('.pair'));
const wide = window.matchMedia('(min-width: 1051px)');
const P = { demo: false, token: 0, hover: false, line: null };   // line = what the reading line last pointed at
const topScreen = () => (nav.stack.length ? nav.stack[nav.stack.length - 1].screen : null);
const inApp = () => Boolean(current && current.layer === els.app);
function stopDemo() {}                                   // replaced by S1

function syncPair() {                                    // phone -> page
  const id = inApp() ? nav.app : null;
  const scr = id ? topScreen() : null;
  rows.forEach((row) => {
    row.toggleAttribute('data-active', row.dataset.app === id);
    row.querySelectorAll('[data-screen]').forEach((a) => {
      if (row.dataset.app === id && a.dataset.screen === scr) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  });
  pairCaption.textContent = id ? `${NAMES[id]} — ${T(APP_UI[id].screens[scr].label)}` : current ? NAMES[current.id] : T('phone_label');
}
new MutationObserver(syncPair).observe(els.appStack, { childList: true });
new MutationObserver(syncPair).observe(els.screen, { attributes: true, attributeFilter: ['class'] });

function showInPhone(appId, screen) {                    // page -> phone
  const i = APPS.findIndex((a) => a.id === appId);
  quietly(() => {
    unlock();
    if (!(inApp() && nav.app === appId)) { openApp(APPS[i], i, null, screen); return; }
    if (!screen || topScreen() === screen) return;
    const at = nav.stack.findIndex((s) => s.screen === screen);
    if (at >= 0 && at === nav.stack.length - 2) popScreen();
    else if (at >= 0) showScreen(screen, 'tab');
    else showScreen(screen, nav.stack[nav.stack.length - 1].el.querySelector(`[data-act="push:${screen}"]`) ? 'push' : 'tab');
  });
  syncPair();
}

// The row under the reading line drives the phone. The page only listens to scroll; it never controls it.
// Pointing counts only once the pointer has travelled 12 px since the page last scrolled, so rows that
// slide under a resting pointer do not fight the reading line.
const ptr = { x: 0, y: 0, ax: 0, ay: 0, seen: false };
addEventListener('pointermove', (e) => {
  if (!ptr.seen) { ptr.seen = true; ptr.ax = e.clientX; ptr.ay = e.clientY; }
  ptr.x = e.clientX; ptr.y = e.clientY;
}, { capture: true, passive: true });
const pointing = () => Math.hypot(ptr.x - ptr.ax, ptr.y - ptr.ay) > 12;

let followRaf = 0;
function follow() {
  followRaf = 0;
  if (!wide.matches) return;
  if (P.demo) { if (scrollY > 140) stopDemo(); else return; }
  if (P.hover || $('phone').querySelector(':focus-visible')) return;      // someone is using the phone
  const y = innerHeight * 0.42;
  const started = followTargets.filter((el) => el.getBoundingClientRect().top <= y);
  const target = started[started.length - 1];                             // the last row the line has reached; gaps between sections keep it
  const id = target ? target.dataset.app || 'experience' : null;
  if (id === P.line) return;                                              // act only when the line reaches another row
  P.line = id;
  if (id === 'experience') { quietly(() => { unlock(); openSys('experience'); }); syncPair(); }
  else if (id) showInPhone(id);
  else if (current && !els.screen.classList.contains('locked')) { quietly(goHome); syncPair(); }
}
addEventListener('scroll', () => {
  ptr.ax = ptr.x; ptr.ay = ptr.y;
  if (!followRaf) followRaf = requestAnimationFrame(follow);
}, { passive: true });
addEventListener('load', () => { if (scrollY > 140) follow(); });   // deep links and restored scroll

let intent = 0;
let intentRow = null;
rows.forEach((row) => {
  const id = row.dataset.app;
  const drive = (screen) => { stopDemo(); showInPhone(id, screen); };
  row.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !wide.matches || intentRow === row || !pointing()) return;
    if (inApp() && nav.app === id) return;
    clearTimeout(intent);
    intentRow = row;
    intent = setTimeout(() => { intentRow = null; drive(); }, 140);
  });
  row.addEventListener('pointerleave', () => { if (intentRow === row) { clearTimeout(intent); intentRow = null; } });
  row.addEventListener('focusin', (e) => {
    if (!wide.matches || e.target.matches('[data-screen]:not(:focus-visible)')) return;   // a mouse click on a thumbnail is handled by its click
    drive();
  });
  row.querySelectorAll('[data-screen]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;          // modified clicks open the image
    if (!wide.matches && !gallery.showModal) return;
    e.preventDefault();
    if (wide.matches) drive(a.dataset.screen);
    else { stopDemo(); openGallery(SHOTS.find((s) => s.app === id && s.screen === a.dataset.screen)); }
  }));
});
$('phone').addEventListener('pointerenter', () => { P.hover = true; });
$('phone').addEventListener('pointerleave', () => { P.hover = false; });
syncPair();
```

Notes
- `openApp(app, index, fromEl, screen)` already accepts a start screen, and `popScreen()` already falls back to the app's first screen when the stack has one entry, so a thumbnail can open a deep screen directly.
- Above the first row (the hero and the section heading) a locked phone stays locked and an open app goes home. Between sections and below the last one the phone keeps what it shows, so the 56 px gap before Experience never flashes the home screen and nothing animates while the rail scrolls away.
- Under reduced motion the same code runs; the existing `duration()` helper makes every phone transition instant.
- Remove `showInfo()` and its five call sites (lines 214–233, 702, 848, 864, 899) and the six `els` entries it used (`kicker`, `title`, `what`, `did`, `result`, `stores`). The panel is gone and the function throws without its elements.

**Acceptance**
- Desktop: scrolling from the top, the phone opens Magnit, then Sawab, then Camping, then its Experience app as each crosses 42 % of the viewport height (measured at 1440 × 900: Magnit from scroll 440, Sawab from 805, Camping from 1195, Experience from 1615). It still shows Experience at the bottom of the page. Scrolling back up runs the same sequence in reverse and returns the phone to its home screen above the first row.
- Moving the mouse onto a row and resting for 140 ms, or tabbing into the row, opens its app. Clicking a thumbnail opens that exact screen with the phone's normal push or tab behaviour (all nine checked).
- Rows that slide under a resting pointer while the page scrolls do **not** take over: with the pointer parked on the Magnit row and the reading line in Sawab, the phone shows Sawab. A 4 px jiggle changes nothing; a 40 px move onto Magnit switches to Magnit; a further small scroll does not flip it back; the phone changes again when the reading line reaches Camping.
- Tapping inside the phone marks the matching row with the clay bar, rings the matching thumbnail (`aria-current="true"`) and updates the caption, for example "Sawab — Surprise box".
- With the pointer over the phone, or keyboard focus (`:focus-visible`) inside it, scrolling does not change what the phone shows.
- After any page-driven change, `document.activeElement` is unchanged, the viewport has not scrolled, no `app_open` or `phone_unlock` event was sent, and the hot-zone hint did not flash.
- ≤ 1050 px: scrolling never changes the phone. A thumbnail opens the gallery dialog on that screenshot.

### M5. Lock screen: three app notifications

**Files:** `src/page.html`, `site/styles.css`, `site/app.js`. No new strings (reuses `*_purpose`).

The lock screen is the first paint of the phone and the resting state for reduced-motion visitors, so it should say what is inside. Replace the single `.notif` with a stack. The stack is anchored where the old notification ended (old box: `top: 678px`, `min-height: 70px`, so `bottom: 126px`).

```html
<div class="lock" id="lock" role="button" tabindex="0" aria-label="{{unlock_label}}" aria-describedby="lockNotifs">
  … status bar, grabber, date, time unchanged …
  <div class="notifs" id="lockNotifs">
    <div class="notif" data-app="magnit"><img class="notif-icon" src="/assets/ios/icon-magnit.webp" alt=""><div class="notif-body"><div class="notif-head"><b>Magnit</b></div><div class="notif-text">{{magnit_purpose}}</div></div></div>
    <div class="notif" data-app="sawab"><img class="notif-icon" src="/assets/ios/icon-sawab.webp" alt=""><div class="notif-body"><div class="notif-head"><b>Sawab</b></div><div class="notif-text">{{sawab_purpose}}</div></div></div>
    <div class="notif" data-app="camping"><img class="notif-icon" src="/assets/ios/icon-camping.webp" alt=""><div class="notif-body"><div class="notif-head"><b>Camping</b></div><div class="notif-text">{{camping_purpose}}</div></div></div>
    <div class="notif"> … the existing Messages notification ({{brand}}, {{lock_now}}, {{lock_msg}}) … </div>
  </div>
</div>
```

```css
.notifs { position: absolute; left: 11.333px; bottom: 126px; width: 379.333px; display: flex; flex-direction: column; gap: 8px; }
.notifs .notif { position: relative; left: auto; top: auto; width: auto; min-height: 0; padding-top: 13px; padding-bottom: 14px; }
.notifs .notif-icon { top: 50%; transform: translateY(-50%); border-radius: 9px; }
.notifs .notif[data-app] { cursor: pointer; }
.notifs .notif[data-app] .notif-text { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
```

**Deep link.** The lock is one `role="button"` that captures the pointer, so the notifications cannot be separate controls (nested interactive content, and `click` is retargeted to the capturing element). Extend the existing `pointerup` handler instead:

```js
if (dy > 40 || Math.abs(dy) < 6) {
  const note = Math.abs(dy) < 6 ? document.elementFromPoint(e.clientX, e.clientY)?.closest('.notif[data-app]') : null;
  unlock();
  if (note) setTimeout(() => openAny(note.dataset.app), duration(420));   // after the lock has slid away
}
```

Keyboard and screen-reader users unlock with Enter or Space as today and choose the app on the home screen; `aria-describedby` reads the notifications as the button's description.

**Acceptance**
- Locked phone shows four notifications bottom-aligned above the home indicator: Magnit, Sawab, Camping (icon, name, purpose in at most two lines), then the greeting. Measured: fits in EN, RU and UZ with clear space under the clock.
- Dark appearance uses the existing `notif_dark.webp` material without changes.
- Tapping an app notification unlocks and opens that app (in the phone on wide screens, in the sheet on narrow ones). Tapping elsewhere or swiping up just unlocks.
- The greeting notification is not clamped (Russian needs three lines).

### M6. One theme for the page and the phone

**Files:** `src/search-head.html`, `src/header.html`, `src/page.html`, `src/project.html`, `site/styles.css`, `site/site.js` (new), `site/app.js`, `tools/build_i18n.py`.

**6a. No-flash bootstrap.** In `src/search-head.html`, directly after the `theme-color` meta. The site sends no Content-Security-Policy header, so an inline script is allowed. It reads the key the phone already writes (`phone.theme`, raw string).

```html
<script>(function(d){var t;try{t=localStorage.getItem('phone.theme')}catch(e){}if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.dataset.scheme=t;if(t==='dark'){var m=document.querySelector('meta[name="theme-color"]');if(m)m.content='#0f1512'}})(document.documentElement)</script>
```

**6b. Toggle.** In `src/header.html`, wrap the language switch and the new button in one group. No new string: the accessible name is the existing `dark_mode`, the state is `aria-pressed`.

```html
<div class="top-tools">
  <nav class="langs" aria-label="…"> … unchanged … </nav>
  <button class="theme-toggle" id="themeToggle" type="button" aria-pressed="false" aria-label="{{dark_mode}}" hidden>
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 2.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor"/></svg>
  </button>
</div>
```

```css
.top-tools { display: flex; align-items: center; gap: 4px; }
.theme-toggle { display: grid; place-items: center; width: 44px; height: 44px; margin-right: -12px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--ink); cursor: pointer; }
.theme-toggle:hover { background: var(--surface); }
.theme-toggle svg { transition: transform var(--spring-ms) var(--spring); }
.theme-toggle[aria-pressed="true"] svg { transform: rotate(180deg); }
```

On phones the first header row is already full: at 360 px the name and the language switch leave no room, and a third item wraps the header onto three rows (measured: 162 px instead of 112). So at ≤ 760 px the toggle sits at the right end of the navigation row instead. Leave the existing `.langs { order: 1 }` as it is and add to that block:

```css
@media (max-width: 760px) {
  .top { position: relative; }
  .top-tools { display: contents; }
  .main-nav { padding-right: 48px; }
  .theme-toggle { position: absolute; right: -12px; bottom: 12px; height: 33px; margin: 0; }   /* centred on the link text */
}
```

**6c. `site/site.js`** (new, shared by both templates, `defer`, placed **before** `app.js`; add `'site.js'` to the `assets` list in `tools/build_i18n.py` line 151 so the version hash covers it).

```js
(() => {
  const root = document.documentElement;
  const KEY = 'phone.theme';
  const media = matchMedia('(prefers-color-scheme: dark)');
  const stored = () => { try { return localStorage.getItem(KEY); } catch (_) { return null; } };
  const meta = document.querySelector('meta[name="theme-color"]');
  const btn = document.getElementById('themeToggle');
  function apply(t) {
    root.dataset.scheme = t;
    if (meta) meta.content = t === 'dark' ? '#0f1512' : '#f8f7f2';
    if (btn) btn.setAttribute('aria-pressed', String(t === 'dark'));
    document.dispatchEvent(new CustomEvent('schemechange', { detail: t }));
  }
  window.setScheme = (t) => { try { localStorage.setItem(KEY, t); } catch (_) { /* private mode */ } apply(t); };
  if (btn) { btn.hidden = false; btn.addEventListener('click', () => window.setScheme(root.dataset.scheme === 'dark' ? 'light' : 'dark')); }
  media.addEventListener('change', (e) => { if (!stored()) apply(e.matches ? 'dark' : 'light'); });
  addEventListener('storage', (e) => { if (e.key === KEY && e.newValue) apply(e.newValue); });
  apply(root.dataset.scheme || (media.matches ? 'dark' : 'light'));
})();
```

**6d. `app.js`.**
- Line 141: `theme: document.documentElement.dataset.scheme || store.get('theme', 'light')`.
- After `applyPrefs()` is defined:

```js
document.addEventListener('schemechange', (e) => {
  if (state.theme === e.detail) return;
  state.theme = e.detail;
  applyPrefs();
  [els.sysBody, els.sheetSys].forEach((c) => { if (c.dataset.app === 'settings' && !c.hidden) renderSys(c, 'settings'); });
});
```

- In `onSysChange` replace the `store.set('theme', …)` line with `if (window.setScheme) window.setScheme(state.theme); else store.set('theme', state.theme);` and leave it **after** `state.theme = …` so the listener above returns early and the switch keeps its 240 ms animation.

**6e. Tokenise.** Outside the phone block (roughly lines 98–385, leave those alone) replace literal colours:

| Rule | From | To |
|------|------|----|
| `:focus-visible` | `#14749d` | `var(--focus)` |
| `.skip:focus` | `white` on `var(--ink)` | `var(--on-solid)` on `var(--solid)`; also `z-index: 40` |
| `.monogram`, `.btn-solid`, `.langs [aria-current="page"]` | `var(--ink)` with `#fff` / `#f7f2d8` | `var(--solid)` with `var(--on-solid)` |
| `.btn-solid:hover` | `#334a3b` | `var(--solid-hover)` |
| `.btn-arrow` | `#ffffff21` | `color-mix(in srgb, var(--on-solid) 13%, transparent)` |
| `.btn-outline` border, hover, arrow | `#adb7a9`, `#e9ece2`, `#dde3d6` | `color-mix(in srgb, var(--ink) 35%, var(--paper))`, `var(--surface)`, `var(--line)` |
| `.langs` background, link hover | `#eeefe7`, `#e0e4d7` | `var(--surface)`, `color-mix(in srgb, var(--surface) 85%, var(--ink))` |
| availability dot and divider | `#4c7e58`, `#bcc3b8` | `var(--ok)`, `var(--line)` |
| `.contact-panel` | `#21382b`, `#faf9ed`, `#d4dfd0`, `#c3d0aa` | `var(--panel)`, `var(--on-panel)`, `var(--on-panel-sub)`, `var(--on-panel-eyebrow)`; add `box-shadow: inset 0 0 0 1px var(--panel-edge)` |
| `.study-frames a`, `.gallery-view` | `#e6e9df`, `#dfe5d9` | `var(--surface)` |
| `.gallery` border, `.sheet` background | `#d2d8c9`, `#fff` | `var(--line)`, `var(--paper)` |

Then search the non-phone rules for any remaining `#` colour and judge each.

**Acceptance**
- First visit follows the system setting. Loading in dark shows no light flash of the page.
- The header toggle switches page and phone together. Phone › Settings › Dark Mode switches page and phone together, and the switch animates. The header button's `aria-pressed` always matches.
- The choice survives reloads, applies on case-study pages and in other open tabs, and is the same value in all three languages.
- Dark page: paper `#0f1512`, ink `#edf0e6`, clay `#e39a78`; the phone bezel stays visible against the page (faint rim from M1); the contact panel is distinguishable from the page; ratios as in 4.1.
- The browser UI colour (`theme-color`) follows.
- ≤ 760 px: the toggle is at the right end of the navigation row and the header is still two rows (110 px at 360, 375 and 390 px in all three languages; 112 px at 430 and 760 px).
- Printing from dark mode still gives a white résumé (M8).
- Known and accepted: the phone screen itself reads its theme when `app.js` runs, so on a slow connection a dark-mode visitor may see the light lock wallpaper for a moment.

### M7. Case-study page

**Files:** `src/project.html`, `src/projects.json`, `src/i18n.json`, `tools/build_i18n.py` (`project_values()`), `site/styles.css`.

This builds the facts block the earlier report recommended and adds the parts it did not cover. Structure, top to bottom: breadcrumb (with the author link moved to its right end) → intro with facts and store buttons beside an upright device → story → screens → next project → contact.

```html
<nav class="study-crumb" aria-label="{{breadcrumb}}"> … existing items … <a class="study-author" rel="author" href="{{home}}#about">{{brand}}</a></nav>
<article>
  <header class="study-intro">
    <div>
      <p class="work-kicker">{{kicker}}</p>
      <h1>{{heading}}</h1>
      <p class="lede">{{intro}}</p>
      <dl class="study-facts">{{facts}}</dl>
      <p class="study-actions">{{stores}}</p>
    </div>
    <div class="study-device"><img src="/assets/screens/{{slug}}-{{cover}}.webp" alt="{{cover_alt}}" width="804" height="1748" fetchpriority="high"></div>
  </header>
  <section class="study-story"> … unchanged … </section>
  <section aria-labelledby="screens-heading" class="study-screens"> … unchanged … </section>
</article>
<nav class="study-more" aria-label="{{other_projects}}">
  <a class="study-next" href="{{home}}work/{{next_slug}}/">
    <small>{{next_project}}</small>
    <img src="/assets/ios/icon-{{next_slug}}.webp" width="56" height="56" alt="">
    <span><b>{{next_name}}</b><span class="study-next-purpose">{{next_purpose}}</span></span>
    <span class="btn-arrow" aria-hidden="true">→</span>
  </a>
  <p class="study-all">{{related}}<a href="{{home}}#apps">{{all_work}}</a></p>
</nav>
<section class="contact" aria-labelledby="study-contact-h">
  <div class="contact-panel">
    <div><p class="eyebrow">{{nav_contact}}</p><h2 id="study-contact-h">{{contact_h}}</h2><p>{{contact_intro}}</p>
      <div class="contact-social"> … same LinkedIn and GitHub links as the home page … </div></div>
    <div class="contact-actions"><a class="contact-email" href="mailto:{{email}}">{{email}} <span aria-hidden="true">↗</span></a></div>
  </div>
</section>
```

**Build values to add in `project_values()`**

- `kicker`: the project's `<slug>_kicker` string, in the same serif italic as on the home page. It replaces the stack and platform eyebrow, which the facts now carry; printing both repeated the same words 300 px apart.
- `facts`: four `<div><dt>…</dt><dd>…</dd></div>` pairs.

| | Label | Value |
|---|-------|-------|
| 1 | `fact_role` | per project and language, new field `role` in `projects.json` |
| 2 | `fact_platforms` | existing `platforms` |
| 3 | `built_with` (existing key) | existing `stack` |
| 4 Magnit | `App Store` | `magnit_rating` (existing key) |
| 4 Sawab | `fact_release` | new field `release` in `projects.json` |
| 4 Camping | `award` (existing key) | `ssc_rating` (existing key) |

- `stores`: the first store as `<a class="btn btn-solid" rel="noopener">App Store<span class="btn-arrow" aria-hidden="true">↗</span></a>`, the second as `<a class="text-link" rel="noopener">Google Play ↗</a>`. Text buttons, not official badges.
- `next_slug`, `next_name`, `next_purpose`: the following project in `projects.json` order, wrapping round (Magnit → Sawab → Camping → Magnit). The purpose is the existing `<slug>_purpose` string.
- `related`: now only the one remaining project.

**CSS**

```css
.study-crumb .study-author { margin-left: auto; margin-top: 0; }
.study-intro { grid-template-columns: minmax(0, 1.3fr) minmax(0, .7fr); align-items: start; gap: clamp(24px, 5vw, 80px); padding-block: 26px clamp(36px, 5vw, 64px); }
.study-intro h1 { margin: 14px 0 18px; font-size: clamp(38px, 4.6vw, 68px); }
.study-intro .lede { max-width: 56ch; }
.study-intro .work-kicker { margin: 0; font-size: 20px; }
/* Static device: the real bezel as background, the screenshot on top of it. */
.study-device { position: relative; width: min(100%, 300px); aspect-ratio: 436 / 908; margin-inline: auto; background: url(/assets/ios/bezel.svg) center / 100% 100% no-repeat; filter: drop-shadow(0 28px 30px rgba(23, 43, 35, .2)); }
.study-device img { position: absolute; left: 3.9%; top: 1.87%; width: 92.2%; height: 96.26%; border-radius: 16% / 7.4%; object-fit: cover; }
.study-device::after { content: ''; position: absolute; left: 35.63%; top: 3.41%; width: 28.75%; height: 4.04%; border-radius: 999px; background: #000; }   /* Dynamic Island, same geometry as the live phone */
:root[data-scheme="dark"] .study-device { filter: drop-shadow(0 30px 40px rgba(0, 0, 0, .5)) drop-shadow(0 0 1px rgba(255, 255, 255, .35)); }
.study-facts { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0 clamp(14px, 1.6vw, 24px); margin: 30px 0 0; }
.study-facts > div { padding-top: 12px; border-top: 1px solid var(--line); }
.study-facts dt { font: 700 10px/1.4 'Manrope', system-ui, sans-serif; letter-spacing: .13em; text-transform: uppercase; color: var(--muted); }
.study-facts dd { margin: 4px 0 0; font-size: 14px; line-height: 1.35; font-weight: 650; }
.study-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 22px; margin: 26px 0 0; }
.study-story p:first-child { font-size: clamp(18px, 1.5vw, 21px); line-height: 1.55; }
.study-story p + p { color: var(--muted); }
.study-frames { counter-reset: frame; gap: clamp(12px, 2.4vw, 36px); }
.study-frames a { background: var(--surface); cursor: zoom-in; transition: transform 260ms var(--ease); }
@media (hover: hover) { .study-frames a:hover { transform: translateY(-4px); } }
.study-frames figcaption { display: grid; grid-template-columns: 2.2rem minmax(0, 1fr); margin-top: 12px; }
.study-frames figcaption::before { counter-increment: frame; content: counter(frame, decimal-leading-zero); font: 500 12px/1.7 var(--mono); color: var(--clay); }
.study-more { display: block; border-top: 0; padding-top: 0; }
.study-next { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 6px 20px; padding: clamp(22px, 3vw, 36px) 0; border-block: 1px solid var(--line); text-decoration: none; }
.study-next small { grid-column: 1 / -1; font: 700 10px/1.4 'Manrope', system-ui, sans-serif; letter-spacing: .13em; text-transform: uppercase; color: var(--muted); }
.study-next img { width: 56px; height: 56px; border-radius: 13px; }
.study-next b { display: block; font-size: clamp(28px, 3.4vw, 48px); line-height: 1.1; font-weight: 650; letter-spacing: -.055em; }
.study-next-purpose { display: block; margin-top: 4px; color: var(--muted); font-size: 15px; }
.study-next .btn-arrow { width: 48px; height: 48px; background: var(--solid); color: var(--on-solid); font-size: 22px; }
.study-next:hover .btn-arrow { transform: translateX(4px); }
.study-all { display: flex; flex-wrap: wrap; gap: 6px 22px; margin: 0; padding-top: 16px; font-size: 14px; font-weight: 650; }
.study .contact { padding-top: clamp(36px, 5vw, 64px); }
@media (min-width: 701px) { .study-story { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); } }
@media (max-width: 700px) {
  .study-intro { grid-template-columns: minmax(0, 1fr); }
  .study-device { width: min(58vw, 230px); }
  .study-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 14px; }
  .study-frames { grid-template-columns: repeat(3, 78%); gap: 12px; margin-inline: calc(-1 * var(--gutter)); padding-inline: var(--gutter); overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
  .study-frames figure { max-width: none; scroll-snap-align: center; }
  .study-next img { width: 44px; height: 44px; }
}
```

Geometry of the device: the screen is 402 × 874 inside a 436 × 908 bezel at offset 17, 17, which gives the four percentages; the island is the live phone's 125.3 × 36.7 pt pill at 138.3, 14 in the same terms. `bezel.svg` has an opaque black screen area, so the image must sit **above** it (a first attempt with the bezel as an overlay rendered a black screen). The elliptical radius `16% / 7.4%` hides inside the black inner bezel; checked at 3× zoom, the corner band is even.

Delete `.study-art` and its `img` rule, and the three `.art-*` gradients if nothing else uses them.

**Acceptance**
- 1440 × 900: kicker, H1, lede, four facts and the store buttons are above the fold beside a 300 × 625 px upright device showing the cover screenshot inside the real bezel, with its Dynamic Island (measured on the Magnit page with the compact header: H1 at y 178–316, facts at 456, buttons at 532–580, device at 141–766; page height 2724 px against 2163 today, the extra being the next-project link and the contact panel).
- Facts read in under five seconds: role, platforms, stack, and one outcome (rating, first release or award).
- The page ends with a large next-project link and then the contact panel. The email link works.
- 390 px: one column; facts 2 × 2; screens are a horizontal snap strip with the second screen peeking; total height drops from about 3600 px to 3159 px on the Magnit page even with the contact panel added.
- Titles, descriptions, canonical URLs, `hreflang` and JSON-LD are byte-identical to the current build. The author link is still present with `rel="author"`.
- Dark theme works with no extra rules beyond the ones above.

### M8. Housekeeping forced by M1–M7

| Where | What |
|-------|------|
| `site/analytics.js` line 34–35 | Store-click attribution reads `.app-card` and `#infoTitle`, both gone. Replace with the snippet below the table |
| `site/analytics.js` `section_view` | Observes `#about, #apps, #experience, #contact`. Keep all four IDs |
| `src/page.html` `<noscript>` | Replace with `<style>.pair { display: block; } .pair-rail, .theme-toggle { display: none; }</style>` |
| `src/page.html`, `src/project.html` | Add `<script src="/site.js?v={{v}}" defer></script>` before `app.js` (home) and as the only extra script on case studies |
| `styles.css` print block | See below |
| `app.js` | Remove `showInfo` (M4). `updateLauncher` and the `[data-launch]` listeners become no-ops with no launcher; delete them or leave them |
| `i18n.json` | Keys that lose their last use: `try_app`, `preview_notes`, `stage_note`, `kicker_app`, `dt_what`, `dt_did`, `dt_result`, `view_work`, `get_in_touch`, `view_screens`, `apps_h`. Grep `app.js` before deleting any (N3). Leaving them is harmless |

**Analytics attribution** (home rows and case-study pages):

```js
const row = a.closest('.work-row');
const crumb = document.querySelector('.study-crumb [aria-current="page"]');
const app = ((row ? row.querySelector('h3') : crumb)?.textContent || '').trim();
```

**Print stylesheet.** Replace the whole existing block (`@page` and `@media print`, lines 556–582) with this one, and keep it **last** in `styles.css`: every new screen rule in this spec must sit above it, or equal-specificity screen rules will win in print.

```css
@page { margin: 13mm 16mm; }
@media print {
  :root, :root[data-scheme="dark"] { color-scheme: light; --ink: #151a16; --muted: #333a34; --paper: white; --line: #cbd0c8; --clay: #93462f; --surface: white; }
  html, body { background: white; overflow: visible; font-size: 10pt; line-height: 1.35; }
  .wrap { width: auto; margin: 0; }
  .top { display: block; position: static; padding: 0 0 5pt; border: 0; box-shadow: none; clip-path: none; }
  .brand { font-size: 23pt; }
  .monogram, .top-right, .pair-rail, .intro h1, .intro .lede, .proof, .actions, .lang-suggestion, .js-tk-time, .work-n, .work-kicker, .work-icon, .work-screens, .work-links, .btn, .skip, .foot, .contact, dialog { display: none !important; }
  .pair, .pair > .hero, .intro, .work, .work-row, .pair .experience-intro { display: block; padding: 0; margin: 0; border: 0; box-shadow: none; background: white; }
  .pair > .apps, .pair > .experience { display: block; padding: 12pt 0 0; margin: 0; border: 0; }
  .hero-role { font-size: 12pt; letter-spacing: 0; text-transform: none; }
  .hero-role::before, .availability span::before { display: none; }
  .availability, .print-contact { display: block; margin: 4pt 0; font-size: 10pt; }
  .availability span + span { margin-left: 6pt; }
  .print-contact a { text-decoration: none; }
  .pair .section h2, .sub-h { font-size: 16pt; letter-spacing: -0.03em; margin: 0 0 5pt; }
  .work-row, .timeline li { break-inside: avoid; }
  .work-row { padding: 5pt 0; }
  .work-row::before { display: none; }
  /* name on the left, stack and proof on the same line at the right, then purpose and case full width */
  .work-body { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 12pt; align-items: baseline; }
  .work-body > * { grid-column: 1 / -1; }
  .work-body > h3 { grid-column: 1; grid-row: 1; }
  .work-body > .work-meta { grid-column: 2; grid-row: 1; display: block; margin: 0; font-size: 9pt; }
  .work-meta li { display: inline; padding: 0; box-shadow: none; color: inherit; font-size: inherit; }
  .work-meta li + li::before { content: ' · '; }
  .work-row h3, .timeline b { margin: 0; font-size: 12pt; letter-spacing: 0; }
  .work-row h3 a { display: inline; }
  .work-row .purpose, .work-row .case, .pair .experience-intro p, .timeline div > span { max-width: none; margin: 2pt 0 0; font-size: 10pt; line-height: 1.34; letter-spacing: 0; }
  .pair .experience-intro p { margin: 3pt 0 5pt; }
  .tech { display: block; margin: 0 0 5pt; font-size: 10pt; }
  .tech span { font-size: inherit; }
  .tech span::after { content: ': '; }
  .tech ul, .tech li { display: inline; margin: 0; padding: 0; box-shadow: none; color: inherit; font-size: inherit; }
  .tech li + li::before { content: ' · '; }
  .timeline li { display: grid; grid-template-columns: 90pt 1fr; gap: 6pt; padding: 4pt 0; }
  .timeline .when { padding: 0; font-size: 9pt; }
  .sub-h { margin-top: 8pt; }
  /* Case studies: title, facts, story and the three screens on one page. The cover device repeats one of the three screens, so it is dropped. */
  .study-crumb, .study-device, .study-actions, .study-more { display: none; }
  .study-intro { display: block; padding: 6pt 0 10pt; }
  .study-intro h1 { margin: 0 0 6pt; font-size: 22pt; letter-spacing: -0.03em; }
  .study-intro .lede { max-width: none; margin: 0; font-size: 11pt; line-height: 1.4; }
  .study-facts { margin-top: 10pt; }
  .study-facts > div { padding-top: 5pt; }
  .study-facts dt { font-size: 7.5pt; }
  .study-facts dd { margin-top: 2pt; font-size: 10pt; }
  .study-story, .study-screens { padding-block: 10pt; }
  .study h2 { font-size: 15pt; letter-spacing: -0.03em; }
  .study-story { grid-template-columns: 150pt minmax(0, 1fr); gap: 16pt; }
  .study-story p, .study-story p:first-child { max-width: none; font-size: 10pt; line-height: 1.4; color: inherit; }
  .study-story p + p { margin-top: 5pt; }
  .study-screens { break-inside: avoid; }
  .study-frames { grid-template-columns: repeat(3, 130pt); justify-content: space-between; gap: 12pt; margin-top: 10pt; }
  .study-frames a { padding: 0; background: none; }
  .study-frames img { width: 100%; border: 0.5pt solid var(--line); box-shadow: none; }
  .study-frames figcaption { margin-top: 5pt; font-size: 8.5pt; }
}
```

**Acceptance**
- Printing the home page from light or dark gives one page in English, Russian and Uzbek: name, role, availability without the clock, contact line, "Selected work" with three entries (name at the left, stack and proof on the same line at the right, then purpose and case at full width), Experience, Education & awards. Measured: one page in all three languages, from light and from dark, on Letter and on A4.
- Each case study prints on one page: name, title, lede, four facts, story, three numbered screens. Measured for the three English pages on Letter and A4; the Russian and Uzbek case studies were not printed, and `break-inside: avoid` keeps the screens together if one runs over.
- Without JavaScript the page shows hero, proof, work rows with their thumbnails, experience and contact in one column, with no phone and no theme toggle, and follows the system colour scheme (seen at 1440 and 390 px).
- Store clicks are still attributed to the right app in analytics (not exercised in the scratch build; check it in the debug view).

---

## 6. SHOULD

### S1. Self-running demo

**Files:** `src/page.html`, `src/i18n.json` (2 keys), `site/styles.css`, `site/app.js`.

One pass through the nine real screens so a visitor who never clicks still sees the work: lock → home → Magnit (home, catalog, cart) → Sawab (home, surprise box, cart) → Camping (guide, category, topic) → home. Measured: 29 s with the timings below; for about 25 s use 1500, 1400 and 700 ms in place of 1900, 1800 and 950. The lock screen with its three notifications is on show for 1.3 s before the demo unlocks it; raise the first `sleep(1300)` to about 2000 if they should be readable first. A soft touch dot shows where each tap lands, the caption names the screen, and the row and thumbnail on the page light up in step (M4 does that for free).

**Markup** (inside `.pair-bar`, after the caption and therefore before the phone in tab order):

```html
<button class="pair-toggle" id="pairToggle" type="button" hidden>
  <svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path fill="currentColor" d="M2 1l7 4-7 4z"/></svg><span>{{demo_play}}</span>
</button>
```

**CSS**

```css
.pair-toggle { display: inline-flex; align-items: center; gap: 7px; flex: none; min-height: 32px; padding: 0 12px 0 10px; border: 0; border-radius: 999px; background: var(--surface); color: var(--ink); font: 700 12px/1 'Manrope', system-ui, sans-serif; cursor: pointer; }
.pair-toggle:hover { background: color-mix(in srgb, var(--surface) 80%, var(--ink)); }
/* narrow rail (short windows, tablets, phones): icon only, the words stay for screen readers */
@container rail (max-width: 310px) {
  .pair-toggle { position: relative; justify-content: center; width: 32px; padding: 0; }
  .pair-toggle span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
}
@media (max-width: 760px) { .pair-toggle { width: 44px; min-height: 44px; } }
.pair-rail[data-demo] .pair-caption::before { animation: pairPulse 1.6s ease-in-out infinite; }
@keyframes pairPulse { 50% { opacity: .55; box-shadow: 0 0 0 6px transparent; } }
/* touch indicator, positioned in screen points inside .screen */
.touch { position: absolute; left: 0; top: 0; z-index: 9; width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%; pointer-events: none; opacity: 0;
  background: rgba(22, 22, 24, .3); box-shadow: 0 0 0 1.5px rgba(255, 255, 255, .85), 0 3px 12px rgba(0, 0, 0, .3);
  transition: transform 460ms var(--ease), opacity 200ms linear; }
.touch.on { opacity: 1; }
.touch.down { transition-duration: 120ms; }
```

The 32 px button meets WCAG 2.5.8 (24 px minimum) and grows to 44 px on phones. Where the rail is 310 px or narrower the label is hidden visually and the button shows only the play or pause icon; its accessible name is unchanged.

**JS** (replace the `stopDemo` stub from M4):

```js
// ---------- Demo: one pass through the nine screens ----------
const pairRail = $('stage');
const pairToggle = $('pairToggle');
const touch = Object.assign(document.createElement('span'), { className: 'touch' });
touch.setAttribute('aria-hidden', 'true');
els.screen.append(touch);

const DEMO = [['magnit', ['tab:catalog', 'tab:cart']], ['sawab', ['push:product', 'push:cart']], ['camping', ['push:category', 'push:topic']]];
const STOP = Symbol('stop');
const alive = (tok) => { if (tok !== P.token) throw STOP; };
const sleep = (ms, tok) => new Promise((res, rej) => setTimeout(() => (tok === P.token ? res() : rej(STOP)), ms));
const preload = (src) => new Promise((res) => { const im = new Image(); im.onload = im.onerror = res; im.src = src; setTimeout(res, 2500); });

function renderDemo() {
  pairRail.toggleAttribute('data-demo', P.demo);
  pairToggle.querySelector('span').textContent = T(P.demo ? 'demo_pause' : 'demo_play');
  pairToggle.querySelector('path').setAttribute('d', P.demo ? 'M1.5 1h2.5v8H1.5zM6 1h2.5v8H6z' : 'M2 1l7 4-7 4z');
}
function stopDemo() {
  if (!P.demo) return;
  P.token++; P.demo = false;
  touch.classList.remove('on', 'down');
  renderDemo();
}
async function tap(pt, tok) {
  if (!pt) return;
  touch.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
  touch.classList.add('on');
  await sleep(520, tok);
  touch.classList.add('down');
  touch.style.transform = `translate(${pt.x}px, ${pt.y}px) scale(0.78)`;
  await sleep(130, tok);
  touch.classList.remove('down');
  touch.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
}
async function runDemo() {
  const tok = ++P.token;
  P.demo = true; renderDemo();
  try {
    if (els.screen.classList.contains('locked')) { await sleep(1300, tok); quietly(unlock); await sleep(950, tok); }
    else if (current) { quietly(goHome); await sleep(700, tok); }
    for (const [id, steps] of DEMO) {
      const i = APPS.findIndex((a) => a.id === id);
      const ui = APP_UI[id];
      await preload(screenSrc(id, ui.start)); alive(tok);
      await tap(iconCenter(id), tok);
      quietly(() => openApp(APPS[i], i)); touch.classList.remove('on');
      await sleep(1900, tok);
      for (const step of steps) {
        const [mode, screen] = step.split(':');
        const hot = ui.screens[topScreen()].hot.find((h) => h[4] === step);
        await preload(screenSrc(id, screen)); alive(tok);
        await tap(hot && { x: hot[0] + hot[2] / 2, y: hot[1] + hot[3] / 2 }, tok);
        quietly(() => showScreen(screen, mode)); touch.classList.remove('on');
        await sleep(1800, tok);
      }
      await tap({ x: 201, y: 861 }, tok);                       // the home indicator
      quietly(goHome); touch.classList.remove('on');
      await sleep(950, tok);
    }
    P.demo = false; renderDemo();
  } catch (e) { if (e !== STOP) throw e; }
}

pairToggle.hidden = false;
pairToggle.addEventListener('click', () => (P.demo ? stopDemo() : runDemo()));

// Any touch or key inside the phone hands control back to the visitor.
['pointerdown', 'keydown'].forEach((type) => $('phone').addEventListener(type, () => {
  const stray = isNarrow() && inApp();        // on narrow screens only the demo can leave an app open in the phone
  if (!P.demo && !stray) return;
  const app = inApp() ? APPS.find((a) => a.id === nav.app) : null;
  stopDemo();
  if (!isNarrow()) return;
  // Narrow screens: an app inside the small phone is too small to use. Put the phone back and, if this
  // turns out to be a tap, open that app in the sheet. The sheet waits for the click: opened on
  // pointerdown it would sit under the finger and receive the click itself.
  quietly(goHome);
  const finish = (e) => { e.stopPropagation(); e.preventDefault(); if (app) openApp(app, APPS.indexOf(app)); };
  $('phone').addEventListener('click', finish, { capture: true, once: true });
  setTimeout(() => $('phone').removeEventListener('click', finish, true), 700);
}, true));
document.addEventListener('visibilitychange', () => { if (document.hidden) stopDemo(); });

// Start by itself once per session, only when it is welcome.
const session = { get: (k) => { try { return sessionStorage.getItem(k); } catch (_) { return '1'; } }, set: (k) => { try { sessionStorage.setItem(k, '1'); } catch (_) { /* private mode */ } } };
new IntersectionObserver((entries) => {
  const entry = entries[entries.length - 1];
  if (P.demo && entry.intersectionRatio < 0.4) { stopDemo(); return; }
  if (entry.intersectionRatio < 0.6 || P.demo || session.get('demo')) return;
  if (reducedMotion.matches || navigator.connection?.saveData || document.hidden) return;
  if (!els.screen.classList.contains('locked')) return;          // the visitor already used the phone
  if (wide.matches && scrollY > 140) return;                     // arrived mid-page: the pair is in charge
  session.set('demo');
  runDemo();
}, { threshold: [0, 0.4, 0.6] }).observe($('phone'));
renderDemo();
```

Rules it follows (APG carousel, WCAG 2.2.2, NN/g):
- A visible Pause control exists and comes before the moving content in the tab order. It is labelled in words where the rail is wider than 310 px and shows the standard pause icon, with the same accessible name, where it is not.
- One pass, then it stops on the home screen. It never restarts by itself. Play starts a new pass from the top.
- It stops on: Pause, any pointer or key press in the phone, pointing at or focusing a row, a thumbnail click, scrolling past 140 px on desktop, the phone leaving the viewport, the tab being hidden.
- On narrow screens an app can be open inside the small phone only because the demo left it there. Any tap on it puts the phone back on its home screen and opens that app in the full-screen sheet, whether the demo is running, paused or was stopped by scrolling.
- It never starts by itself under `prefers-reduced-motion: reduce`, with Save-Data, in a hidden tab, when the page loads scrolled, when the phone has been used, or twice in one session. Pressing Play is an explicit request and always works; under reduced motion the screens then change without animation.
- Nothing is announced: the caption is not a live region.

**Acceptance**
- Fresh desktop load at the top: after 1.3 s the phone unlocks, the dot taps Magnit, and the caption reads "Magnit — Home", then "Magnit — Catalog", "Magnit — Cart", and so on through Camping. The Magnit row bar and each thumbnail ring follow.
- The button reads "Pause demo" while running and "Play demo" otherwise, in all three languages; where the rail is 310 px or narrower it shows only the icon and keeps the same accessible name.
- During and after the run focus has not moved and no `app_open` events were sent.
- Clicking inside the phone at any moment stops the demo at once and that click works normally (desktop).
- 390 px: the demo starts when the phone is 60 % visible and plays inside the small phone. A tap on the phone stops it, returns the phone to its home screen and opens the current app in the full-screen sheet, with one `app_open` event and nothing else opened (the first draft opened the gallery as well). The same happens after Pause. Scrolling the phone out of view stops the demo.
- Reloading in the same session does not autoplay.

### S2. Compact sticky header (≥ 761 px)

**File:** `site/styles.css`.

```css
@media (min-width: 761px) {
  .top { position: sticky; top: 0; z-index: 30; padding-block: 13px; background: var(--paper); box-shadow: 0 0 0 100vmax var(--paper); clip-path: inset(0 -100vmax); }
  html { scroll-padding-top: calc(var(--header-h) + 16px); }
}
```

The header keeps its `.wrap` width and bottom rule; the spread shadow clipped to the header's own height paints paper across the full viewport width without an extra element. Measured height 71 px. The mobile header (two rows, 110 px) stays static.

**Acceptance:** language switch, theme toggle and Contact are reachable at any scroll position on desktop; anchor jumps (`#apps`, `#magnit`, `#contact`) land below the header; dialogs open above it; the skip link appears above it.

### S3. Experience joins the pair

**Files:** `src/page.html`, `site/styles.css`. No new strings.

Build this with M1 if at all possible. Without it the pair ends at the Camping row, so the phone starts sliding away while that row is still being read. With it the phone stays for all three rows and then mirrors the Experience section with its own Experience app (already built into the phone; the controller in M4 handles it).

Move `section#experience` inside `.pair` (M1) and add the stack list, using the eight names already shown in the phone's stack widget:

```html
<div class="tech"><span id="tech-h">{{tech_head}}</span>
  <ul aria-labelledby="tech-h"><li>Swift</li><li>SwiftUI</li><li>Flutter</li><li>Dart</li><li>Bloc</li><li>Firebase</li><li>Dio</li><li>Freezed</li></ul>
</div>
```

Place it at the top of `.career`, above the first timeline.

```css
.pair > .experience { grid-area: exp; display: block; padding-bottom: 0; }
.pair .experience-intro { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 24px; align-items: end; margin-bottom: 8px; }
.pair .experience-intro h2 { grid-column: 1 / -1; }
.pair .experience-intro p { max-width: 54ch; margin: 14px 0 20px; }
.pair .experience-intro .btn { margin-bottom: 20px; }
.tech { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; margin: 0 0 22px; }
.tech span { font-size: 12px; font-weight: 700; }
.tech ul { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; list-style: none; }
.tech li { padding: 6px 10px; border-radius: 999px; box-shadow: inset 0 0 0 1px var(--line); color: var(--muted); font-size: 12px; line-height: 1; font-weight: 650; }
.timeline .when { font-variant-numeric: tabular-nums; }
@media (max-width: 760px) { .pair .experience-intro { display: block; } }
```

**Acceptance:** at 1440 the Experience section is one 824 px column with the phone still pinned beside it showing the Experience app; the phone releases only where the pair ends, just above the contact panel. `#about` and `#experience` keep their IDs.

### S4. Contact time line and footer

**Files:** `src/page.html`, `src/footer.html`, `src/i18n.json` (2 keys), `site/styles.css`, `site/app.js`.

- Under `{{contact_intro}}` add `<p class="contact-time" id="contactTime" hidden></p>`. In `tick()`, after the Tashkent time string `tk` from M2:

```js
const ct = $('contactTime');
if (ct) {
  const diff = (300 + d.getTimezoneOffset()) / 60;        // Tashkent is UTC+5 with no DST; positive = Tashkent is ahead of the visitor
  const dStr = (diff > 0 ? '+' : '−') + String(Math.abs(diff)).replace('.', LANG === 'en' ? '.' : ',');
  ct.textContent = diff ? T('tz_line', { t: tk, d: dStr }) : T('tz_line_same', { t: tk });
  ct.hidden = false;
}
```

```css
.contact-time { margin: 6px 0 0; font: 500 13px/1.5 var(--mono); font-variant-numeric: tabular-nums; color: var(--on-panel-sub); }
```

  Result, for a visitor in Berlin in winter: "22:52 in Tashkent · +4 h from your time". It answers "when can I reach him" and cannot fail, because it needs no network.
- Footer: raise `.foot` from 11 px to 12 px and add a colophon item, using the existing `built_with` string and the build hash the generator already computes: `<span>{{built_with}}: HTML · CSS · JS · <span class="mono">{{v}}</span></span>` with `.foot .mono { font-family: var(--mono); }`.

**Acceptance:** the line is hidden without JavaScript, shows a signed whole or fractional hour difference, and switches to the "same time" string for visitors in UTC+5. Checked with the browser time zone set to Berlin (+4), New York (+10), Tokyo (−4), Kolkata (−0.5 in English, −0,5 in Russian and Uzbek) and Tashkent (same time), in all three languages. The sign is written by hand because the browser's Uzbek number format fell back to English.

### S5. Type polish

**Files:** `site/styles.css`, `src/i18n.json`.

- Replace both literal Georgia stacks with `var(--serif)`.
- `h1, h2, h3, .purpose, .proof dd { text-wrap: balance; }` and `p { text-wrap: pretty; }`.
- `font-variant-numeric: tabular-nums` on `.timeline .when`, `.work-n`, `.availability b`, `.contact-time`, the gallery counter.
- Russian headline size from M2.
- `.foot` 12 px (S4).
- In `i18n.json`, replace the ordinary space before every ★ with a no-break space (U+00A0): 21 strings, the `*_rating`, `*_rated`, `*_result` and `proof_rating` keys in the three languages. At 360 px the proof cell otherwise breaks as "Magnit: 4.8 / ★, 124 ratings". Nothing else in the strings changes.

**Acceptance:** no orphaned single word in the H1, the lede, purposes or proof cells at 1440 and 390 in the three languages (checked in Chromium; other engines fall back to normal wrapping). At 360 px the star stays on the line of its number in all three languages (checked by patching the text in the scratch build).

### S6. Cross-document view transitions

**File:** `site/styles.css`. In the scratch build the transition ran in headless Chrome: `pagereveal` carried a view transition with `root`, `site-header` and `device` groups and it finished in 429 ms. How the morph looks was not judged by eye; do that in Chrome and Safari before keeping it.

```css
@media (prefers-reduced-motion: no-preference) {
  @view-transition { navigation: auto; }
  .top { view-transition-name: site-header; }
  #phone, .study-device { view-transition-name: device; }
  ::view-transition-group(device) { animation-duration: 420ms; animation-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1); }
  ::view-transition-old(root), ::view-transition-new(root) { animation-duration: 200ms; }
}
```

Effect: opening a case study cross-fades the page while the phone glides from the rail and settles as the static device on the case-study cover, and back. Switching language keeps the header and phone still while the text changes. Supported in Chromium 126+ and Safari 18.2+ as far as I could establish; other browsers navigate normally.

**Acceptance:** home → case study → back shows one continuous device with no flash; the header does not jump; nothing animates under reduced motion. If the device morph looks wrong in either browser, delete the `device` line and keep the rest.

### S7. Case-study lightbox

**Files:** `src/project.html`, `site/site.js`. Existing strings `close_gallery`, `prev_screen`, `next_screen`.

Copy the home page's `dialog.gallery` markup into `project.html` as `<dialog class="gallery" id="studyBox" aria-label="{{screens_heading}}">` with `data-close`, `data-prev`, `data-next` buttons, an `<img>` and a `role="status"` counter. Add to `site.js`:

```js
const frames = [...document.querySelectorAll('.study-frames a')];
const box = document.getElementById('studyBox');
if (frames.length && box && box.showModal) {
  const img = box.querySelector('img');
  const count = box.querySelector('[role="status"]');
  let at = 0;
  const show = (i) => { at = (i + frames.length) % frames.length; img.src = frames[at].href; img.alt = frames[at].querySelector('img').alt; count.textContent = `${at + 1} / ${frames.length}`; };
  frames.forEach((a, i) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); show(i); box.showModal();
  }));
  box.querySelector('[data-prev]').addEventListener('click', () => show(at - 1));
  box.querySelector('[data-next]').addEventListener('click', () => show(at + 1));
  box.querySelector('[data-close]').addEventListener('click', () => box.close());
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(at - 1); else if (e.key === 'ArrowRight') show(at + 1); });
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
}
```

**Acceptance:** clicking a screenshot opens it in place; arrows and buttons move between the three; Escape or the backdrop closes it and focus returns to the thumbnail; without JavaScript the link still opens the image.

---

## 7. NICE

- **N1. Loading.** Add `<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*work/*"},"eagerness":"moderate"}]}</script>` to `page.html` so case studies open instantly on hover in Chromium. Use `prefetch`, not `prerender`: visit notifications are produced server-side by nginx, and the 30-minute visit cookie should absorb a prefetch, but confirm one extra request does not send a second Telegram message. Consider `media="(min-width: 761px)"` on the `sf-pro.woff2` preload so the 184 KB phone font does not compete with the headline on mobile, where the phone is below the fold.
- **N2. Analytics events.** `demo` (`action`: auto, play, pause, done), `theme_toggle` (`theme`, `source`: header or phone), `thumb_click` (`app`, `screen`). Never from quiet code paths.
- **N3. Key cleanup.** Remove the keys listed in M8 from all three languages together (the build raises if the key sets differ) after grepping `app.js` and both templates.
- **N4. Uzbek consistency** (owner or a native editor). In the working tree I read: the apostrophe before a suffix on a brand name is U+2019 in 8 strings ("Flutter’da", "Magnit’ning") and U+02BC in 18 ("Flutterʼda", "Storeʼida"); pick one. "nonvoyxona" (`sawab_what`, `sawab_card`) and "novvoyxona" (`sawab_case`, `projects.json`) are both used. The Uzbek brand is "Mirzamaxmudov" but `og_image_alt`, `bio1` and `share_title` say "Mirzamakhmudov". The okina in oʻ/gʻ is consistently U+02BB.
- **N5. Shortcuts.** While focus is inside the phone region, keys 1–3 open the three apps. Scope it to that focus (WCAG 2.1.4 allows single-key shortcuts that are active only when a component has focus) and expose it with `aria-keyshortcuts`. Do not add page-wide single-key shortcuts.
- **N6. Rating freshness.** Simplest: remove the count from the four strings and keep "4.8 ★". Alternative: a build step that reads the public App Store lookup for the three app IDs, caches the result in the repo and never fails the build; Russian then needs plural forms for "оценка / оценки / оценок".

---

## 8. New copy

Existing strings are reused wherever possible. Everything below is new. English is final; **Russian and Uzbek are my drafts and need a native read**. Uzbek uses ʻ (U+02BB).

### `src/i18n.json`

| Key | EN | RU | UZ | Used in |
|-----|----|----|----|---------|
| `work_h` | Selected work | Избранные проекты | Tanlangan loyihalar | M3 |
| `magnit_kicker` | At the till | У кассы | Kassada | M3 |
| `sawab_kicker` | On the way home | По пути домой | Uyga ketayotib | M3 |
| `camping_kicker` | No signal | Без связи | Internetsiz joyda | M3 |
| `fact_role` | Role | Роль | Rol | M7 |
| `fact_platforms` | Platforms | Платформы | Platformalar | M7 |
| `fact_release` | First release | Первый релиз | Birinchi versiya | M7 |
| `next_project` | Next project | Следующий проект | Keyingi loyiha | M7 |
| `all_work` | All selected work | Все проекты | Barcha loyihalar | M7 |
| `demo_play` | Play demo | Запустить демо | Demoni boshlash | S1 |
| `demo_pause` | Pause demo | Остановить демо | Demoni toʻxtatish | S1 |
| `tz_line` | {t} in Tashkent · {d} h from your time | {t} в Ташкенте · {d} ч к вашему времени | Toshkentda {t} · sizning vaqtingizdan {d} soat | S4 |
| `tz_line_same` | {t} in Tashkent · same time as you | {t} в Ташкенте · время как у вас | Toshkentda {t} · vaqtimiz bir xil | S4 |

The three kickers are also the eyebrow of each case-study page (M7). Each restates something the site already says: Magnit is used "at the supermarket till" (case-study intro); a Sawab box is collected "по пути домой" (Russian card text); Camping's guides "work offline", "without a connection". The first draft of the Camping kicker was "Off the trail", which repeated the purpose line printed directly beneath it; a kicker should not echo the next line.

### `src/projects.json` (per language)

| Field | EN | RU | UZ | Source of the fact |
|-------|----|----|----|--------------------|
| magnit `role` | Main developer | Основной мобильный разработчик | Asosiy mobil dasturchi | `exp_magnit` in each language |
| sawab `role` | Flutter developer | Flutter-разработчик | Flutter dasturchisi | `exp_sawab` in each language |
| camping `role` | iOS developer | iOS-разработчик | iOS dasturchisi | Site role and `camping_case`. The English case text says "designed and shipped"; the owner may prefer "Design and development" if that is accurate in all three languages |
| sawab `release` | March 2026 | Март 2026 | 2026-yil mart | The Sawab case text ("first release shipped in March 2026") |

Reused without change: `proof_ssc`, `proof_hack`, `proof_academy`, `proof_rating`, `award`, `education`, `btn_email`, `print_resume`, `tz_val`, `available_short`, `*_purpose`, `*_case`, `*_link`, `magnit_rating`, `sawab_rating`, `ssc_rating`, `shot_*`, `tech_head`, `built_with`, `dark_mode`, `phone_label`, `contact_h`, `contact_intro`, `nav_contact`, `close_gallery`, `prev_screen`, `next_screen`, `lock_msg`, `lock_now`, `unlock_label`.

No new metric, date, title, client or testimonial is introduced.

---

## 9. Risks and flags

| # | Risk | Mitigation |
|---|------|------------|
| 1 | **Stale fact:** "124 ratings" against 220 on the store today | Owner decision (section 0, N6). The spec does not change the strings |
| 2 | **Dates not confirmed:** `when_magnit` ("Sep 2026 – now") is recorded as inferred; the store lists Magnit's first release as December 2024. The Swift Student Challenge year is given as 2026 in one case study and has no year in the timeline | Not touched here. Worth one look by the owner while the copy is open |
| 3 | **Focus theft** by scripted phone changes (confirmed in the prototype) | Quiet mode (M4a). Acceptance tests check `document.activeElement` |
| 4 | **Autoplay** annoys or violates WCAG 2.2.2 | Pause control before the content, single pass, strict start and stop rules (S1). It is a SHOULD, and can be reduced to play-on-request by deleting the observer block |
| 5 | **Hover-driven changes feel jumpy**, most of all when rows slide under a resting pointer during wheel scrolling | Pointing counts only after 12 px of real pointer travel since the last scroll plus 140 ms of rest, mouse only. The reading line acts only when it reaches another row. Both are suspended while the pointer is over the phone. Checked with wheel and mouse events (M4) |
| 6 | **Attribute collision:** bare `[data-theme="dark"]` phone selectors would match a themed root | Page theme lives in `data-scheme` (4.1) |
| 7 | **Sticky breaks** if an ancestor gets `overflow` or a transform | Stated in M1; check after any later layout change |
| 8 | **Dark résumé** when printing from dark mode | Print block forces the light tokens (M8) |
| 9 | **`showInfo()` throws** once its elements are removed | Remove function, call sites and `els` entries together (M4) |
| 10 | **Analytics attribution** silently breaks with the new markup | M8 selector change; verify a store click in the debug view |
| 11 | **Build fails** if a key is missing in one language | Add every key in section 8 to en, ru and uz in the same edit |
| 12 | **SEO:** the H2 changes from "Mobile development projects" to "Selected work"; "View screens" links disappear | H1, lede, titles, descriptions, URLs, `hreflang`, JSON-LD and all case-study links are unchanged; the keyword stays in the title, the meta description and the case-study headings. Low risk |
| 13 | **Lock deep link** relies on `elementFromPoint` because of pointer capture | It is an extra for pointer users; unlocking is unchanged. A real click on the Sawab notification unlocked the phone and opened Sawab in the scratch build |
| 14 | **Narrow-screen demo** shows an in-phone app, a state that does not otherwise exist on mobile | Any tap on the phone returns it to its home screen and opens that app in the sheet, during the demo, after Pause and after a scroll stopped it (S1). Checked with touch events at 390 px |
| 15 | **Browser support:** `linear()`, `text-wrap`, `color-mix()`, container queries, view transitions, speculation rules | Each has a fallback or is purely additive (without container queries the demo button keeps its label and the caption wraps or clips). `color-mix()` is used for five non-essential tints; if support for older browsers matters, replace those with literal colours per theme |
| 16 | **Only Chromium was tested** (headless, with real input events) | Run the acceptance list in Safari (sticky, `svh`, the device clip, `-webkit-line-clamp`, container query on the rail) and Firefox, and on a real phone |
| 17 | **Transient horizontal overflow** seen twice in the injected prototype after a viewport change, never in the scratch build | M1 acceptance check |
| 18 | **Thumbnails are full-size images** (54–95 KB each, nine in total) | Lazy-loaded, already needed by the phone, replace six card images of the same size. Net page weight is about equal |
| 19 | **Print rules lose to later screen rules** of equal specificity | Keep the print block last in `styles.css` (M8). Out of order, the scratch build printed two pages with clipped lines |
| 20 | **A third item in the phone header's first row** wraps it onto three rows at 360 px | The theme toggle sits in the navigation row at ≤ 760 px (M6b) |
| 21 | **Inline theme script and a future Content-Security-Policy.** No CSP is set today (checked `deploy/`, `site/_headers` and the templates), so the inline bootstrap in M6 runs | If a CSP is added later, give that script a hash or move it to a small blocking file; otherwise the stored theme is applied late and the page flashes |

---

## 10. Deliberately not doing

- Flutter web builds, iframes or new screenshot sets. Three frames per app stay.
- A second metaphor on top of the phone (terminal, desktop, 3D scene), WebGL, a preloader, cursor effects, scroll-jacking.
- Faux laurel wreaths or official store badges. Proof is typeset.
- Testimonials, client logos, counters, "now playing", weather or visitor counts.
- New metrics, dates, version numbers or titles. The App Store lookup also returned version numbers and release dates; they are not used.
- A red "recording" dot or other fake system UI in the Dynamic Island during the demo.
- Page-wide single-key shortcuts.
- Changing the phone's internals, its artwork or its animation curves.

---

## 11. Final acceptance checklist

Run after the MUSTs, again after the SHOULDs.

1. `python3 tools/build_i18n.py` builds 12 pages with no error. Compare the `<head>` of the built `site/index.html` before and after: only the inline theme script and the `site.js` tag are new.
2. 1440 × 900, EN, light: name, role, headline, lede, four proof facts, Email me, Print résumé, availability with live time, the whole phone with three app notifications, and the "Selected work" heading are all visible without scrolling.
3. Scroll slowly to the bottom: phone shows Magnit, Sawab, Camping, Experience in turn with no home screen in between, then leaves before the contact panel. Scroll back: the same in reverse, ending on the home screen.
4. Click each of the nine thumbnails: the phone shows that screen. Tap around inside the phone: row bar, thumbnail ring and caption follow.
5. Keyboard only: Tab order is skip link, brand, navigation, languages, theme toggle, Email me, Print résumé, Play or Pause demo, the phone, then each row (case link, store links, thumbnails). Focus is always visible, never moves by itself, and Escape closes dialogs. Tabbing onto a row opens its app in the phone without moving focus.
6. Toggle the theme from the header and from phone Settings; reload; open a case study; open a second tab. One theme everywhere.
7. RU and UZ: no overflow, no clipped text, headline on two lines at 1440, caption above the phone on at most two lines.
8. 390 × 844 and 360 × 780: no horizontal scroll; header on two rows (110 px) with the theme toggle at the end of the navigation row; proof and Email me above the fold; phone centred; rows with three thumbnails; thumbnails open the gallery; tapping an app in the phone opens the sheet, and only the sheet, also while the demo runs.
9. 820 × 1180 and 1024 × 768: phone beside the hero and fully visible; rows full width.
10. `prefers-reduced-motion: reduce`: nothing moves by itself; all content reachable; Play still works.
11. JavaScript off: hero, proof, rows with thumbnails as links, experience and contact all readable; no phone; system dark mode respected.
12. Print (light and dark; EN, RU, UZ): one-page résumé with no clipped lines. Each case study: one page.
13. Case study: kicker, facts and store buttons above the fold, upright device cover with its island, three screens, next project, contact panel; lightbox opens on a screen, arrows wrap, Escape returns focus to the thumbnail; head metadata unchanged.
14. Lighthouse or equivalent on home and one case study: no drop in performance or accessibility against the current build; no new console errors (the `/geo.json` request fails locally by design).
15. Analytics debug view: one `phone_unlock` and `app_open` per real interaction, none from scrolling or the demo; store clicks carry the right app name.

---

## Appendix A. Verification build and evidence

### A.1 What was built

Outside the repo and temporary (a reboot or routine cleanup clears it):

- `/private/tmp/claude-502/s/694470626172/scratchpad/site-spec/` is a copy of the built `site/` with this spec applied: `styles.css`, `app.js`, `site.js`, the three home pages and the three English case studies. Use it as a reference to diff against `site/`, not as a drop-in. It was assembled by string patches on built output.
- `/private/tmp/claude-502/s/694470626172/scratchpad/spectest/apply_spec.py` builds it. The script pulls the fenced blocks out of this file by section, removes the old print block, appends the CSS in the order 4, M1, M2, M3, M5, M6, M7, S1, S2, S3, S4, S6, M8, writes `site.js` from M6c and S7, and patches `app.js` (quiet guards, controller, demo, theme, clock, lock deep link). Two things do not come from code blocks because the spec gives them as a table or as prose: the M6e colour tokenisation and the 12 px footer.
- `/private/tmp/claude-502/s/694470626172/scratchpad/cdp.mjs` is the headless Chrome driver; the test steps are the `t_*.json` files next to `apply_spec.py`.
- The first, injected prototype is in `/private/tmp/claude-502/s/694470626172/scratchpad/proto/`. The spec supersedes it.

Because the scratch pages were patched from built HTML, the template and `tools/build_i18n.py` changes in M3 and M7 have not been through the real build. Acceptance item 1 in section 11 covers that.

### A.2 Defects the scratch build exposed

All ten are fixed in the text above.

| # | Symptom | Cause | Fix |
|---|---------|-------|-----|
| 1 | Clicking a thumbnail did nothing | `showInPhone` popped an empty stack when the app was not open (`-1` matched `stack.length - 2`) | `at >= 0 &&` guard (M4) |
| 2 | During wheel scrolling the phone jumped to whichever row slid under the resting pointer | Chrome sends pointer events to elements that arrive under a still cursor | Pointing needs 12 px of travel since the last scroll; the reading line acts only when it reaches another row (M4) |
| 3 | After a mouse click inside the phone, scrolling no longer changed it | Follow was suspended for any focus inside the phone | Suspend only for `:focus-visible` (M4) |
| 4 | Caption above the phone clipped in Russian and Uzbek and at 1280 × 720 | One line beside a labelled button in a 252 px rail | Two-line caption; icon-only button when the rail is 310 px or narrower (M1, S1) |
| 5 | On a phone, a tap during the demo opened the sheet and then the gallery | The sheet opened on `pointerdown` and received the same tap's click | Open the sheet from a capture-phase click handler; one `app_open` (S1) |
| 6 | Header wrapped onto three rows (162 px) at 360 px | Theme toggle added to the first row | Toggle sits in the navigation row at 760 px and below (M6b) |
| 7 | Résumé printed on two pages with clipped lines and screen-size headings | Patch-style print rules lost to later screen rules | Whole print block replaced and kept last (M8) |
| 8 | Demo described as 24 s | It runs 29 s | Text corrected, shorter timings offered (S1) |
| 9 | Hour difference showed an ASCII hyphen and an English decimal point in Uzbek | The browser's Uzbek number format fell back | Sign and decimal comma written by hand (S4) |
| 10 | The phone flashed its home screen in the 56 px gap between the last work row and Experience, and went home again below Experience | The reading line had to be inside a row | The phone follows the last row the line has reached (M4) |

Changes of design made after seeing it built: the Camping kicker ("Off the trail" repeated the line under it, now "No signal"); the case-study eyebrow (it repeated the facts row, now the kicker); the Dynamic Island on the case-study cover; one-page print for case studies; the no-break space before ★ (S5).

### A.3 Measured in the scratch build (CSS px, light theme, phone locked)

| Viewport | Header | H1 (y) | Proof (y) | Buttons (y) | Phone (w × h, y) | Work heading (y) | Page height |
|----------|--------|--------|-----------|-------------|------------------|------------------|-------------|
| 1440 × 900 EN | 71 | 159–331 | 470–539 | 566–614 | 338 × 704, 172–876 | 746 | 3363 |
| 1440 × 900 RU | 71 | 159–298 | 436–505 | 532–580 | same | 713 | 3513 |
| 1440 × 900 UZ | 71 | 159–331 | 501–570 | 597–645 | same | 777 | 3563 |
| 1280 × 720 EN | 71 | 153–306 | 435–504 | 531–579 | 252 × 524, 167–691 | 703 | 3204 |
| 1280 × 720 RU | 71 | 153–276 | 405–474 | 501–549 | same | 673 | 3388 |
| 1280 × 720 UZ | 71 | 153–306 | 463–532 | 558–606 | same | 730 | 3397 |
| 1920 × 1080 EN | 71 | 162–344 | 485–554 | 581–629 | 375 × 780, 175–955 | 761 | 3440 |
| 1024 × 768 EN | 71 | 145–268 | 394–506 | 533–581 | 278 × 578, 158–736 | 765 | 3139 |
| 820 × 1180 EN | 71 | 138–240 | 366–497 | 524–572 | 244 × 508, 151–659 | 686 | 3049 |
| 390 × 844 EN | 110 | 174–274 | 417–567 | 586–634 | 281 × 585, 749–1334 | 1395 | 5270 |
| 390 × 844 RU | 110 | 174–301 | 444–594 | 614–662 | 281 × 585, 777–1362 | 1422 | 5483 |
| 390 × 844 UZ | 110 | 174–274 | 471–621 | 640–688 | 281 × 585, 803–1388 | 1449 | 5495 |
| 360 × 780 EN | 110 | 174–321 | 465–615 | 634–682 | 259 × 540, 797–1337 | 1398 | 5412 |
| 360 × 780 UZ | 110 | 174–274 | 471–621 | 640–758 | 259 × 540, 899–1439 | 1500 | 5710 |

`scrollWidth` equalled the viewport width in every row, and at 1051, 1050, 761, 760, 430 and 375 px wide and at 1440 × 600 and 1440 × 560. At 360 px the Uzbek buttons wrap onto two rows and stay above the fold; the English headline takes three lines there, as it does today.

### A.4 What was exercised

- **Syntax:** `node --check` on the assembled `app.js` and `site.js`.
- **Demo:** a full run. Captions in order from "Magnit — Home" to the Camping topic and back to the home screen, rows and thumbnails highlighted in step, `document.activeElement` still `body`, no focus events, no analytics events. 29 s.
- **Scroll follow:** scripted scrolling to each switch point and real wheel events in 150 px steps, with the pointer parked on a row, on the phone and moved 4 px and 40 px (M4 acceptance).
- **Clicks:** a lock-screen notification (unlocks and opens that app, one `phone_unlock` and one `app_open`), all nine thumbnails, taps inside the phone, Play and Pause.
- **Keyboard:** the Tab order of checklist item 5, a visible focus ring on every stop, first key press inside the phone stops the demo.
- **Touch at 390 px:** autostart when the phone is 60 % visible, a tap during the demo, a tap after Pause, a thumbnail (gallery), an ordinary icon tap (sheet), scrolling away.
- **Reduced motion:** no autostart, no running animations, Play still works.
- **Theme:** the phone's Settings switch (to dark), then the header toggle (to light and back); `data-scheme`, the phone's `data-theme`, the Settings switch, storage, `theme-color` and `aria-pressed` agree each time; the choice carries to a case-study page.
- **Time zones:** Berlin, New York, Tokyo, Kolkata and Tashkent in the three languages.
- **Case studies (English, all three):** layout at 1440 and 390 px, lightbox open, arrows, wrap, Escape and focus return.
- **View transition:** ran with `root`, `site-header` and `device` groups and finished in 429 ms. Not judged by eye.
- **No JavaScript:** 1440 px in light and dark, 390 px in light.
- **Print:** the home page in the three languages, from the light and the dark theme, on Letter and on A4, and the three English case studies on both paper sizes. One page each.

Not exercised: Safari, Firefox and real devices; Russian and Uzbek case-study pages; the real build (see A.1); store-click attribution in `analytics.js`; N1–N6.

### A.5 Screenshots

| File | Shows |
|------|-------|
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/s19-final-1440-fold.png` | Hero at 1440 × 900, light |
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/s1-1440-fold.png` | The same in dark |
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/sheet-s19-1440.png` | Whole home page at 1440 |
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/sheet-s19-390.png` | Whole home page at 390 |
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/s20-360-fold.png` | Hero at 360 × 780 |
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/sheet-s23-follow.png` | Demo mid-run (caption, Pause button, touch dot), then scroll follow at 800, 1300 and 1900 px: Magnit, Camping, Experience |
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/s15-settings-dark.png` | Dark theme switched on from the phone's Settings |
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/sheet-s14-header.png` | Phone header in the three languages |
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/sheet-s17-study.png` | Case study at 1440 and 390 |
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/sheet-s12-nojs.png` | Without JavaScript |
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/s12-print-dark-1.png` | Printed résumé, Letter |
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/sheet-s22-a4.png` | Printed résumé on A4 in the three languages |
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/sheet-s13-tablet.png` | 820 × 1180, 1024 × 768 and 1920 × 1080 |
| `/private/tmp/claude-502/s/694470626172/scratchpad/shots/sheet-s18-print-study.png` | Printed case studies |

Other checks made for this spec: contrast ratios in 4.1 (computed); the spring curve in 4.1 (generated for a 0.5 s, no-bounce spring); the App Store lookup of 14 Dec 2026 (public endpoint, app IDs only); the current print output (one page).
