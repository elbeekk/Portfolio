# Creative Mobile Developer Portfolios (2024–2026)

Research date: 2026-12-01. Method: web search, page fetches, `curl` checks of live sites (titles, meta tags, framework fingerprints, bundle sizes), GitHub API repo search, and a grep of the emmabostian/developer-portfolios README. Sites that load only via JS were not visually inspected, so descriptions of interaction come from the authors' own write-ups, READMEs or meta descriptions unless noted.

## Which mobile developers have notably creative portfolios (name, URL, concept, techniques)?

### Takeaway
The most common creative concept is a phone-OS simulation (iOS/Android home screen, sometimes in 3D), usually built with React or Next.js rather than the developer's own mobile stack. A smaller group shows off the mobile stack itself (Flutter web, Compose Multiplatform/Wasm). The most respected Apple-platform developers mostly skip gimmicks and use calm, app-centred pages where each app gets its own visual identity. No verified example combined a native-feeling OS shell with real, runnable app demos and strong content/SEO.

### Cited Findings

**Phone-OS simulation portfolios**
- **Paul Leung, mobile developer: "HomeOS" 3D phone portfolio** (Feb 2026). Live: https://portfolio-site-770035400814.us-central1.run.app, source: https://github.com/PaulLeung93/portfolio-site. It is a "Meta" portfolio that simulates a mobile OS, where each "app" opens a real project. Stack: React 19, Vite 7, Three.js / React Three Fiber / Drei, Tailwind 4, Framer Motion, React Spring. Architecture: a WebGL canvas renders procedural 3D phone hardware, and the React "HomeOS" sits inside the 3D screen through drei `<Html>` occlusion. Apps include Settings (changes wallpaper and language), Music (embedded playlist) and Photos (swipeable event photos). It also has a Galaxy Flip 7 fold animation with hinge physics, and GLB models of iPhone and Pixel. He wrote a procedural default phone so the first load needs no external model files. Built for the DEV "New Year, New You" challenge with help from Google Antigravity. — [DEV.to](https://dev.to/paul_leung_dcbf90b7c5de1f/mobile-developer-portfolio-1bke)
- **Nihir Shah: "Nihir Mobile Portfolio"**, https://nihir-mobile-portfolio.vercel.app (Next.js). The meta description reads "A browser-based smartphone simulation portfolio… Every app is a window into professional identity." The scraped UI shows a status bar, notification badges (Mail "99+"), social and app icons (LinkedIn, GitHub, Medium, Spotify, Notes, Calendar), and toggles for "Android/iPhone", "iOS 26" and an "Obsidian Edition" theme. Listed in emmabostian/developer-portfolios. — [live site via WebFetch](https://nihir-mobile-portfolio.vercel.app); [developer-portfolios list](https://github.com/emmabostian/developer-portfolios)
- **Puviyarasan P (iOS engineer): "Puvi OS Portfolio"**, an "Interactive macOS & iOS Simulator Portfolio". Live: https://puviiosdev.github.io/puvi-portfolio/ (repo last pushed July 2026). Not visually verified. — [GitHub](https://github.com/puviiosdev/puvi-portfolio)
- **Anshul Chauhan**, https://anshulchauhan.dev. The curated list labels it an "Ios-Style Portfolio". The page is a JS shell (598-byte HTML), so the design is not verified. — [developer-portfolios list](https://github.com/emmabostian/developer-portfolios)
- **Kons: Interactive Dynamic Island portfolio**, a minimalist Tailwind site whose animated "dynamic island" expands into navigation menus and content blocks (gallery listing only; author and URL not verified). — [Step1 gallery](https://step1.dev/gallery/OXrq1ov1vI37xgjUSWDGs)
- **David Ohimai: Flutter mobile-dev portfolio** with pure-CSS device frames (Android punch-hole and an iOS Dynamic Island). From a search snippet only. — [GitHub](https://github.com/Daveohi/portfolio-website)
- **Tetra Dragon / Thomas Fisher** (not a mobile dev; included for the pattern): a desktop-OS portfolio that switches on mobile to "a completely separate launcher-style UI" instead of squeezing draggable windows onto a small screen. — [blog post](https://thomasfisherse.github.io/2026-02-11-TetraDragonSite); https://tetradragon.dev
- **Chrisbin Sunny: "ChrisHub"**, a macOS Big Sur simulation built entirely in **Flutter web** (CanvasKit), 2022 to 2024 (older). It has 125 stars. Its open to-do notes "Bug in Safari. iFrame not working smoothly". The main.dart.js is about 640 KB before CanvasKit. Live: https://chrisbinsunny.github.io/chrishub — [GitHub](https://github.com/chrisbinsunny/chrishub)
- macOS-GUI portfolios are a crowded sub-genre: Renovamen's playground-macos (React/UnoCSS, https://portfolio.zxh.me), dawidolko macOS GUI (https://macos.dawidolko.pl), Hargun's MacOS (Next.js), matronator macOS portfolio, and Sahil's https://macios.vercel.app ("interactive macOS-style portfolio"). — [playground-macos](https://github.com/Renovamen/playground-macos); [Product Hunt: Hargun's MacOS](https://www.producthunt.com/posts/hargun-s-macos); [matronator](https://www.github.com/matronator/matronator-macos-portfolio); macios.vercel.app og:description (curl)
- On Show HN, OS-themed portfolios get mixed reactions. A Windows XP portfolio drew the comment "What are you trying to show off?" — [HN mirror](https://hn.svelte.dev/item/48612095)

**Showing real app footage**
- **David Wong: iOS portfolio** (July 2026). A static GitHub Pages site for five iOS app concepts, made of "real iOS Simulator recordings, a continuous vertical playlist, a draggable project scrubber, and keyboard/touch navigation", like a TikTok-style feed of app trailers. — [GitHub](https://github.com/DavidWProject/ios-portfolio)

**Calm, app-centred Apple-platform portfolios**
- **Yorben Vander Sleyen**, https://yorben.me ("Native macOS & iOS Apps"). A grid of eight app cards (icon, platform tag such as "iPad · game", tagline, cover), then a long section per app. Each app gets its own visual identity: Rime "freezes the screen in ice" around a PDF, Cockpit's "day dial" follows the time of day, and Cairn takes its colours from the silver iPhone it runs on. Screenshots are shown in context (an app beside the MacBook Dock) instead of in generic device frames. Distribution is through GitHub .zip and Homebrew casks rather than App Store badges. There are deep-dive case studies (Cockpit architecture, RealityKit dioramas), and he stresses that he uses every app daily. — [yorben.me via WebFetch](https://yorben.me)
- **Sindre Sorhus**, https://sindresorhus.com/apps, an App Store-like catalog: "64 apps for Mac, iPhone & iPad, Apple Watch, and Apple Vision". The sheer volume of shipped apps is the proof. — [site meta description](https://sindresorhus.com/apps)
- **Aref Shalchi** (iOS developer at Namava, creator of LexiLearn 504), https://arefshalchi.com. The page loads three.js (curl fingerprint), which suggests a 3D element; not visually verified. — [site meta](https://arefshalchi.com)
- **Shahid Hussain**, https://shahidhussain.dev. Astro plus three.js. Leads with proof metrics: "6+ years, 27+ apps shipped, live on the App Store and Google Play. Fixed-price builds and fixes." — [site meta](https://shahidhussain.dev)
- Other mobile developers using 3D or WebGL (fingerprinted with curl, not visually verified): Abdulwahed Aldaghir https://awrs.me/en (Three, WASM, Next) and Anugrah Surya Putra https://downormal.dev (Flutter & KMP engineer; Next.js plus three). — [developer-portfolios list](https://github.com/emmabostian/developer-portfolios)

**Mobile-stack "skill flex" sites**
- **Shashi Kumar**, https://shashiben.me ("Creative Full-Stack Engineer"), built in Flutter web (flutter_bootstrap.js; main.dart.js about 807 KB). Repo pushed Oct 2026, 108 stars. — [GitHub](https://github.com/shashiben/portfolio)
- **Ali Zeynali**, https://alizeyn.com, Compose Multiplatform for Web (Kotlin/Wasm) with Material 3. Window size classes at 600dp and 840dp switch NavigationBar and NavigationRail. The colour scheme is generated from Android green #3DDC84 with material-color-utilities, and the light/dark toggle cross-fades every colour role. Deployed to GitHub Pages through CI. — [GitHub README](https://github.com/alizeyn/compose-portfolio)
- **Furkan Özen**, https://furkanozen.com, Compose Multiplatform wasmJs (Kotlin 2.1, Koin, Ktor, StateFlow, Clean Architecture, multi-module, Cloudflare Pages). The README says the portfolio itself is the "technical demonstration of KMP". — [GitHub README](https://github.com/furkanozendev/furkanozendev-portfolio)
- **Yeojun Yoon (Android)**, https://yjyoon.dev, described in a repo index as built with Kotlin/Wasm and Compose for Web. The current live HTML shows Next.js (`_next`), so the site may have been migrated; unverified. — [ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2Fyjyoon-dev%2Fyjyoon.dev)
- Other CMP/Wasm portfolios: aban3049/kmp-portfolio, shub39/PortfolioWasm (archived), subroh0508/portfolio, zeeshanali-k/DevScionWeb. Compose HTML/Kobweb variants: Sushant Hande https://sushanthande.dev (Kobweb), binayshaw7777/Kotfolio (Kobweb), c5inco/portfolio-compose (2021, older). — [ecosyste.ms kmp-portfolio](https://awesome.ecosyste.ms/projects/github.com%2Faban3049%2Fkmp-portfolio); [GitHub search results via gh api](https://github.com/Sushant-Hande/portfolio-kobweb); [Kotfolio](https://github.com/binayshaw7777/Kotfolio)

**Related (not a mobile developer)**
- **Alex Widua**, https://alexwidua.com, a Human Interface Designer on the Apple Design team. He is known for prototype-driven presentation. — [site meta](https://alexwidua.com)

### Inferences
- The phone-OS metaphor is now common, with several 2025–2026 examples on curated lists, so on its own it no longer stands out. What separates the best ones is depth (Paul Leung's working apps and fold physics) or fidelity to a real OS version ("iOS 26" toggles).
- Most OS-simulation portfolios are built in React or Next.js, not in the developer's mobile stack. That leaves an opening: an iOS developer whose phone shell faithfully follows HIG, Liquid Glass and spring physics, or an Android developer whose launcher follows Material 3 Expressive, shows platform taste more convincingly than a generic phone.
- Yorben's approach (each app gets its own visual world, screenshots shown in real context, a story about daily use) is the most "designer-grade" way of presenting mobile work found, and it works without any gimmick.

### Gaps
- I could not render JS-only sites (anshulchauhan.dev, puvi-portfolio, Kons Dynamic Island), so their interactions are unverified.
- I found no well-known (influencer-level) iOS or Android developer whose portfolio is a full iOS home-screen clone. Big names (Paul Hudson, John Sundell, Antoine van der Lee, Donny Wals, Majid Jabrayilov, Chris Banes) use content and blog sites instead (see the curated-lists question).
- No verified Dribbble or Behance concept specifically for a "mobile developer portfolio as an OS" was retrieved.

## How do creative mobile devs present apps (mockups, recordings, prototypes, badges, case studies, metrics)?

### Takeaway
The toolkit is device frames (CSS or 3D), simulator recordings, store or Homebrew links, and short metric lines. Truly interactive in-browser demos are rare because the options are costly (Appetize), heavy (Flutter or Compose web builds), or impossible for native iOS (no iOS runtime runs in the browser).

### Cited Findings
- **Device frames**: pure-CSS frames with Dynamic Island and punch-hole ([Daveohi](https://github.com/Daveohi/portfolio-website)); a Flutter pub.dev package "to display an iPhone on your website, portfolio and showcase your best app" ([Antoinegtir/iPhone](https://pub.dev/packages/iphone)); Skreenup, an Android app (73 stars) that "wraps your screenshots in beautiful device frames for Play Store listings, portfolios" ([GitHub](https://github.com/Pankaj-Meharchandani/Skreenup)); and procedural or GLB 3D phones in Three.js ([Paul Leung](https://dev.to/paul_leung_dcbf90b7c5de1f/mobile-developer-portfolio-1bke)).
- **Screen recordings**: a vertical playlist of real Simulator recordings with a draggable scrubber ([David Wong](https://github.com/DavidWProject/ios-portfolio)); motion-state image sequences with text that "drifts up and blurs" between states ([yorben.me](https://yorben.me)).
- **Contextual screenshots instead of frames**: an app shown beside the Mac Dock, and a Home Hub running on a 2014 iPad in a living room ([yorben.me](https://yorben.me)).
- **Proof metrics**: "27+ apps shipped, live on the App Store and Google Play" ([shahidhussain.dev](https://shahidhussain.dev)); "64 apps for Mac, iPhone & iPad, Apple Watch, and Apple Vision" ([sindresorhus.com/apps](https://sindresorhus.com/apps)). A vendor guide recommends that each shipped app show a store link, screenshots and one metric such as crash-free rate or rating ([FolioX](https://foliox.me/portfolio-for/mobile-developers); vendor source).
- **Case studies**: Yorben links architecture deep dives (Cockpit) and RealityKit write-ups ([yorben.me](https://yorben.me)). JobRoadmaps scores mobile portfolios on Specificity (real numbers, named tools), Evidence (live product, source, packages, merged PRs), Focus, Process (reasoning behind architecture), Currency (recent activity) and Voice (human, admits limitations) ([JobRoadmaps](https://jobroadmaps.com/portfolios/mobile-developer)).
- **Interactive embeds with Appetize.io**: embedding is an iframe (`appetize.io/embed/{buildId}`, sample 378×800) plus a JS SDK (`window.appetize.getClient(selector)`) for scripted control ([Appetize docs](https://docs.appetize.io/platform/embedding-apps)). The free plan gives 30 minutes per month, 2 concurrent devices and a 3-minute session limit. Starter costs $59/mo (annual) or $89/mo (monthly); Premium $319/mo or $449/mo ([Appetize pricing](https://appetize.io/pricing)). White-label embedding is reportedly limited to Premium and Enterprise ([gappsy, third-party](https://gappsy.com/tools/appetize/)).
- **The native iOS limit**: no WebAssembly, JS shim or extension boots a real iOS runtime in a browser tab. Real Simulator streaming such as Evan Bacon's serve-sim needs a macOS host with Xcode, so a static portfolio cannot embed it. — [codersera](https://codersera.com/blog/iphone-simulator-online-2026/); [serve-sim](https://github.com/EvanBacon/serve-sim)
- **Flutter showcase precedent**: gskinner's Wonderous ships a web build (https://wonderous.app/web/), a Flutter web loader page (curl-verified). It is a showcase app, not a personal portfolio.

### Inferences
- For native (Swift/Kotlin) developers, the honest in-browser options are: (a) recordings or scrubbable video; (b) a web re-implementation of a key interaction; (c) Appetize, if paid; or (d) for KMP or Flutter developers, compiling the real shared UI to Wasm or web and embedding it inside a device frame.
- An unexploited idea: embed the real Compose Multiplatform or Flutter build of one app inside a phone frame on an otherwise static, fast HTML page. Load it lazily on click so SEO and first paint are unaffected.

### Gaps
- No verified 2024–2026 personal portfolio was found that embeds Appetize; the cost suggests it is rare.
- No download or MAU figures were found for portfolio-featured indie apps beyond the counts above.

## Are there portfolios built entirely in Flutter Web or Compose for Web as a skill flex? Tradeoffs?

### Takeaway
Yes, many, especially Flutter web templates and a growing number of Compose Multiplatform/Wasm sites in 2024–2026. Developers consistently report the same tradeoffs: large initial download and slow first paint, poor SEO (canvas rendering), awkward text selection, and scroll jank. A notable signal: the most-starred Flutter portfolio template moved to Jaspr, which renders to HTML.

### Cited Findings
- **Flutter web portfolios**: devfolio by mhmzdev (738 stars, the most-starred result under GitHub's flutter-web topic) now points to a **Jaspr** version (https://mhmzdev.github.io/devfolio-jaspr) and keeps the "Old Flutter App" at https://mhmzdev.github.io/devfolio. — [GitHub](https://github.com/mhmzdev/devfolio)
- Other Flutter web portfolios: zubairehman/Portfolio-Demo (416★, 2022), Hamad-Anwar/Flutter-Responsive-Portfolio-WebApp (266★, 2023), naveenjujaray/DeveloperFolio (247★, 2022), chrisbinsunny/chrishub (125★, macOS simulation), shashiben/portfolio (108★, active 2026), creativecreatorormaybenot/portfolio (older). Most are 2021–2023. — [GitHub topic: flutter-web search](https://github.com/topics/flutter-portfolio); [ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2Fcreativecreatorormaybenot%2Fportfolio)
- **Measured Flutter web cost (2021, Flutter 2.5.3, older)**: Andrea Bizzotto rebuilt codewithandrea.com in Flutter web. HTML/CSS/JS: 323 KB, FCP 0.77s, fully loaded 1.52s, PageSpeed 93/97. Flutter CanvasKit: about 4.4 MB, FCP 12.9s, fully loaded 14.6s, PageSpeed errored. Flutter HTML renderer: 531 KB, FCP 6.6s, PageSpeed 25/55, janky scrolling and SVG artifacts. His conclusion: Flutter web suits UI-heavy apps, not content-heavy sites. — [Code with Andrea](https://codewithandrea.com/videos/flutter-web-html-css-js-performance-comparison/)
- The Flutter team says CanvasKit's roughly 1.5 MB size "can hurt" apps where initial load time matters. — [Flutter blog](https://flutter.dev/blog/best-practices-for-optimizing-flutter-web-loading-speed)
- The HTML renderer was later deprecated, and Wasm is the newer path. One DEV case study reports load time falling from 4.2s to 2.1s after a Wasm migration (single anecdote). — [WebSearch summary of DEV/Medium posts](https://dev.to/sherry_walker_bba406fb339/webassembly-wasm-support-for-high-performance-flutter-web-12oi)
- **SEO**: "SEO is still a real problem, since Flutter Web renders to a canvas." — [Medium](https://medium.com/@FlutterTech/is-flutter-web-good-for-seo-8cb39fee04f5). Jaspr positions itself as HTML/DOM-rendered Dart for SEO-focused sites (a competitor's claim). — [Jaspr docs](https://www.mintlify.com/schultek/jaspr/jaspr-vs-flutter-web)
- **r/FlutterDev feedback** on Flutter portfolio posts (via Reddit mirrors): 2025, "initial loading time is too much" and "not the best choice for a personal web portfolio… main issue is SEO"; 2024, "latency is obvious"; 2022, oversized screenshots made desktop scrolling feel "slow and un-responsive". — [r/FlutterDev 2025 thread](https://www.reddit.com/r/FlutterDev/comments/1k73262/i_built_my_portfolio_website_using_flutter); [2024 thread](https://www.reddit.com/r/FlutterDev/comments/1elvbmt/my_personal_portfolio_web_site_created_by_flutter); [2022 thread](https://www.reddit.com/r/FlutterDev/comments/ybhys7/portfolio_website_using_flutter_web_opensource) (content read through search-result mirrors, not reddit.com directly)
- **Compose Multiplatform/Wasm**: per a kotlinlang Slack discussion summarised in search results, developers cite "the big size of the wasm build and the resulting loading times". One reported a 13 MB build that took about a minute to load. Others note CMP "isn't great" for SEO and suggest a static site generator for simple portfolios. — [kotlinlang Slack archive](https://slack-chats.kotlinlang.org/t/26736179/i-wanted-to-build-a-portfolio-website-as-i-have-been-develop) (page returned HTTP 429 when fetched; findings are from the search summary)
- **My measurements (curl, Dec 2026, uncompressed transfer)**: alizeyn.com loads two Wasm modules of 7.41 MB and 4.11 MB (about 11.5 MB), plus composeApp.js at 149 KB. furkanozen.com loads Wasm modules of 8.41 MB and 2.98 MB (about 11.4 MB). Brotli or gzip over the wire would be smaller; compressed size was not measured. — [alizeyn.com](https://alizeyn.com); [furkanozen.com](https://furkanozen.com)
- Furkan Özen's README states the tradeoff openly: wasmJs "renders directly to a Canvas element via Skia, traditional SEO and hydration techniques do not apply. This is an intentional trade-off." — [GitHub](https://github.com/furkanozendev/furkanozendev-portfolio)
- JetBrains documents deploying CMP/Wasm to GitHub Pages and labels Kotlin/Wasm Alpha (the status at the time of the docs). — [Kotlin docs](https://kotlinlang.org/docs/wasm-get-started.html)
- **Kobweb** (Compose HTML, DOM-based) is the Kotlin route to SEO-friendly sites, used by sushanthande.dev and Kotfolio. — [portfolio-kobweb](https://github.com/Sushant-Hande/portfolio-kobweb); [Kotfolio](https://github.com/binayshaw7777/Kotfolio)

### Inferences
- An all-canvas portfolio shows skill but costs discoverability and the first impression; recruiters on mobile data see a blank loader. A hybrid (static HTML or SSG shell for content and SEO, with Flutter or CMP "islands" loaded on demand inside a phone frame) keeps the flex and avoids the penalty. No verified example of this hybrid was found, so it is a real differentiation opportunity.
- Stating the tradeoff openly, as Furkan's README does, signals maturity.

### Gaps
- No Lighthouse or Core Web Vitals numbers measured in 2025–2026 for specific CMP or Flutter portfolios; only my raw byte counts and the 2021 benchmark.
- Compressed (brotli) Wasm sizes not measured.

## What do curated lists and communities highlight as the best mobile dev portfolios?

### Takeaway
Curated lists rarely single out mobile portfolios for creativity. The emmabostian list has dozens of mobile developers, mostly with conventional templates. Mobile "best of" lists favour content-heavy experts (blogs, packages, books) over visual creativity.

### Cited Findings
- **emmabostian/developer-portfolios** (2,232-line README, grepped Dec 2026). Mobile-tagged entries include Nihir Shah's phone-simulation portfolio, Anshul Chauhan ("Ios-Style Portfolio"), Yorben Vander Sleyen ("Apple Platforms Engineer | SwiftUI & Architecture"), Aref Shalchi, Petros Dhespollari (peterdsp.dev, iOS), Anugrah Surya Putra (Flutter & KMP), Emre Akçadağ (akcadag.dev, indie maker), Shahid Hussain, Meet Prajapati, Abdulwahed Aldaghir, Valter Negreiros, Sahil's macios.vercel.app, and many Flutter or React Native developers. — [GitHub](https://github.com/emmabostian/developer-portfolios)
- **JobRoadmaps "Best Mobile Developer Portfolios 2026"** lists Henrik Bolte, Chris Banes, Paul Hudson, John Sundell, Antoine van der Lee, Donny Wals, Majid Jabrayilov, Dane Mackier and Kaya Thomas, judged on specificity, evidence, focus, process, currency and voice. — [JobRoadmaps](https://jobroadmaps.com/portfolios/mobile-developer)
- **TurnKey's "Best 5 Mobile Developers' Portfolios"** includes Mat Wright (Flutter & Firebase) and Henrik Bolte. — [TurnKey](https://turnkeystaffing.com/tech-trends/best-mobile-developers-portfolio/)
- **Colorlib's 2026 roundup** of 21 developer portfolios is general, not mobile-specific. — [Colorlib](https://colorlib.com/wp/developer-portfolios/)
- **DEV.to**: the "New Year, New You Portfolio Challenge" (Google AI, early 2026) produced mobile-OS portfolios such as Paul Leung's, plus Flutter-built entries. — [DEV.to Paul Leung](https://dev.to/paul_leung_dcbf90b7c5de1f/mobile-developer-portfolio-1bke); [DEV.to Flutter entry](https://dev.to/robert_ishoka_759858e13e1/new-year-new-you-portfolio-challenge-the-other-side-m0l)
- **Show HN**: OS-themed web portfolios get attention (an Apple Lisa "web OS" drew 506 points) but also skepticism (the Windows XP portfolio). — [HN mirror Lisa](https://hn.svelte.dev/item/44482965); [HN mirror XP](https://hn.svelte.dev/item/48612095)
- r/iOSProgramming: search did not surface a thread ranking portfolio websites. A related thread asked for projects that go "beyond to-do lists and weather apps". — [WebSearch result, r/iOSProgramming mirror](https://axebps-redlib.hf.space/r/iosprogramming)

### Inferences
- In mobile developer communities, credibility comes from shipped apps, open-source libraries and writing, not site visuals. A standout portfolio should combine both: OS-level craft and evidence (apps, metrics, packages, posts).

### Gaps
- Could not retrieve specific r/androiddev or r/iOSProgramming "rate my portfolio" threads, or X posts.
- No awesome-list specific to mobile developer portfolios was found.

## What are common clichés in mobile-dev portfolios to avoid?

### Takeaway
The generic mobile developer portfolio is a dark, one-page template: hero with a "Hi, I'm X, Flutter/iOS developer" line, a skills-logo grid, project cards with flat screenshots and store badges, and a contact form. The creative counter-cliché (a phone or OS clone) is now itself becoming common, and it draws "what is this showing off?" criticism when it lacks substance.

### Cited Findings
- Templates dominate: many Flutter web portfolios are fork-and-edit templates ("fork the repo, edit the data folder, and deploy"), and Fiverr and Udemy sell them. — [adityathakurxd/flutter_portfolio](https://www.github.com/adityathakurxd/flutter_portfolio); [Udemy](https://www.udemy.com/course/flutter-web-create-a-responsive-sleek-developer-portfolio/); [Fiverr](https://www.fiverr.com/aimencodexai/build-a-professional-portfolio-web-app-using-flutter)
- Mistakes implied by JobRoadmaps' criteria: vague adjectives without numbers, broad skills lists without a specialty, unverifiable claims, unexplained architecture, stale activity, templated voice. — [JobRoadmaps](https://jobroadmaps.com/portfolios/mobile-developer)
- Toy projects: the community asks for projects beyond "to-do lists and weather apps". — [r/iOSProgramming mirror](https://axebps-redlib.hf.space/r/iosprogramming)
- Heavy screenshots and slow loads in Flutter portfolios, and SEO blind spots. — [r/FlutterDev threads](https://www.reddit.com/r/FlutterDev/comments/ybhys7/portfolio_website_using_flutter_web_opensource); [Code with Andrea](https://codewithandrea.com/videos/flutter-web-html-css-js-performance-comparison/)
- OS-clone novelty without purpose draws skepticism ("What are you trying to show off?"). — [HN mirror](https://hn.svelte.dev/item/48612095)
- Generic glassmorphism: "Liquid Glass" portfolio redesigns in 2025 are often just CSS `backdrop-filter` glassmorphism. — [DEV.to Jerophin](https://dev.to/jerophin_be9c10e686b76186/how-i-added-apples-liquid-glass-effect-to-my-portfolio-react-css-tricks-3gbk); [DEV.to CodenificienT](https://dev.to/codenificient/17-redesigning-my-portfolio-website-2aeo); [Barış Bali](https://barisbali.github.io)
- Broken mobile UX on a mobile developer's own site: even showcase repos admit "mobile view may still have a few responsive issues", and ChrisHub notes a Safari bug. — [WebSearch summary of GitHub portfolio repos](https://github.com/AladdineDev/portfolio); [chrishub](https://github.com/chrisbinsunny/chrishub)

### Inferences: the gap (generic vs. standout)
- **What most do**: template layout, logo wall of skills, flat screenshots in stock iPhone frames, App Store/Play badges, little or no metrics, no motion craft, often poor on phones and slow.
- **What creative ones do**: phone or OS simulation (React/Three.js), 3D devices, Dynamic Island navigation, simulator-video feeds, all-Flutter or all-Compose sites.
- **What nobody verified here combines** (opportunity for a standout):
  1. A platform-faithful phone shell that feels native (real iOS spring curves or Material 3 Expressive motion, haptic-like micro-interactions, correct typography) and also works as a normal, crawlable, fast HTML site (progressive enhancement; content readable without JS).
  2. Real apps running in the frame: lazily loaded Flutter or CMP-Wasm builds of the developer's own UI, or scrubbable simulator recordings for native-only apps, shown only after the user taps.
  3. Evidence inside the metaphor: App Store-style product pages with real ratings, downloads, crash-free %, release notes and changelog as "update history", and architecture case studies as "app details".
  4. Mobile-first quality: the site itself should be excellent on a phone (where the metaphor can switch to a real full-screen app feel, as Tetra Dragon switches layouts), plus PWA install, dark mode and reduced-motion support.
  5. A per-app visual identity in the style of Yorben, instead of one template applied to every project.

### Gaps
- No quantitative recruiter study specific to mobile portfolio design was found. One "68% of recruiters" stat appeared only on a secondary site and could not be verified, so it is excluded.
