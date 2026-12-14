# Ship your portfolio like a flagship app

Between 2024 and 2026 the most celebrated personal portfolios took one of two forms. Some are extremely polished explorable worlds, such as **Bruno Simon's "folio 2025"**, a driveable WebGPU island that won Awwwards Site of the Month in January 2026. The rest are restrained editorial sites built around one signature interaction. I found **no mobile developer among the award winners**. Mobile developers' creative portfolios fall into two groups. One is phone-OS clones, which have become a cliché. The other is Flutter or Compose-Wasm "skill flexes", which make visitors download roughly **11 MB of Wasm** before anything appears. The opening for a standout mobile portfolio follows from that gap. It should feel mobile-native, prove that you ship, run real app UI in the browser, and still load as fast, crawlable HTML. That last point matters because recruiters decide in seconds and many never open portfolio links. I propose seven distinct concepts below. The recommended build combines three of them. The backbone is **"App Store of Me"**, which presents your apps as product pages with version histories and defensible metrics. On top of it sit a **platform-faithful phone shell** and **one or two real app UIs you can tap to run**: compiled Flutter or Compose builds if you have them, scrubbable simulator recordings if your apps are native-only. Underneath everything is a plain "recruiter lane" that works without JavaScript.

## Award winners split between playable worlds and one-gesture editorial craft

Awwwards has **no "Portfolio of the Year" award**. Portfolios are recognized through monthly **Portfolio Honors**, which are usually followed by a Developer Award and then a Site of the Day (SOTD) or Site of the Month (SOTM). The closest annual honor is Independent of the Year, which motion-focused creative developer **Jesper Landberg** won in 2024 ([Awwwards Annual Awards 2024](https://awwwards.com/annual-awards-2024)). The Portfolio-category listing shows a steady stream of personal winners: Grégory Lallé (SOTD Oct 2024), Antoine Wodniack (SOTD Dec 2024), Gianluca Gradogna (Jan 2025), bleibtgleich (Mar 2025), Olha Lazarieva (Oct 2025), Elliott Mangham and Artiom Yakushev (Dec 2025), Pacôme Pertant (Jun 2026), Thomas Carré's NOTHIN' (Aug 2026), and Landberg again (Sep 2026). Studios such as Metalab, Phantom.Land and Lama Lama take a large share of the category ([Awwwards Portfolio winners](https://www.awwwards.com/websites/winner_category_portfolio/)). The 2025 annual-award pages did not render during research, so 2025's annual winners remain unverified.

| Portfolio | URL | Top recognition | What it demonstrates |
|---|---|---|---|
| Bruno Simon, folio 2025 | https://bruno-simon.com | Portfolio Honors Dec 2025, **SOTM Jan 2026** | Playable 3D world, WebGPU/TSL, light multiplayer |
| Jesper Landberg | http://jesperlandberg.com | Independent of the Year 2024; SOTD Sep 2026 | Motion craft |
| Antoine Wodniack | https://wodniack.dev/ | SOTD Dec 12, 2024 | Creative-dev polish |
| Gianluca Gradogna '25 | https://gianlucagradogna.com/ | SOTD Jan 23, 2025 | Designer + developer collaboration |
| bleibtgleich | https://www.bleibtgleich.com/ | SOTD Mar 2025 ('25 brutalist) | Yearly rebuild ('26 turned minimalist) |
| Elliott Mangham | https://elliott.mangham.dev | Portfolio Honors Nov 2025 | Developer Award craft |
| NOTHIN' (Thomas Carré) | https://www.noth.in | SOTD Aug 10, 2026 | Developer Award craft |

Sources: [Awwwards Portfolio winners](https://www.awwwards.com/websites/winner_category_portfolio/); [Bruno Simon case study](https://www.awwwards.com/brunos-portfolio-case-study.html); [Codrops on bleibtgleich'26](https://tympanus.net/codrops/2026/09/23/bleibtgleich26-a-180-turn-from-brutalism-to-minimalism/). The concepts behind several of these winners were not documented in the research.

The best-documented winner shows what top recognition takes now. Simon's 2025 rebuild keeps his 2019 idea, a car you drive around an island, at a much larger scale. **Projects appear as 3D objects rather than HTML**. Weather, seasons and the day/night cycle are **identical for every visitor at the same moment**. Visitors can leave moderated "whispers", which are screened with OpenAI's free moderation model and capped at 30. There is also a lap-time leaderboard that resets daily, and achievements unlock car skins. It runs on **Three.js WebGPU through TSL with an automatic WebGL fallback**, has a dedicated mobile quality preset, uses three commissioned soundtracks, and took **"a little over a year"** to build, with a public devlog series ([Awwwards case study](https://www.awwwards.com/brunos-portfolio-case-study.html)).

Seven big-idea archetypes recur across 2024–2026:

- **Explorable worlds or games**, such as Simon's island.
- **Retro computer or OS desktops.** Most are derivatives of Henry Heffernan's iframe-in-a-CRT technique ([three.js forum](https://discourse.threejs.org/t/3d-portfolio-inspired-by-henry-heffernans-portfolio/84457)).
- **Walk-through rooms**, such as davesocozy's 3D house ([three.js forum](https://discourse.threejs.org/t/davesocozy-my-art-portfolio-and-print-shop-as-a-3d-house-you-walk-through/95566.md)).
- **Swiss editorial layouts with one 3D gesture**, such as Corentin Bernadou's interactive rulers ([Abduzeedo](https://abduzeedo.com/node/89093)).
- **Brutalist glitch**, such as Eloy Benoffi's ([Codrops](https://tympanus.net/codrops/2025/10/15/from-blank-canvas-to-mayhem-eloy-benoffis-brutalist-glitchy-portfolio-built-with-webflow-and-gsap/)).
- **Sound-driven sites**, such as Maria Vasilyeva's site that "becomes a melody" ([Codrops Oct 2026](https://tympanus.net/codrops/2026/10/)).
- **Signature gallery mechanics**, such as Mathias Adolfsson's barrel gallery ([Codrops](https://tympanus.net/codrops/?p=125103)).

The yearly rebuild, which Lynn Fisher began by redesigning lynnandtonic.com from a blank CSS file every year, has become a meta-concept of its own ([web.dev](https://web.dev/community-highlight-lynn-fisher/)). The pattern among winners is clear. Generic 3D scenes rarely win. Either the world is executed obsessively, or the site is quiet and spends its whole budget on one unforgettable interaction.

## Mobile developers have one crowded idea and one expensive one

The dominant creative move among mobile developers is the **phone-OS simulation**. In **Paul Leung's "HomeOS"** (Feb 2026), a React "operating system" sits inside a procedurally modeled 3D phone. Its Settings app actually changes the wallpaper and language, and it includes a Galaxy Flip fold animation with hinge physics. It is built with React 19, React Three Fiber, Drei's `<Html>` occlusion, Tailwind and Framer Motion ([DEV.to](https://dev.to/paul_leung_dcbf90b7c5de1f/mobile-developer-portfolio-1bke)). Nihir Shah's Next.js "smartphone simulation" adds toggles for Android/iPhone and "iOS 26" ([live site](https://nihir-mobile-portfolio.vercel.app)). Other examples include Puvi OS ([GitHub](https://github.com/puviiosdev/puvi-portfolio)), an animated Dynamic Island navigation ([Step1 gallery](https://step1.dev/gallery/OXrq1ov1vI37xgjUSWDGs)), and a long tail of macOS-GUI clones ([playground-macos](https://github.com/Renovamen/playground-macos)). The genre is now crowded enough to attract skepticism. A Windows XP portfolio on Show HN drew the comment **"What are you trying to show off?"** ([HN](https://hn.svelte.dev/item/48612095)). Almost all of these clones are written in React rather than the developer's own mobile stack, so they prove web skills more than platform taste.

The second creative move is the **stack flex**, where the portfolio is built in Flutter web or Compose Multiplatform for Wasm. Ali Zeynali's site uses Material 3 window size classes and a color scheme generated from Android green ([GitHub](https://github.com/alizeyn/compose-portfolio)). Furkan Özen calls his whole site the "technical demonstration of KMP" ([GitHub](https://github.com/furkanozendev/furkanozendev-portfolio)). The cost is measurable. Both sites load **about 11.5 MB of uncompressed Wasm** ([alizeyn.com](https://alizeyn.com); [furkanozen.com](https://furkanozen.com)). Andrea Bizzotto's older benchmark is worse: a Flutter CanvasKit rebuild of his site went from **0.77 s to 12.9 s first contentful paint** ([Code with Andrea](https://codewithandrea.com/videos/flutter-web-html-css-js-performance-comparison/)). Reddit feedback on Flutter portfolios repeats the same complaints about loading time and SEO ([r/FlutterDev](https://www.reddit.com/r/FlutterDev/comments/1k73262/i_built_my_portfolio_website_using_flutter)). Tellingly, the most-starred Flutter portfolio template, devfolio, now points visitors to a **Jaspr** version that renders to HTML ([GitHub](https://github.com/mhmzdev/devfolio)).

The most respected Apple-platform developers skip gimmicks entirely. **Yorben Vander Sleyen's** yorben.me gives each app its own visual world. Rime "freezes the screen in ice", Cockpit's dial follows the time of day, and screenshots appear in real context, such as next to the Mac Dock, rather than in stock device frames. Every app links to an architecture deep-dive ([yorben.me](https://yorben.me)). Sindre Sorhus lets volume do the talking with a catalog of **64 apps** ([sindresorhus.com/apps](https://sindresorhus.com/apps)). Shahid Hussain leads with "27+ apps shipped" ([shahidhussain.dev](https://shahidhussain.dev)). David Wong presents simulator recordings as a **vertical, TikTok-style playlist with a draggable scrubber** ([GitHub](https://github.com/DavidWProject/ios-portfolio)).

One hard constraint shapes every concept below. **No browser technology can boot a real iOS runtime.** Live streaming from a Simulator needs a macOS host ([serve-sim](https://github.com/EvanBacon/serve-sim)). Appetize embeds cost **$59–89/month** for Starter, and the free tier allows only 30 minutes per month ([Appetize pricing](https://appetize.io/pricing)). Flutter and KMP developers are the exception, because they can compile their real UI for the browser. gskinner's Wonderous ships a web build of its showcase app ([wonderous.app/web](https://wonderous.app/web/)).

The research found no example that combines a native-feeling shell with runnable real apps, honest evidence and a fast, crawlable HTML layer. That gap is where a mobile developer can stand out.

## WebGPU, free GSAP and Liquid Glass define the 2026 toolkit

The leading edge has moved from shader backgrounds to **shaders used as UI material**. Codrops' 2026 tutorials cover text that dissolves into dust, scroll-driven WebGPU pipelines, persistent page transitions and brush-shaped cursor trails, all built on Three.js TSL ([Codrops 2026/05](https://tympanus.net/codrops/2026/05/); [2026/06](https://tympanus.net/codrops/2026/06/)). Mainstream trend lists lag behind. They name the following, and they treat bento grids and dark mode as baseline expectations rather than differentiators ([Figma](https://www.figma.com/resource-library/web-design-trends/)):

- kinetic and oversized type
- saturated "dopamine" color
- experimental, nonlinear navigation
- gamification
- retrofuturism
- neo-brutalism

The current state of each enabling technology:

- **Three.js WebGPU renderer.** Three.js `WebGPURenderer` is at **r187** (Oct 2026). WebGPU now ships in Safari 26 on iOS and in Chrome on Android 12+, which gives about **87% global support**. The renderer falls back to WebGL2 automatically, but it rejects legacy `ShaderMaterial`, so new effects should be written in TSL ([Utsubo migration guide](https://www.utsubo.com/blog/webgpu-threejs-migration-guide)).
- **React Three Fiber 9.** It supports WebGPU, but Drei `Text` and `@react-three/postprocessing` have reported incompatibilities (same source).
- **GSAP.** It has been **100% free since April 2025**, including SplitText and MorphSVG. The license excludes building competing visual animation builders ([Webflow](https://webflow.com/blog/gsap-becomes-free)).
- **Motion.** Framer Motion is now the independent "Motion" library ([motion.dev](https://motion.dev/blog/framer-motion-is-now-independent-introducing-motion)).
- **Theatre.js.** It looks stalled, so avoid it ([Snyk](https://snyk.io/advisor/npm-package/theatre)).
- **Rive.** Of particular interest to mobile developers, Rive has open-source runtimes for **Web, iOS, Android, Flutter and React Native**. One animation file can run on your site and inside your shipping app. Free exports show a splash screen ([comparetiers](https://comparetiers.com/tools/rive); [Rive pricing](https://rive.app/pricing)).
- **View Transitions.** Same-document View Transitions became Baseline in October 2025. That makes app-like "launch" transitions practical without a framework, although cross-document transitions remain partial in Firefox ([web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available?hl=en); [caniuse](https://caniuse.com/cross-document-view-transitions)).

**Liquid Glass** is the most on-brand visual reference for an iOS developer, and also the riskiest. iOS 26 drew legibility complaints ([Infinum](https://infinum.com/blog/apples-ios-26-liquid-glass-sleek-shiny-and-questionably-accessible/)), and Apple responded with a Tinted option in 26.1 and then a **transparency slider in iOS 27** ([MacRumors](https://www.macrumors.com/2026/06/10/how-liquid-glass-is-changing-in-ios-27/)). On the web, `backdrop-filter` cannot refract. True refraction needs an SVG `feDisplacementMap`, which is reliable only in Chromium ([LogRocket](https://blog.logrocket.com/how-create-liquid-glass-effects-css-and-svg/)). Most "Liquid Glass portfolios" are therefore just 2021-era glassmorphism ([DEV.to](https://dev.to/jerophin_be9c10e686b76186/how-i-added-apples-liquid-glass-effect-to-my-portfolio-react-css-tricks-3gbk)). The creative move is to ship a **glass-intensity control that mirrors Apple's own slider** and to switch to opaque surfaces under `prefers-reduced-transparency`.

Performance practice has converged on a few rules:

- **Paint real HTML first.** An empty WebGL canvas delays Largest Contentful Paint (LCP) ([Hon Tran](https://www.hontran.dev/blog/core-web-vitals-for-animation-heavy-sites)).
- **Keep compile work off the main thread** with Workers and OffscreenCanvas, which keeps Interaction to Next Paint (INP) healthy ([HackerNoon](https://hackernoon.com/the-interaction-budget-keeping-webgl-interfaces-usable-on-real-devices)).
- **Honor reduced-motion and reduced-transparency settings.**
- **Always ship a static fallback** for the case where `init()` fails.

## Recruiters give you seconds, so creativity must sit on top of proof

No eye-tracking study of developer portfolios exists. The closest evidence comes from résumé screening. In Ladders' eye-tracking study, recruiters spent **7.4 seconds** on a first-pass résumé screen and favored simple, single-column, scannable layouts ([HR Dive](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/541582/)). Later studies put review time at **17–46 seconds** ([StandOut CV](https://standout-cv.com/?p=4368)). Recruiters themselves report that **many never click the portfolio link** during screening, although that evidence is anecdotal ([Level Up Coding](https://levelup.gitconnected.com/recruiters-arent-clicking-your-portfolio-they-re-looking-here-instead-c694c4606dc3)). The portfolio's real audience is the second stage: hiring managers, engineers and freelance clients. In a 2026 iOS hiring guide, their test is whether they can quickly see **"what shipped, what you owned, and what changed."** The same guide says to use **only metrics "you can defend from your own instrumentation"**, such as cold-start time, crash-free sessions and p95 launch time ([Underdog.io](https://underdog.io/blog/remote-ios-developer-jobs)). Mobile developers have a verification advantage most engineers lack. A live App Store or Google Play link proves shipping publicly ([FirstHR](https://firsthr.app/templates/hiring/ios-developer-job-description)), and it lets a reviewer try your craft on their own phone.

The creative flagships also show how creativity backfires. On Hacker News, Simon's 2025 site drew **777 points** along with these complaints ([HN 46206531](https://news.ycombinator.com/item?id=46206531)):

- "CPU usage is almost 100% all the time."
- Visitors closed the tab because there was **no load progress indicator**.
- Driving with a finger **triggered the iOS long-press menu**.
- Lag on a Snapdragon 855 phone.
- "terrible as an actual home page."

A commenter on Heffernan's portfolio asked directly for **"a way to view the site without all the simulation fanfare"** ([HN 31313187](https://news.ycombinator.com/item?id=31313187)). Simon's success, which brought **400,000+ visitors**, job offers and clients ([Pastel](https://usepastel.com/blog/how-a-design-portfolio-got-the-attention-of-400-000-visitors)), worked because the medium matched the job he was selling. He sells WebGL work and Three.js courses ([Mux](https://www.mux.com/blog/3d-web-development-and-beyond-a-chat-with-bruno-simon)).

For a mobile developer, the lesson is that a WebGL showpiece proves web-3D skills, not mobile skills. **Jank on a mid-range Android phone actively disproves the pitch.** The research found no documented case of a mobile developer whose creative portfolio went viral or led to offers. Every concept below is therefore built on a **dual-lane architecture**:

1. A server-rendered HTML lane that gives your name, role, top apps with store links, case studies, CV and email in under 10 seconds.
2. A creative lane loaded progressively on top of it, with a persistent "classic view" switch and a deep link you can put on your résumé.

## Seven concepts that make mobile craft the spectacle

Effort estimates assume one experienced developer working part-time. They are my judgment, anchored to the two documented build times: Heffernan's **3 months** ([HN 31313187](https://news.ycombinator.com/item?id=31313187)) and Simon's **"a little over a year"** ([Awwwards](https://www.awwwards.com/brunos-portfolio-case-study.html)).

### 1. "Native-grade OS": the phone shell, done with platform fidelity

**The big idea** is to take the crowded phone-OS metaphor and win it on fidelity rather than novelty. On desktop, the site is a device on a calm stage. On a phone, it simply *becomes* the OS full-screen, following Tetra Dragon's approach of switching to "a completely separate launcher-style UI" on mobile ([blog](https://thomasfisherse.github.io/2026-02-11-TetraDragonSite)).

An iOS developer reproduces real iOS spring curves, SF-style type scale, the Dynamic Island and Liquid Glass, with an **in-site glass slider modeled on iOS 27's**. An Android developer reproduces Material 3 color roles and motion. A Flutter developer can offer a platform toggle that re-skins the whole shell with the adaptive widgets they use every day.

**How it shows your apps:** each app icon launches an "app" that is really your case study. A View Transition morphs the icon into the full screen. Notifications and widgets hold live proof, for example "v3.2 shipped today" or "4.8★ on 2.1k ratings".

| Field | Detail |
|---|---|
| Signature interactions | Icon-to-app morph with View Transitions. Swipe-up home gesture placed away from OS edge zones. Dynamic Island that expands into navigation. Long-press quick actions on icons (in-page, never colliding with the browser's own long-press). Lock screen intro that a tap or Esc dismisses instantly. Glass-intensity slider. |
| References | Paul Leung HomeOS ([DEV.to](https://dev.to/paul_leung_dcbf90b7c5de1f/mobile-developer-portfolio-1bke)); Nihir Shah ([site](https://nihir-mobile-portfolio.vercel.app)); Dynamic Island nav ([Step1](https://step1.dev/gallery/OXrq1ov1vI37xgjUSWDGs)); Tetra Dragon mobile launcher ([tetradragon.dev](https://tetradragon.dev)); iOS 27 glass changes ([MacRumors](https://www.macrumors.com/2026/06/10/how-liquid-glass-is-changing-in-ios-27/)) |
| Tech stack | Astro (static HTML per "app" page) + same-document View Transitions + Motion or GSAP springs; CSS glass with an SVG displacement enhancement in Chromium only; Rive for icon and Island micro-animations |
| Effort | Medium (≈6–10 weeks) |
| Risks | The genre is crowded, so a weak version earns the "what are you showing off?" reaction. Gesture conflicts with iOS/Android system gestures. Glass legibility. Uncanny-valley imitation of Apple UI. Don't use Apple's actual icons or wallpapers. |
| Recruiter fallback | Every "app" is a real URL with server-rendered content. A "Classic" pill in the status bar switches to a single-column list. The lock screen never blocks content. |

### 2. "Tap to run": real app islands in a static page

**The big idea** is the gap nobody in the research had filled. The page is fast, plain HTML. Each featured project has a device frame showing a poster image and a **"Run it"** button. Tapping it lazily loads **the real Flutter Wasm or Compose Multiplatform wasmJs build** of that app's UI, using mock data, and runs it inside the frame. The 11 MB cost is paid only by people who asked for it, and you show it up front with an honest size label and a progress bar. That turns Furkan Özen's "intentional trade-off" ([GitHub](https://github.com/furkanozendev/furkanozendev-portfolio)) into a choice the visitor makes.

**How it shows your apps:** the hiring manager *uses* your app on the page. Native-only iOS developers can substitute a high-fidelity web re-implementation of a single signature interaction, or a paid Appetize embed for one hero app ([Appetize docs](https://docs.appetize.io/platform/embedding-apps)).

| Field | Detail |
|---|---|
| Signature interactions | Tap-to-boot with a real progress bar and download size ("Booting Compose · 3.1 MB"). A "Show the code" flip that turns the device around to show the relevant widget or composable source. A device-size switcher that demonstrates adaptive layouts (window size classes at 600/840 dp, as on [alizeyn.com](https://github.com/alizeyn/compose-portfolio)). |
| References | Wonderous web build ([wonderous.app/web](https://wonderous.app/web/)); alizeyn.com and furkanozen.com (CMP/Wasm); devfolio moving to Jaspr ([GitHub](https://github.com/mhmzdev/devfolio)); Appetize pricing ([appetize.io](https://appetize.io/pricing)) |
| Tech stack | Astro or Jaspr/Kobweb shell (HTML, crawlable); Flutter web compiled to Wasm, or a CMP wasmJs module, mounted in an iframe or element on demand; brotli compression; IntersectionObserver prefetch only on Wi-Fi |
| Effort | Medium–High (≈8–12 weeks, mostly refactoring app UI to run with mocked backends) |
| Risks | Wasm size on mobile data. Safari and canvas quirks (ChrisHub logged a Safari iframe bug, [GitHub](https://github.com/chrisbinsunny/chrishub)). Text selection and accessibility inside the canvas. Leaking proprietary client code, so only ship UIs you own. |
| Recruiter fallback | The poster plus a 10-second loop video plus store badges sit right next to the Run button. The page is fully useful without anything ever booting. |

### 3. "The Reel": a vertical feed of app trailers

**The big idea** is that the portfolio opens like the apps recruiters scroll every day. You get a full-height vertical feed of **real simulator or device recordings**, one app per "post", with captions, a draggable scrubber and swipe navigation. It builds on David Wong's 2026 iOS portfolio ([GitHub](https://github.com/DavidWProject/ios-portfolio)) and Yorben's motion-state sequences ([yorben.me](https://yorben.me)). It is the most honest creative format for native-only developers, because it shows the real thing rather than a web imitation.

**How it shows your apps:** each post is a 15–30 second trailer cut around a single interaction. Overlay chips show what you owned ("I built the offline sync layer") and one defensible metric. A "comments" drawer holds the case study.

| Field | Detail |
|---|---|
| Signature interactions | Scroll-snap swipe between apps. Press and hold to pause. Scrub to a moment, and the annotation for that moment appears (e.g., "custom matchedGeometryEffect here"). Double-tap to "like", which actually stars the app's repo link or opens its store page. Side rail for share, case study and store links. |
| References | David Wong iOS portfolio ([GitHub](https://github.com/DavidWProject/ios-portfolio)); Yorben in-context recordings ([yorben.me](https://yorben.me)) |
| Tech stack | Astro; AV1/H.264 MP4 with poster frames and captions (WebVTT); CSS scroll-snap plus scroll-driven animations (Baseline in Chromium and Safari per [WebKit](https://webkit.org/blog/17818/announcing-interop-2026)); IntersectionObserver for play/pause |
| Effort | Low–Medium (≈3–5 weeks; most effort is filming and editing) |
| Risks | Video weight on mobile data. Muted-autoplay rules. Mismatched expectations on desktop, where a feed feels like a phone app. Captions are needed for accessibility. |
| Recruiter fallback | A "Grid" toggle shows the same apps as cards. Each card has a poster, a role line, a metric and store badges. |

### 4. "App Store of Me": your career as product pages and release notes

**The big idea** is to borrow the most familiar storefront in mobile and fill it with proof. The home page reads like a store front page ("Editor's choice", "Apps I shipped", "In development"). Each app gets a **product page**: screenshot carousel, ratings, "What's New", **version history as the project timeline**, an "App Privacy"-style card of the tech stack, and "Information" listing your role, team size and dates. Your career itself is "an app" whose **version history is your CV**: v1.0 is your first job, and v4.2 is your current role.

This is the concept closest to what hiring managers actually check ([Underdog.io](https://underdog.io/blog/remote-ios-developer-jobs)). It scores well on every JobRoadmaps criterion: specificity, evidence, process, currency and voice ([JobRoadmaps](https://jobroadmaps.com/portfolios/mobile-developer)). It also extends Sindre Sorhus's catalog idea ([sindresorhus.com/apps](https://sindresorhus.com/apps)).

**How it shows your apps:** directly, with real ratings, downloads, crash-free rate and release cadence, pulled at build time where possible.

| Field | Detail |
|---|---|
| Signature interactions | Card-to-page morph like the App Store's Today tab. Version-history accordion where each release opens a mini post-mortem ("one decision, one problem, one lesson"). A "Get" button that resolves to the right store for the visitor's device, with a QR code on desktop. A "Ratings & Reviews" section of real testimonials. |
| References | Sindre Sorhus apps catalog; Shahid Hussain's proof metrics ([shahidhussain.dev](https://shahidhussain.dev)); Underdog's metric and post-mortem guidance ([Underdog.io](https://underdog.io/blog/remote-ios-developer-jobs)) |
| Tech stack | Astro/Next static generation; build-time fetch of store data (App Store Connect / Play Console exports, or manual JSON); Motion or View Transitions for card morphs; JSON-LD `SoftwareApplication` schema for SEO |
| Effort | Low–Medium (≈3–5 weeks) |
| Risks | Can read as a skin rather than an idea. Imitating Apple's UI too closely, including trademark and trade-dress concerns. Metrics must be defensible, or they hurt credibility. |
| Recruiter fallback | It already *is* the recruiter view. Add a printable "/cv" route generated from the same version-history data. |

### 5. "One world per app": the editorial, award-track concept

**The big idea** borrows from Awwwards winners rather than from phone UIs. The site is quiet Swiss-editorial typography, and **each app gets its own material and micro-world**. The weather app's section literally rains on the text, using TSL particles. The fintech app's numbers tick like a split-flap board. The meditation app slows the scroll physics. This applies Yorben's per-app identity ([yorben.me](https://yorben.me)) with the "one signature interaction" discipline of Bernadou's rulers ([Abduzeedo](https://abduzeedo.com/node/89093)) and bleibtgleich'26's turn to minimalism ([Codrops](https://tympanus.net/codrops/2026/09/23/bleibtgleich26-a-180-turn-from-brutalism-to-minimalism/)).

**How it shows your apps:** screenshots shown in real-life context rather than stock frames, and transitions that reuse each app's actual brand motion. With Rive, the same animation files ship in the app and on the site.

| Field | Detail |
|---|---|
| Signature interactions | Section-specific shader materials (text dissolve, ice, rain) via WebGPU/TSL. Kinetic type with GSAP SplitText. A persistent cross-section transition. Cursor or touch trails shaped like each app's glyph ([Codrops 2026](https://tympanus.net/codrops/2026/06/)). |
| References | Yorben ([yorben.me](https://yorben.me)); Corentin Bernadou ([Awwwards](https://awwwards.com/sites/corentin-bernadou-folio-no-01)); Gradogna ([site](https://gianlucagradogna.com/)); Mathias Adolfsson's barrel gallery ([Codrops](https://tympanus.net/codrops/?p=125103)) |
| Tech stack | Astro + GSAP (free, incl. SplitText/ScrollTrigger) + Lenis + Three.js r18x `WebGPURenderer`/TSL with WebGL2 fallback ([Utsubo](https://www.utsubo.com/blog/webgpu-threejs-migration-guide)) + Rive |
| Effort | Medium–High (≈8–14 weeks; design is the bottleneck) |
| Risks | Needs genuine visual design skill. Shaders on mid-range Android. Pin Three.js versions, because r181, r183 and r186 broke APIs. Risk of reading as "web creative developer" rather than "mobile engineer". |
| Recruiter fallback | Text and images are real DOM, so effects are decoration. Reduced motion renders static posters. A sticky "Apps · CV · Email" bar stays visible. |

### 6. "Teardown lab": an explorable 3D phone workbench

**The big idea** is a mobile developer's answer to Bruno Simon. The visitor lands at a workbench with a phone. Dragging or scrolling **explodes the device into layers**, and each component is a skill chapter:

- the camera module opens your AVFoundation or CameraX work;
- the battery opens your performance and energy optimizations;
- the radio opens networking and offline sync;
- the screen boots your apps, using Drei `<Html>` occlusion as in Paul Leung's build.

Foldables get hinge physics ([DEV.to](https://dev.to/paul_leung_dcbf90b7c5de1f/mobile-developer-portfolio-1bke)). A twist lifted from the "retro workshop desk you can actually use" ([three.js forum](https://discourse.threejs.org/t/my-portfolio-is-a-retro-workshop-desk-you-can-actually-use/95359)) is that the tools on the bench (Xcode, Android Studio, a profiler) are usable mini-apps.

**How it shows your apps:** apps run on the reassembled screen. Engineering depth lives inside the components.

| Field | Detail |
|---|---|
| Signature interactions | Scroll-scrubbed exploded view. Click a component to fly the camera in. A live "Instruments" overlay that shows real FPS and memory of the page itself as a self-aware performance flex. A shared-state Easter egg in the style of Simon's world (a global counter of devices "repaired"). |
| References | Bruno Simon folio 2025 ([case study](https://www.awwwards.com/brunos-portfolio-case-study.html)); Heffernan's screen-in-scene technique ([ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2Fhenryjeff%2Fportfolio-website)); Paul Leung procedural phone; the "sketched 3D without models" approach ([Codrops](https://tympanus.net/codrops/2026/06/11/sketching-the-impossible-a-3d-portfolio-built-without-a-single-3d-model/)) |
| Tech stack | Three.js WebGPU/TSL (or R3F 9, avoiding incompatible Drei and postprocessing pieces) + Blender + DRACO/KTX2 + GSAP camera paths; procedural geometry for a zero-download first frame |
| Effort | High to Very High (≈3–6+ months) |
| Risks | Every documented HN failure mode: CPU and battery drain, no progress bar, crashes, iOS gesture conflicts, "a game, not a website". It signals web-3D more than mobile skill. It is the most likely concept to win an Awwwards SOTD and also the most likely to cost a recruiter's attention. |
| Recruiter fallback | It is mandatory here. HTML-first content sits under the canvas. A "Skip the lab" button is always visible. Mobile defaults to a 2D exploded diagram. A low-power preset is detected from device memory and GPU tier. |

### 7. "Pick up your phone": the site that needs a second screen

**The big idea** turns the visitor's own phone into part of the portfolio. Desktop visitors see a QR code: **"This portfolio is better on the device I build for."** Scanning it pairs the phone as a **controller**. Swiping on the phone flips through apps on the desktop, tilting the phone rotates the 3D device, and on Android the phone buzzes through the Vibration API at key moments. Phone-first visitors get the full experience natively. At the end, the phone offers the real thing: a TestFlight or Play beta link, an installable PWA, or the store page.

This is my synthesis; **the research found no existing portfolio doing this**. The closest precedents are Simon's multi-input design (touch, keyboard, gamepad) and shared real-time state ([Awwwards](https://www.awwwards.com/brunos-portfolio-case-study.html)).

**How it shows your apps:** it makes the point that you think in devices, sensors and hand-offs. The final step puts one of your real apps on the visitor's phone, which is the strongest proof a mobile developer can offer.

| Field | Detail |
|---|---|
| Signature interactions | QR pairing with a 6-digit room code. Phone-as-trackpad and gyroscope control. Haptic "clicks" on Android (iOS Safari lacks the Vibration API, so use visual and audio feedback there). "Send to my phone" hand-off of any case study. The final screen is a real install link. |
| References | Bruno Simon's multi-input and shared state ([case study](https://www.awwwards.com/brunos-portfolio-case-study.html)); store links as verifiable proof ([FirstHR](https://firsthr.app/templates/hiring/ios-developer-job-description)) |
| Tech stack | Astro shell + WebSocket/WebRTC relay (e.g., a serverless realtime channel) + DeviceOrientation API (iOS requires a permission prompt) + PWA manifest; optional Rive for shared animations |
| Effort | Medium–High (≈6–10 weeks; real-time and permissions edge cases dominate) |
| Risks | Recruiters at a desk won't pick up their phone. Motion-sensor permission prompts. A relay server to maintain. Privacy expectations (pair without accounts and log nothing personal). |
| Recruiter fallback | Pairing is purely optional. The desktop page is complete on its own, and the QR code is an invitation, not a gate. |

### Side-by-side comparison

| Concept | Wow factor | Proves mobile skill | Recruiter fit | Effort | Best for |
|---|---|---|---|---|---|
| 1. Native-grade OS | High | High (if platform-faithful) | Medium–High | Medium | iOS/Android native |
| 2. Tap to run | High | **Very high** | High | Medium–High | Flutter / KMP |
| 3. The Reel | Medium–High | High | High | Low–Medium | Native-only apps |
| 4. App Store of Me | Medium | High | **Very high** | Low–Medium | Everyone (backbone) |
| 5. One world per app | Very high | Medium | High | Medium–High | Design-strong devs, award-chasing |
| 6. Teardown lab | **Very high** | Medium | Low–Medium | Very High | Viral launch, creative-dev roles |
| 7. Pick up your phone | Very high (novel) | High | Medium | Medium–High | Freelancers, conference talks |

## Recommendation: build the App Store backbone, then add one live trick

**Pursue a hybrid of concepts 4, 1 and either 2 or 3.**

- **Concept 4, "App Store of Me", is the content model and the classic lane.** It is the only concept that is fully recruiter-native, it is cheap to build, and it forces you to collect the evidence that hiring managers actually weigh.
- **Concept 1 is the experience layer, wrapped around that content.** It is a platform-faithful shell that becomes a full-screen "OS" on phones and a device-on-a-stage on desktop. Fidelity to real platform motion, type and glass behavior is what lifts it above the React clones.
- **Then choose one live trick based on your stack.**
  - If any of your apps is **Flutter or Kotlin Multiplatform**, build concept 2 for one or two hero apps. Letting a reviewer tap your real UI in the browser is the single most differentiating idea in the research, and the gap was unfilled.
  - If your apps are **native-only Swift or Kotlin**, build concept 3's reel for the hero apps instead. Recordings are honest, light, and feel native in a vertical feed.

**Treat concepts 5 through 7 as stretch goals.**

- **Concept 5** fits if you have strong design skills and want awards.
- **Concept 7** makes a great launch stunt for a Show HN or conference talk. It is the most novel and the most "mobile" idea, though unproven.
- **Concept 6** belongs in a separate "lab" route rather than on the front door. Simon's own critics show the cost of putting a 3D world between a visitor and the content.

Whichever you choose, launch it where mobile developers gather, as Simon and Heffernan did with their peer communities. Track store-link clicks, CV downloads, email clicks and classic-view toggles as conversion events, because no published data yet shows whether creative layers help or hurt conversion.

### Must-have content and quality checklist

| Must-have | Why it matters | Source |
|---|---|---|
| One line above the fold: name, platform specialty, who you build for | First screen gets seconds; screeners favor scannable clarity | [HR Dive](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/541582/); [DEV](https://dev.to/zansuken/most-developer-portfolios-get-rejected-in-7-seconds-heres-what-i-learned-fixing-mine-280p) |
| 2–4 featured **shipped** apps with App Store / Google Play / TestFlight links | Public, verifiable proof of shipping and store review | [Underdog.io](https://underdog.io/blog/remote-ios-developer-jobs); [Dice](https://www.dice.com/career-advice/top-5-tips-for-ios-developers-who-want-to-get-hired) |
| Your exact role and team context per app | Hiring managers want honest individual-vs-team attribution | [NN/g](https://www.nngroup.com/videos/ux-portfolios-hiring/) |
| Short case study: problem, architecture diagram, trade-off, outcome, one lesson | Shows reasoning and ownership through release | [Underdog.io](https://underdog.io/blog/remote-ios-developer-jobs); [JobRoadmaps](https://jobroadmaps.com/portfolios/mobile-developer) |
| Defensible metrics with method (cold start, crash-free %, rating, downloads) | Unverifiable numbers hurt credibility | [Underdog.io](https://underdog.io/blog/remote-ios-developer-jobs) |
| Delivery evidence: CI/CD, Fastlane/GitHub Actions, release cadence | Shows you can get from commit to an installable build | [Underdog.io](https://underdog.io/blog/remote-ios-developer-jobs) |
| Modern-stack signals (SwiftUI, async/await, Compose, Flutter) in a 4–5 item list | Old-stack-only portfolios read as stale; long logo walls read as unfocused | [Uplers](https://uplers.com/blog/how-to-evaluate-portfolio-of-ios-developer); [DEV](https://dev.to/zansuken/most-developer-portfolios-get-rejected-in-7-seconds-heres-what-i-learned-fixing-mine-280p) |
| GitHub / code samples with good READMEs (or packages, talks, posts) | Mobile communities grant credibility for code and writing | [JobRoadmaps](https://jobroadmaps.com/portfolios/mobile-developer) |
| Direct email, CV download (PDF + `/cv` route), LinkedIn, availability/rates | Real email beats contact forms; virality brings inbound you must route | [DEV](https://dev.to/zansuken/most-developer-portfolios-get-rejected-in-7-seconds-heres-what-i-learned-fixing-mine-280p); [Pastel](https://usepastel.com/blog/how-a-design-portfolio-got-the-attention-of-400-000-visitors) |
| Server-rendered HTML lane + persistent "Classic view" + deep link | Users explicitly asked for "no fanfare" views; crawlers and screen readers need DOM | [HN 31313187](https://news.ycombinator.com/item?id=31313187) |
| Load progress indicator and instant skip on any intro | Visitors closed Simon's tab thinking it was broken | [HN 46206531](https://news.ycombinator.com/item?id=46206531) |
| Smooth on a mid-range Android phone; no gesture collisions with OS edges or long-press | Mobile jank directly disproves a mobile developer's pitch | [HN 46206531](https://news.ycombinator.com/item?id=46206531) |
| HTML-first LCP, lazy-loaded heavy layers, static fallback if WebGPU/WebGL fails | Empty canvases delay LCP; `init()` can reject | [Hon Tran](https://www.hontran.dev/blog/core-web-vitals-for-animation-heavy-sites); [Utsubo](https://www.utsubo.com/blog/webgpu-threejs-migration-guide) |
| `prefers-reduced-motion` and `prefers-reduced-transparency` support | Glass and motion legibility backlash is now part of the trend | [MacRumors](https://www.macrumors.com/2026/06/10/how-liquid-glass-is-changing-in-ios-27/); [The Plus Addons](https://theplusaddons.com/blog/liquid-glass-ui/) |
| Fresh content (no stale "currently learning"), yearly rebuild optional | Currency is a scored criterion; yearly rebuilds are an award-winner tradition | [JobRoadmaps](https://jobroadmaps.com/portfolios/mobile-developer); [web.dev](https://web.dev/community-highlight-lynn-fisher/) |

## Conclusion

The research points to a strategic inversion. Award-winning creative developers spend their creativity on the *medium*, the web itself. A mobile developer wins by spending it on the *subject*, their apps. The OS clones failed to stand out because they imitated phones in React without proving anything about the person's own platform. The Flutter and Compose flexes proved the platform but made everyone pay for it upfront. Combining a platform-faithful shell, real app UI that runs on demand, and App Store-grade evidence over fast HTML resolves both failures, and the research found no one doing all three.

Two uncertainties remain. No study measures whether creative layers raise interview or client rates, and no mobile developer's creative portfolio has a documented hiring outcome. Treat the creative layer as a hypothesis you can measure with analytics, and keep the proof layer strong enough to win without it.
