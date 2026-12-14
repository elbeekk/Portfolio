# Detail-level craft of top engineer portfolios, 2025–2026: case studies, micro-interactions, copy, multilingual

Research date: 13 December 2026. Every URL below was opened firsthand through a text fetch unless marked **(search result only, not opened)**. A text fetch returns page copy and structure, not rendered visuals, so hover states, animation and exact layout are **not** verified anywhere in these notes unless the page's own text describes them.

## 1. How do the strongest case-study pages open and flow? (10+ named live examples)

### Takeaway
The best write-ups open with one plain sentence that states what the product is and the author's relation to it, then organise the body around 3–5 named decisions or principles (not a chronological diary), show a clip or screenshot after almost every claim, and close with credits. The explicit "metric headline + meta row + problem/constraints/results" template is used by studios (Very Good Ventures) far more than by individual engineers, who mostly use essay form; a personal site that adopts the studio template with real numbers would stand out.

### Cited Findings

**Individual makers and engineers (essay-style case studies)**

- **Benji Taylor, "Honkish"** (23 May 2025). Opens: "Before pivoting to build Family, I worked with many of the same talented people on Honk, a real-time messaging app." Headings: "Making presence feel real", "Messaging as play", "Little big details", "Embracing honkishness", "Acknowledgements", footnotes. Phone-screen media after nearly every feature, each with a 1x/0.5x toggle; an interactive "62 sounds. Press one to hear it." list; a type specimen block. Numbers quoted in the piece: over 2.6 billion characters typed, 170 million Honks sent. Ends with a 12-person credit list. Roughly 1,800–2,000 words. — [benji.org/honkish](https://benji.org/honkish)
- **Benji Taylor, "Family Values"** (8 July 2024). Opens: "Family is a self-custody crypto wallet for iOS that I've been working on for the past ~2 years." Organised around three principles (Simplicity, Fluidity, Delight), each with its own section ("Simplicity through gradual revelation", "Fluidity through seamless transitions", "Delight through selective emphasis"). Side-by-side comparisons with and without an animation; 1x/0.5x toggles; ends with an App Store badge, then credits to nine interaction contributors and nine reviewers. Roughly 3,000 words. — [benji.org/family-values](https://benji.org/family-values)
- **Emil Kowalski, "Building a Drawer Component"**. Opens: "Using Apple's Sheet component on iOS feels natural, I wanted to create the same experience, but for the web." Twelve problem-named headings (Why a drawer?, Anatomy, Drag gesture, Scrolling, Background animation, Motion, Inputs, Multi touch, Snap points, Safari Theme Bar, Debugging, Getting creative). Gives exact values: 500ms with `cubic-bezier(0.32, 0.72, 0, 1)`; a 100ms drag-block timeout; lag appearing past about 20 list items. Ends with a live "Try it out" demo. About 900–1,000 words plus roughly 8 code blocks. — [emilkowal.ski/ui/building-a-drawer-component](https://emilkowal.ski/ui/building-a-drawer-component)
- **Josh Comeau, "How I Built My Blog"** (24 Sep 2024, updated 20 Oct 2026). A build log organised by feature (like button, view transitions, search, icon micro-interactions, accessibility), each with the failure that led to the final design, e.g. localStorage IDs let people spam "tens of thousands of likes", so IDs moved to a salted IP hash with a 16-like cap. — [joshwcomeau.com/blog/how-i-built-my-blog-v2](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- **Ryan Wesley (Foodnoms; ryanashcraft.com now redirects here)**. Case studies are blog posts in incident/argument form: "A Series of Unfortunate Events: April 14 Foodnoms Outage Postmortem" (5 min read), "SQLite Databases in App Group Containers: Just Don't" (4 min), "My Beef with the iOS 26 Tab Bar" (7 min), "Introducing FabBar: The Liquid Glass Tab Bar I Wish Apple Made". Each list row is date, title, read time. Titles seen on the index; the individual posts were not opened. — [ryanwesley.com](https://ryanwesley.com/)
- **Jordan Morgan, Swiftjective-C**. The app (Elite Hoops) is never given a catalogue page; it is the running example across posts, tagged with "RE:" categories such as "The Indie Dev Diaries". Recent titles: "10k MRR in the Most Boring Way Possible" (30 Sep 2026), "Early Design Explorations for iPhone Duo Layouts" (21 Sep 2026), "Don't Launch to an Empty Room" (27 Oct 2026). Metadata lines use a `//` prefix; posts end with a fixed sign-off. — [swiftjectivec.com](https://www.swiftjectivec.com/)
- **Chris Banes (Android)**. No projects page; work is shown as a release-note series for his Haze library (Haze 2.1, Haze 2.2) plus posts on Gradle build caching and GPU performance, each with read time (4–12 minutes). Header has a ⌘K search shortcut. — [chrisbanes.me](https://chrisbanes.me/)
- **Islambek Chynybekov (Astana; product designer/developer with an iOS app)**. Home page cards carry a status badge (Live / In preparation / Concept), project name, role line, one-sentence description and a "Case study" link to `/en/projects/[slug]`. Metrics on cards: NAQYL "5,883 entries, works offline"; TACT mobile Lighthouse 100/100/96/100. The case pages themselves were not opened (the `/en/` index returned 404). — [luvor.github.io](https://luvor.github.io/)
- **Izzatilla Aliev (Tashkent, Staff Software Engineer)**. Experience is the case-study surface: six reverse-chronological roles, each with company, dates, role, work arrangement (Hybrid/On-site/Remote), then bulleted product write-ups with bold names and tech tags. A metrics strip sits directly under the hero: 6+ frameworks, 7+ years, 6 companies, 25+ technologies. — [izzycode-two.vercel.app](https://izzycode-two.vercel.app/)
- **Brian Lovin**. "App Dissection" ("Breaking down well-designed apps") is listed as a project; projects are one line each in the form "Name: description". — [brianlovin.com](https://brianlovin.com/)

**Studio pages that use the explicit outcome-metric template**

- **Very Good Ventures (Flutter studio) index**. Each card: industry label, technology tags, client logo, a headline that often carries the metric ("Flutter News Toolkit: 80% less time to launch"), then a definition list of two to three labelled metrics (Hamilton: 3.5M+ installs, 500K+ peak MAU, 100M+ lottery entries; Dow Jones: 50% lower development cost). Filters by industry and expertise show counts, and there is an explicit empty state ("No stories match both filters yet"). — [verygood.ventures/success-stories](https://verygood.ventures/success-stories)
- **Very Good Ventures, Hamilton case page**. Section order: "The ask" → "The catch" (a short trade-off callout) → "In their words" (client quote) → "The build" → "In the app" (five numbered features, each with a screenshot) → "Under the hood" → "What changed" (three outcomes) → "If you're next" (three recommendations) → "Roll credits" (definition list: client, services, platforms, tools, timeline of three months) → FAQ → related stories. No video. The meta row is at the bottom, not the top. — [verygood.ventures/success-stories/hamilton](https://verygood.ventures/success-stories/hamilton/)
- **Sindre Sorhus, Velja app page** (product page as case study). Order: icon + name + tagline "Powerful browser picker" → App Store badge, $10 one-time, "130K+ downloads", QR "Scan with your phone" → requirements and privacy line → two static screenshots → press quotes from five outlets, each with a year → features → "Compared with" → user reviews → tips → FAQ → scripting → older versions → a summary box with version 3.2.4, size 9 MB, and rating 4.9/5 from 963 US ratings. — [sindresorhus.com/velja](https://sindresorhus.com/velja)

**Counter-example**

- Alex Tkachev's 2026 folio cut roughly 80% of the previous version and dropped case studies; projects link to live sites. Quote: "nothing should be there unless it has a reason to be." — [Codrops spotlight](https://tympanus.net/codrops/2026/10/02/alex-tkachev-designing-less/)

### Inferences
- A structure that merges the two camps and suits a senior mobile developer: (1) headline with the outcome number, (2) one-sentence "what it is and what I did" opener in Benji Taylor's style, (3) definition-list meta (role, timeline, team size, stack, platforms), (4) "The ask", (5) "The catch" as a one-paragraph constraint callout, (6) three to five decisions each named as a heading and each followed by a screen, (7) "What changed" with three numbers, (8) "What I'd do differently", (9) credits. Items 4, 5, 7 and 9 are lifted from VGV's Hamilton page; 2 and 6 from Family Values; an "If you're next" block maps naturally to "What I'd do differently".
- Naming sections after decisions ("Simplicity through gradual revelation") rather than generic labels ("Solution") is what makes the individual write-ups read as authored rather than templated.
- The 1x/0.5x speed toggle on interaction clips is a cheap, distinctive detail for a site that already shows app screens in a phone mockup.
- An explicit status badge per project (Live / In preparation / Concept) and an empty state for the case-study search are both small and directly applicable to a searchable case-study index.
- Crediting teammates by name at the end appears in both Benji Taylor pieces and VGV; it also answers the "what did you personally build" question hiring guides raise (section 6).

### Gaps
- No individual iOS/Android/Flutter engineer's personal site was found that uses the full "metric headline + meta row + problem + constraints + before/after + what I'd do differently" template. The explicit "what I'd do differently" section was not seen on any page opened. The pattern is advised in guides (section 6) but not confirmed in a live personal example.
- Before/after comparison was only seen in Family Values (with and without animation), not as before/after metrics.
- Rendered visuals (video versus still, mockup framing) could not be confirmed by text fetch for any page.
- jordibruin.com timed out; Hidde van der Ploeg, Simon Støvring, Thomas Ricouard and Flutter figures such as Felix Angelov or Remi Rousselet were not checked.

## 2. How do indie app makers and mobile engineers present apps on personal or studio sites?

### Takeaway
There are two clear models: the catalogue (icon, name, one line, price/platform badges, official store badge) and the blog-first site where apps appear only in the bio and in posts. Hard numbers and press quotes live on per-app pages, not on the personal home page; several of the best-known indie developers show almost no proof on their home page at all.

### Cited Findings
- **Sindre Sorhus, apps index**. Header "Quality Crafted Apps" with a stats row: "64 apps", "13 years of craft", "6M+ users", "10K+ support emails answered". Filter chips (Free, Paid, Setapp, Menu Bar, iPhone & iPad, Apple Watch, Shortcuts, Dev Tools). A "Featured" block of four, then "More Apps"; each entry is small icon, bold name, one-line tagline, and price and platform badges ("Paid", "Free Trial", "Open Source", "macOS, iOS, watchOS, visionOS"). — [sindresorhus.com/apps](https://sindresorhus.com/apps)
- **David Smith, apps page**. Intro: "These are some of the many apps I've made. Enjoy!" Five apps, each a block separated by a rule: tappable icon, name with a "FREE" label, one paragraph, official App Store badge. Widgetsmith carries an award badge linking to a MacStories article; Watchsmith a "Works with Health" badge. Support contacts sit above the list. Home page header reads "David Smith, Independent iOS Developer" and is otherwise a blog feed. — [david-smith.org/apps](https://www.david-smith.org/apps), [david-smith.org](https://www.david-smith.org/)
- **Christian Selig**. One sentence does all the positioning: "I'm an iOS developer and creator of Pixel Pals, Apollo, and other apps!" Apps are plain links in the bio; no badges, download counts or press quotes; the rest is a blog feed with hero images. — [christianselig.com](https://christianselig.com/)
- **Not Boring Software (andy.works redirects here)**. Opens "Playful software for life's boring routines." Six apps in a "Let's Play" grid, each with thumbnail, tagline and a catalogue code such as APPx006; skins get SKU codes such as SKNx009. No awards, user numbers or press quotes on the page; a single "Get Apps" button points to an Apple bundle page. — [notbor.ing](https://notbor.ing/)
- **Lux (Halide, Kino, Spectre, Orion)**. "Our apps" is four text cards with name and one-line tagline (Halide: "The best pro camera iPhone and iPad"), linking to each app's own domain rather than to the App Store; no awards or press quotes on the studio page; the blog of long camera reviews is the main content. — [lux.camera](https://www.lux.camera/)
- **Flighty (product site)**. Headline "Get the truth when you travel"; one awards line (Apple Design Award Winner 2023, App of the Year finalist 2023); short pull quotes credited to individuals (e.g. David Pogue: "Often tells me about delays before the airline does!"); "+3 million users"; no star rating; sample notification cards ("Gate changed", "Delayed 45m") instead of feature paragraphs; footer "Made with love in Austin, Barcelona and Oslo." — [flighty.com](https://flighty.com/)
- **Sindre Sorhus, Velja page**: store badge beside a "Free Trial" label, "130K+ downloads", QR code for phone hand-off, press quotes with years, a rating line of 4.9/5 from 963 US ratings, and an "Older Versions" section. — [sindresorhus.com/velja](https://sindresorhus.com/velja)
- **Benji Taylor**. "Software" list shows each project with name, one line, and an unlabelled figure (Stageshow 29K, Drawesome 85K, Liveline 6.3M, Agentation 48.6M). "Work" is a company / role / years list with products nested under the company and an "Acquired" label. — [benji.org](https://benji.org/)
- **Code with Andrea (Flutter)**. Social proof as two exact lines: "Join 22K+ Flutter developers" and "Over 4,500 enrolled students"; eight named testimonials; nav includes "Hire Me" and a day/night toggle. — [codewithandrea.com](https://codewithandrea.com/)
- A commercial guide advises each app entry carry an icon, one-line pitch, screenshots, a working App Store link and a short maker story, and to list only live apps. **(search result only, not opened)** — [vp0.com](https://vp0.com/blogs/indie-hacker-ios-app-portfolio-template)
- A portfolio guide notes Apple allows up to 10,000 external testers through a public TestFlight link, and that a "Coming Soon" badge or dead App Store link is worse than no link. **(search result only, not opened)** — [slategit.com](https://slategit.com/blog/mobile-developer-portfolio-without-an-app-store-listing)

### Inferences
- For an employed senior developer with shipped consumer apps, the closest fit is Sindre Sorhus's index pattern scaled down: a four-number stats row, then per-app rows with icon, one line, platform badges and official store badges, with rating and download figures on the detail page in a summary box.
- State what a number measures. Benji Taylor's unlabelled figures and Flighty's "+3 million users" show the two ends; labelled numbers with a date are more credible for a hiring reader.
- A QR code next to the store badge is a practical desktop-to-phone hand-off that matches a phone-mockup site.
- Flighty's use of real notification cards as the hero suggests showing the app's most characteristic UI moment rather than a full-screen screenshot.

### Gaps
- No TestFlight link was seen on any site opened; the TestFlight point comes only from an unopened guide.
- Screenshot-versus-video choices could not be verified (text fetch only). Not Boring, Lux and Flighty pages did not expose this in text.
- No site opened showed a live App Store rating widget on a personal home page; only Velja's static rating line.
- jordibruin.com (timeout), Tapbots, Iconfactory and Flutter-specific indie studios were not checked.

## 3. Which micro-interactions and details are repeatedly praised, where are they seen, and how are they built?

### Takeaway
The 2025–2026 consensus from design engineers is restraint: fast (under 300ms), purposeful, interruptible motion, plus static typographic details (balanced wrapping, tabular numbers, concentric radii). View transitions became usable everywhere in October 2025 and are the main new building block, but custom transitions need manual reduced-motion handling.

### Cited Findings

**View transitions**
- Same-document view transitions were described as "about to become Baseline Newly available" with Firefox 144 (stable 14 Oct 2025); support listed as Chrome 111, Edge 111, Safari 18, Firefox 144. Firefox's first implementation lacks view transition types. `match-element` auto-naming shipped in Chrome 137; nested groups from Chrome 140; scoped transitions via `element.startViewTransition()` listed for Chrome 147 only. — [Chrome for Developers, "View transitions in 2025" (Bramus, 8 Oct 2025)](https://developer.chrome.com/blog/view-transitions-in-2025)
- Josh Comeau uses the API for a page cross-fade and a header that slides when its position changes, via a custom Link wrapping `next/link`; he keeps Framer Motion for small interactions because view transitions "don't handle interrupts gracefully." — [joshwcomeau.com](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- Five production patterns: wrap filter/tab/sort updates in `document.startViewTransition` (fetch first, since awaiting inside the callback freezes the snapshot); shared-element morph by giving the card image and detail hero the same unique `view-transition-name`; cross-document with `@view-transition { navigation: auto; }` and no JavaScript; theme-toggle circular wipe by animating `clip-path: circle()` on `::view-transition-new(root)` from the click point to the farthest corner; and skip it for drag and continuous streams. — [RAXXO Studios on DEV (21 May 2026)](https://dev.to/raxxostudios/view-transitions-api-5-patterns-i-use-across-raxxo-sites-in-2026-3ki6)
- Same article: custom `::view-transition-*` animations must be gated for reduced motion manually; the author learned this when a user found the wipe nauseating. It also claims the browser honours `prefers-reduced-motion` for the default cross-fade (not confirmed against a primary source; gate everything manually). — [RAXXO Studios on DEV](https://dev.to/raxxostudios/view-transitions-api-5-patterns-i-use-across-raxxo-sites-in-2026-3ki6)
- A CodePen by Jhey Tompkins shows the theme switch wrapped in a view transition with a polygon clip-path and an instant fallback. **(search result only, not opened)** — [codepen.io/jh3y/pen/MWzdvwL](https://codepen.io/jh3y/pen/MWzdvwL)

**When not to animate**
- Emil Kowalski: ask the purpose first; delight suits rare interactions; keyboard-triggered actions: "You should never animate them"; "UI animations should generally stay under 300ms" (a 180ms dropdown feels better than 400ms); Raycast has no open animation; tooltips delay on first open, then neighbours open instantly. Marketing pages are the stated exception. — [emilkowal.ski/ui/you-dont-need-animations](https://emilkowal.ski/ui/you-dont-need-animations)

**Static details (Jakub Krehel, "Details that make interfaces feel better")**
- `text-wrap: balance` on titles and `text-wrap: pretty` on paragraphs; concentric radius (outer = inner + padding); `-webkit-font-smoothing: antialiased`; `font-variant-numeric: tabular-nums` for changing digits; transitions (interruptible) for interactions and keyframes for one-off sequences; staggered enter with `opacity`, `blur(8px)` and `translateY(8px)`, 900ms, 200ms between sections; exits softer than entrances; optical alignment; layered `box-shadow` starting `0 0 0 1px rgba(0,0,0,0.06)` instead of borders; `outline: 1px solid rgba(0,0,0,0.1)` with `outline-offset: -1px` on images. — [jakub.kr](https://jakub.kr/writing/details-that-make-interfaces-feel-better)

**Reduced motion**
- Josh Comeau (updated 29 April 2026): put transitions inside `@media (prefers-reduced-motion: no-preference)` so the default is no motion; use a `usePrefersReducedMotion` hook for JS animation; on SSR default to reduced motion on first render; avoid a global near-zero-duration rule; replace movement with fades rather than removing everything. — [joshwcomeau.com/react/prefers-reduced-motion](https://www.joshwcomeau.com/react/prefers-reduced-motion/)

**Command palette / ⌘K**
- Chris Banes's header has a ⌘K search shortcut. — [chrisbanes.me](https://chrisbanes.me/)
- Paco Coursey lists ⌘K (cmdk, "composable command menu React component") as a project. — [paco.me](https://paco.me/), [github.com/pacocoursey/cmdk](https://github.com/pacocoursey/cmdk) (repository link seen on his page, not opened)
- A 2026 Next.js portfolio write-up lists a command palette with cursor-proximity effects. **(search result only, not opened)** — [karanjot.vercel.app](https://karanjot.vercel.app/blog/building-my-portfolio)

**Other details seen firsthand**
- Search clear animation: the trash icon deletes the term with a delay so the bin appears to be "gobbling up each character"; arrow icons stretch on hover; a footer "Disable sounds" control; media queries in rem so layout follows the user's font size. — [joshwcomeau.com](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- Playback-speed toggle (1x/0.5x) on interaction clips and a press-to-play sound list. — [benji.org/honkish](https://benji.org/honkish)
- Three-state theme control labelled Light / Auto / Dark. — [pepelsbey.dev](https://pepelsbey.dev/)
- Availability block "Open to new work" with Remote / Full-time / Part-time / Project-based, and a "Classic version" link to the old site at `/v1`. — [izzycode-two.vercel.app](https://izzycode-two.vercel.app/)
- Footer links "Source", "llms.txt" and "sitemap". — [brianlovin.com](https://brianlovin.com/)
- Footer "Versions" link and an "Install app" (PWA) prompt. — [luvor.github.io](https://luvor.github.io/)
- Printable A4 résumé at `/resume` per language using `window.print()` rather than a PDF library. — [cv-air README](https://gitea.com/IzzyAIR/cv-air)
- "Scroll to top" arrow in the footer. — [chrisbanes.me](https://chrisbanes.me/)
- In the January 2026 "Ask HN: Share your personal website" thread (950 points, 2,386 comments), the most praised sites were desktop-OS recreations; concrete criticism was about small page margins, a page jump on load and a non-working control. — [news.ycombinator.com/item?id=46618714](https://news.ycombinator.com/item?id=46618714) (first 100,000 characters read)

### Inferences
- For a case-study index with search and a phone mockup, the highest-value uses of view transitions are the filter/search result update and a shared-element morph from the card screenshot to the detail-page mockup; both degrade to an instant change.
- Because the site is a marketing surface, Emil Kowalski's exception applies to the hero and case-study entrances; search, language switching and tab taps should stay instant or under 200ms.
- `tabular-nums` matters for metric rows, and `text-wrap: balance` matters more than usual on a trilingual site because Russian and Uzbek headings break differently from English.
- A language switch is a good candidate for a cross-document cross-fade so the layout does not appear to jump between scripts.

### Gaps
- No firsthand example or build write-up was found for a local-time or availability clock, a copy-email button, cursor effects, or scroll-linked reading progress; searches returned only template repositories. The copy-email pattern was seen only in a search summary of an open-source portfolio.
- Sound design: only the existence of Josh Comeau's "Disable sounds" control and Honk's sound list was confirmed; no 2025–2026 build write-up was opened.
- chanhdai.com exposed only its section list to the fetch (About, Experience, Education, Projects, Recognition, Components, Blocks, Craft, Blog, Bookmarks); its interactive details are unverified.
- "Repeatedly praised" is supported by practitioner articles and one HN thread, not by any survey.

## 4. What copywriting patterns work?

### Takeaway
Top personal sites open with one first-person sentence of roughly 8–15 words that names the craft and the object, follow with employer and product names as links, and use few but specific numbers. A "now" block, a colophon and a one-line footer are the common personality devices.

### Cited Findings

**One-line positioning (all quoted from the live pages)**
- "I'm an iOS developer and creator of Pixel Pals, Apollo, and other apps!" — [christianselig.com](https://christianselig.com/)
- "I design and build software products." followed by "I write about what I learn here." — [ryanwesley.com](https://ryanwesley.com/)
- "Helping developers build through libraries, tools, and sharing what I learn." — [chrisbanes.me](https://chrisbanes.me/)
- "I'm a software designer living in New York, currently making AI products at Notion." — [brianlovin.com](https://brianlovin.com/)
- "Staff Software Engineer. I lead engineering teams and build products end to end, from architecture to interface." — [izzycode-two.vercel.app](https://izzycode-two.vercel.app/)
- "One designer. Six disciplines. From idea to working product." — [luvor.github.io](https://luvor.github.io/)
- "Crafting interfaces." — [paco.me](https://paco.me/)
- "I'm an engineer and writer." and later "My life's work is to make technology easy to understand and interesting to learn about." — [leerob.com](https://leerob.com/)
- "Hey! I'm Anthony Fu, a fanatical open sourceror and design engineer." — [antfu.me](https://antfu.me/)
- "I'm a frontend developer in love with the Web, browsers, bicycles, and podcasting." — [pepelsbey.dev](https://pepelsbey.dev/)
- Title only, no tagline: "David Smith, Independent iOS Developer"; "Design Engineer" under Emil Kowalski's name; Benji Taylor shows only his name. — [david-smith.org](https://www.david-smith.org/), [emilkowal.ski](https://emilkowal.ski/), [benji.org](https://benji.org/)
- Product-level: "Get the truth when you travel"; "Playful software for life's boring routines." — [flighty.com](https://flighty.com/), [notbor.ing](https://notbor.ing/)

**Specific numbers**
- "64 apps", "13 years of craft", "6M+ users", "10K+ support emails answered". — [sindresorhus.com/apps](https://sindresorhus.com/apps)
- "Join 22K+ Flutter developers"; "Over 4,500 enrolled students". — [codewithandrea.com](https://codewithandrea.com/)
- "5,883 entries, works offline"; Lighthouse 100/100/96/100. — [luvor.github.io](https://luvor.github.io/)
- Over 2.6 billion characters typed; 170 million Honks sent. — [benji.org/honkish](https://benji.org/honkish)

**Section naming and lists**
- Emil Kowalski: Today, Projects, Writing, More. Paco Coursey: Building, Projects, Writing, Now, Connect. Benji Taylor: Work, Software, Writing, Elsewhere. Anthony Fu uses label lines: "Working at", "Creator of", "Recent work", "Core team of", "Maintaining". — [emilkowal.ski](https://emilkowal.ski/), [paco.me](https://paco.me/), [benji.org](https://benji.org/), [antfu.me](https://antfu.me/)
- Project rows are name plus one line, e.g. "Sonner: An opinionated toast component for React." — [emilkowal.ski](https://emilkowal.ski/)

**Now pages**
- A /now page shares "what this person is focused on at this point in their life", framed as "what you'd tell a friend you hadn't seen in a year"; the directory is run by Derek Sivers. — [nownownow.com/about](https://nownownow.com/about)
- Paco Coursey's "Now" block is a short paragraph on current interests (typography, motion design, copywriting, performance) and music playlists. Emil Kowalski's equivalent is a "Today" section naming his current project and past employers. — [paco.me](https://paco.me/), [emilkowal.ski](https://emilkowal.ski/)

**Colophon and footer lines**
- Maggie Appleton's colophon opens: "A colophon is a nobby designer word for 'how this site was made'." It lists typefaces (Canela Display, Canela Text, Lato), stack (Astro, MDX, Motion), hosting (Vercel) and workflow. — [maggieappleton.com/colophon](https://maggieappleton.com/colophon)
- Three-line footer colophon: "Handcrafted by me" (links to the repository), "Designed by Mark Shakhov", "Powered by Eleventy". — [pepelsbey.dev](https://pepelsbey.dev/)
- Footer mottos: "Pray at the altar of hard work." (Paco Coursey); "Made with love in Austin, Barcelona and Oslo." (Flighty); copyright span "© 2001...2026" (Ilya Birman). — [paco.me](https://paco.me/), [flighty.com](https://flighty.com/), [ilyabirman.net](https://ilyabirman.net/)
- Case-study headings as copy: "The ask", "The catch", "What changed", "If you're next", "Roll credits". — [verygood.ventures/success-stories/hamilton](https://verygood.ventures/success-stories/hamilton/)

### Inferences
- The most reusable sentence shape is "I'm a [role] and [maker of named products]" (Selig) or "[Role]. I [verb] [object] end to end, from X to Y" (Aliev). Both translate cleanly into Russian and Uzbek because they avoid idiom and wordplay.
- A four-number strip works when each number is a different kind of proof (count, years, users, service), as on Sindre Sorhus's page; Aliev's strip (frameworks, technologies) is weaker because it counts tools rather than outcomes.
- Short, well-known engineers can drop the tagline entirely; a job-seeking or lesser-known senior developer should not copy that minimalism.
- A footer colophon line naming the font and stack is a low-cost credibility detail for an engineer's site.

### Gaps
- No A/B or measured evidence on which copy patterns convert; all of this is observation of respected sites.
- No Russian- or Uzbek-language positioning lines were collected, since the Russian versions of the bilingual sites were not opened.

## 5. How do the best multilingual personal sites handle language switching, Latin/Cyrillic typography, hreflang and layout?

### Takeaway
The common pattern is default language at the root with the others in subdirectories (`/ru/`, `/uz/`), a compact code switcher in the nav, and one typeface family with native Cyrillic. Google requires every language version to list itself and all others in hreflang or the annotations are ignored. For Uzbek the specific risk is the oʻ/gʻ modifier character, which must be checked in the chosen font.

### Cited Findings

**Live multilingual personal sites**
- **Izzatilla Aliev (Tashkent), EN / RU / UZ**. Switcher labelled EN, RU, UZ in a sticky nav. English at `/`, Russian at `/ru/`, Uzbek at `/uz/`; résumé at `/resume`, `/ru/resume`, `/uz/resume`. Copy lives in typed bundles `en.ts`, `ru.ts`, `uz.ts` read through `getContent(lang)` ("Hand-rolled — typed bundles per locale"); "Adding a fourth language = one new file". Stack: Astro 5, Tailwind 3, "Zero React"; fonts "Geist + Geist Mono, self-hosted". — [gitea.com/IzzyAIR/cv-air](https://gitea.com/IzzyAIR/cv-air), live at [izzycode-two.vercel.app](https://izzycode-two.vercel.app/) (the README's other address, cv.izzyaliev.dev, did not resolve)
- **Islambek Chynybekov (Astana), EN / RU**. A single "RU" link in the top nav while viewing English; case studies under an `/en/` path. — [luvor.github.io](https://luvor.github.io/)
- **Ilya Birman, EN / RU on separate domains**. The switcher is a small "ру" link in the nav that goes to ilyabirman.ru; the English site is ilyabirman.net. — [ilyabirman.net](https://ilyabirman.net/)
- **Anthony Fu**. English-only site that labels links in the target language ("中文推", "日本語", and a Chinese-language sponsor button). — [antfu.me](https://antfu.me/)
- An Uzbek company site offers a four-way selector: O'zbek, Ўзбек, Русский, English. **(search result only, not opened; site not identified)**
- A Tashkent frontend developer's portfolio at yusupovfurqat.uz has a Russian page title ("Портфолио веб-разработчика"); nothing else was retrievable. — [yusupovfurqat.uz](https://yusupovfurqat.uz/)
- In a November 2024 r/FlutterDev thread on portfolio sites, one commenter's first suggestion was to add localization. **(search result only; the mirror did not load)** — [thread mirror](https://axebps-redlib.hf.space/r/FlutterDev/comments/1gme0jk/show_me_your_portfolio_websites_flutter_devs)

**hreflang and URL structure (Google Search Central)**
- Three equivalent methods: HTML `<link>` tags, HTTP `Link` headers, XML sitemap; using more than one gives no extra benefit. — [Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions)
- "Each language version must list itself as well as all other language versions." and "If two pages don't both point to each other, the tags will be ignored." — [Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions)
- `x-default` marks the fallback for unmatched languages and needs no language code. — [Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions)
- Codes are ISO 639-1 language plus optional ISO 3166-1 Alpha-2 region; ISO 15924 script codes are supported (the doc's examples are `zh-Hant` and `zh-Hans`); region-only codes are invalid; alternate URLs must be fully qualified with protocol and need not share a domain. — [Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions)
- Google does not use the HTML `lang` attribute or the URL to determine page language; it detects language algorithmically. — [Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions)

**Fonts with Cyrillic**
- **Geist**: release 1.1.0 (29 Nov, year not shown) states "Sans and Mono now support the following languages: Belarusian, Bulgarian, Chechen, … Russian, Serbian, Ukrainian, and Uzbek." Release 1.4.0 (25 Sep) "Added missing stylistic set for Cyrillic glyphs." Release 1.7.0 (29 Jan) "introduces a redesigned Cyrillic script for all Geist and Geist Mono styles." Latest release seen is v1.10.0 (10 Dec). — [github.com/vercel/geist-font/releases](https://github.com/vercel/geist-font/releases?page=2). A search summary attributed the language list to 1.0.0; the releases page shows it under 1.1.0.
- Geist on Fontsource: 513 languages, Latin and Cyrillic, `wght` 100–900, normal and italic, OFL-1.1, font files version 1.800, updated 2 Dec 2026. — [fontsource.org/fonts/geist](https://fontsource.org/fonts/geist/about)
- Geist Serif has no Cyrillic yet; Vercel says it is planned. **(search result only, not opened)** — [vercel.com/blog/introducing-geist-serif](https://vercel.com/blog/introducing-geist-serif)
- **Onest**: variable `wght` 100–900, Latin and Cyrillic, 896 languages listed, designers Dmitri Voloshin and Andrey Kudryavtsev, OFL-1.1, version 2.001. — [fontsource.org/fonts/onest](https://fontsource.org/fonts/onest/about)
- **Golos Text**: variable `wght` 400–900 (no light weights), Latin and Cyrillic, 482 languages, designers Alexandra Korolkova and Vitaly Kuzmin, released by Paratype in 2019, OFL-1.1, version 2.005. — [fontsource.org/fonts/golos-text](https://fontsource.org/fonts/golos-text/about)
- **Manrope**: variable `wght` 200–800, Latin and Cyrillic (Greek listed as a language), 454 languages, designer Mikhail Sharanda, OFL-1.1, version 4.505. No italic was listed. — [fontsource.org/fonts/manrope](https://fontsource.org/fonts/manrope/about)
- **Inter**: "over 2000 glyphs covering 147 languages", includes Greek and Cyrillic; features `tnum`, `case`, `zero`, `ss02` (disambiguation), `cv01`–`cv13`; text and display optical designs; version 4.1; OFL-1.1. — [rsms.me/inter](https://rsms.me/inter/)

**Uzbek-specific typography**
- Oʻ and Gʻ are a base letter plus U+02BB (modifier letter turned comma), not precomposed characters; writers commonly substitute U+0027 or U+2018, which is incorrect because U+2018/U+2019 serve as quotation marks in Uzbek Latin; the glyph may differ from the quote glyph or be missing depending on the font. **(search result summary of Wikipedia; pages not opened)** — [en.wikipedia.org/wiki/O%CA%BB](https://en.wikipedia.org/wiki/O%CA%BB), [en.wikipedia.org/wiki/G%CA%BB](https://en.wikipedia.org/wiki/G%CA%BB)
- type.today (Adelina Shaydullina, 4 Dec 2023): Oʻ and Gʻ use the okina, "a letter rather than diacritics"; phone keyboards usually lack it, so a straight single quote is substituted, which the article calls incorrect though no standard is settled; check spacing between O/G and the okina so it is "not too loose"; in some families the okina differs in size from a quotation mark. A 2023 proposal would replace these with tilde/breve forms and Ch/Sh with Ç/Ş. — [type.today/en/journal/uzbek](https://type.today/en/journal/uzbek)

### Inferences
- The site's three languages map to `hreflang="en"`, `"ru"`, `"uz"` plus `x-default`; every page, including each case study, needs the full reciprocal set and absolute URLs. If an Uzbek Cyrillic version were ever added, the script-code form would be `uz-Cyrl` by analogy with Google's `zh-Hans` example; Google's doc does not mention `uz-Cyrl` explicitly.
- Since Google ignores `lang` for targeting but browsers use it for hyphenation, quotes and font selection, set `<html lang>` correctly anyway.
- Font choice by need: Geist or Inter if tabular figures and a neutral engineering tone matter; Onest for the widest weight range with Cyrillic drawn by Cyrillic-native designers; Golos Text only if no light weights are needed; Manrope lacks italics. The only trilingual EN/RU/UZ portfolio found uses self-hosted Geist.
- Uzbek Cyrillic letters ў, қ, ғ, ҳ and the Latin U+02BB are not guaranteed by a "Cyrillic" or "Uzbek" label. Before committing, render "oʻzbek, gʻoya, Oʻ, Gʻ" in the chosen font at every weight and confirm the web-font subset served actually contains U+02BB (it may sit in a `latin-ext` or separate subset, causing fallback-font glyphs mid-word). This subsetting point is my inference; no source opened confirms which subset holds U+02BB for any of the five fonts.
- Layout expansion: Russian strings are typically longer than English and Uzbek Latin uses digraphs and the okina; nav labels, buttons, metric labels and phone-mockup captions should be sized by the longest of the three, with `text-wrap: balance` on headings. This is general practice, not sourced from the pages opened.
- Showing the other languages' labels in their own script ("Русский", "Oʻzbekcha") or as compact codes (EN / RU / UZ) are both live patterns; the code form is what the Tashkent example uses.

### Gaps
- No firsthand confirmation of U+02BB or Uzbek Cyrillic glyph coverage in Inter, Manrope, Golos Text, Onest or Geist. Geist's release notes name Uzbek as supported, without saying which script.
- Google Fonts specimen pages were not opened; subset names (cyrillic, cyrillic-ext, latin-ext) are unverified for all five fonts.
- hreflang tags on the example portfolios could not be inspected (the fetch returns text, not `<head>`).
- No well-known engineer with a polished trilingual portfolio was found; the two Central Asian examples are individual developers' sites found by search, not widely cited references. Vadim Makeev's site showed no language switcher.
- No source was found on language-switcher behaviour details (remembering choice, staying on the same page, `Accept-Language` redirects).

## 6. What do hiring managers and senior engineers say in 2025–2026 about convincing mobile portfolios?

### Takeaway
New, attributable evidence is thin. The named 2025–2026 sources agree on live store links, clear statement of personal contribution in team projects, decisions and trade-offs over feature lists, and a few finished projects; most of what ranks in search is unsourced vendor content.

### Cited Findings
- **Keith Kipkemboi, Contra, 12 June 2025**, on evaluating iOS portfolios: "Developers who provide App Store links show confidence in their work."; download the apps and test edge cases such as poor connectivity; look for "case studies or project descriptions" explaining specific challenges and reasoning; on team projects the candidate should "clearly articulate what they personally built or improved"; check native feel and respect for system settings such as dark mode; example outcomes given are reducing launch time by 70% through caching and fixing an onboarding flow that lost 40% of users. Red flags: tutorial projects, buggy apps, vague contribution descriptions. Ratings are not mentioned as a criterion. — [contra.com](https://contra.com/p/vlqe7UvL-beyond-the-code-how-to-effectively-evaluate-an-i-os-developers-portfolio-in-2025)
- **Natalia Jackson, Hyperskill blog, 8 June 2026**: "Certificates are easy to acquire"; READMEs should explain decisions and trade-offs; each project should be one you can discuss for "thirty minutes" including what you would change; three to five well-built projects beat ten mediocre ones. The article is promotional and cites no data. — [hyperskill.org](https://hyperskill.org/blog/post/building-a-developer-portfolio-in-2026-what-actually-gets-attention)
- A recruiter guide says engineers who shipped their own apps show product thinking and completion ability and should not be overlooked for lacking big-company experience. **(search result only, not opened)** — [recruiter.daily.dev/roles/ios-engineer](https://recruiter.daily.dev/roles/ios-engineer)
- An interview guide argues recall questions no longer discriminate: "A developer who has never shipped a production app can now answer your memory-management question as fluently as one who has shipped ten." **(search result only, not opened)** — [fullscale.io](https://fullscale.io/blog/ios-developer-interview-questions/)
- A vendor post suggests asking how a candidate found the cause of a slowdown in an app they owned, expecting a named tool such as Instruments or MetricKit. **(search result only, not opened)** — [forasoft.com](https://www.forasoft.com/blog/article/what-ios-developer-should-know-to-get-hired-223)
- A guide proposes per-project order: client/product overview, problem, approach, stack, architecture, challenges and decisions, results and metrics. **(search result only, not opened)** — [gitnexa.com](https://www.gitnexa.com/blogs/mobile-app-development-case-studies)
- A search summary cited a 2025 report giving median crash-free rates of 99.91% on iOS and 99.80% on Android and noting user-level rates run lower than session-level. **(search result only; the specific source page was not identified or opened)**
- A freelancer profile reports crash-free sessions rising from 65% to 98% with the person's role stated. **(search result only, not opened)** — [contra.com/mohsin_ali_2za48ien](https://contra.com/mohsin_ali_2za48ien)
- Community signal: the "Ask HN: Share your personal website" thread drew 950 points and 2,386 comments; feedback there was about craft defects (margins, load jump, broken control), not content. — [news.ycombinator.com/item?id=46618714](https://news.ycombinator.com/item?id=46618714)

### Inferences
- Because AI makes recall answers and tutorial-level code cheap, the differentiators the sources converge on are things only a shipped app produces: a live store link, a named debugging tool in a performance story, and a metric with its unit of measurement (session-level versus user-level crash-free rate).
- For each case study, a one-line "My part" statement and a named team size directly address the most repeated red flag (vague contribution).
- When quoting crash-free or retention numbers, state the measurement basis and period; the benchmark figures above suggest readers will compare against roughly 99.8–99.9%.
- A site with search, three languages and a phone mockup is itself evidence of craft, so defects of the kind HN commenters flag (layout jump on load, dead controls) cost more than missing features.

### Gaps
- No 2025–2026 named talk, conference session or first-person post by a recognised mobile hiring manager or senior iOS/Android/Flutter engineer on portfolio evaluation was found. Searches for r/iOSProgramming, r/androiddev and r/FlutterDev threads from 2025–2026 returned nothing usable; the only Reddit thread surfaced was from November 2024 and its mirror did not load.
- Statistics circulating in search results ("43% higher in technical assessments" attributed to a Hired report; "3–5 projects outperform 10+" attributed to unnamed surveys) could not be traced to a primary source and should not be used.
- No evidence was found on whether hiring readers open non-English versions of a portfolio or how multilingual presentation affects evaluation.
