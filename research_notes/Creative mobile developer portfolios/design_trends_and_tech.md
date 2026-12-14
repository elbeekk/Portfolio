# Creative Web Design & Interaction Trends for Portfolios (2025–2026) and Enabling Tech Stacks

Research date: 1 Dec 2026. Sources are mostly 2025–2026 trade blogs, official docs/changelogs, and tech press. Aggregator and vendor blogs are labelled where relevant. Several primary pages (Webflow 2026 trends, Codrops year-in-review, Codrops Bruno Simon case study) blocked fetching, so some findings rely on search snippets. Those are flagged.

---

## 1. Which visual trends are prominent in 2025–2026?

### Takeaway
The 2026 mainstream trend lists agree on a few themes: bold or kinetic typography, saturated "dopamine" or Y2K color, 3D and immersive elements, scroll storytelling and micro-interactions, experimental navigation, bento grids, neo-brutalism, retrofuturism, and tactile neumorphism. At the high end (Codrops/Awwwards), shaders and WebGPU/TSL effects have moved from backgrounds into UI elements, page transitions and scroll pipelines. Liquid Glass is the defining "glass" reference after iOS 26, but its legibility backlash and Apple's iOS 27 slider make glass a choice to handle with care, not a default.

### Cited Findings
**Mainstream 2026 trend reports**
- Figma's "Top Web design trends for 2026" lists:
  - 3D/immersive elements (interactive 3D, scroll-triggered animation, AR previews)
  - Experimental navigation (radial menus, hidden drawers, interactive maps, nonlinear layouts; e.g. Locomotive, Google Arts & Culture)
  - Vibrant palettes (saturated, neon gradients, Y2K hues)
  - Bold typography (oversized headlines, kinetic lettering, variable fonts)
  - Dark mode as a standard option with a toggle
  - Motion design (micro-animations, scroll-based storytelling)
  - Gamified design (points, badges, streaks)
  - Neumorphism (soft raised/inset shadows)
  - Retrofuturism (neon, chrome, pixel art)
  - Maximalism
  - Collage/scrapbook
  - Neo-brutalism / "anti-design"
  - Sustainable web design (lean code, accessibility features)
  - AI trends: agentic chatbots, voice interfaces, adaptive "progressive" forms

  — [Figma Resource Library](https://www.figma.com/resource-library/web-design-trends/)
- Aggregated 2026 lists also cite:
  - A comeback of bright, saturated palettes "fueled by Y2K nostalgia, retro patterns, and 'dopamine design'"
  - Oversized fonts
  - Playful, non-functional interactions. One example is a developer portfolio where elements scatter when the cursor passes over them.

  — [IONOS Digital Guide](https://www.ionos.com/digitalguide/websites/web-design/webdesign-trends/) (vendor blog)
- "Bento Blocks" grid layouts are listed as a 2026 trend, framed as organizing a page the way people scan it — [GoDaddy](https://www.godaddy.com/resources/skills/web-design-trends) (vendor blog)
- DesignRush frames 2026 as "Why Polished Is No Longer Enough." It pushes distinctive, human-centered experiences that stay fast, accessible, and readable by search engines and AI systems — [DesignRush](https://www.designrush.com/agency/website-design-development/trends/web-design-trends) (agency directory, commercial)
- Webflow published "8 web design trends to watch in 2026" — [Webflow blog](https://webflow.com/blog/web-design-trends-2026). The page failed to fetch (header overflow), so its contents are unverified.

**High-end/creative-dev trends (Codrops 2025–2026 archive, from search snippets)**
- 2026 Codrops content is dominated by WebGPU + Three.js TSL work:
  - Jan: text dissolve into dust/petals (MSDF text)
  - Apr: infinite procedural landscape, using compute shaders and indirect drawing for millions of grass blades
  - May: Shader.se's scroll-driven WebGPU pipeline
  - Jun: persistent page transitions with WebGPU and vanilla JS
  - Later: custom-shaped cursor trails (brush shapes instead of the radial blob), a Three.js Geometry Painter with WebGPU/TSL
  - Oct: porting Paper's shaders to WebGPU so they run on page elements

  — [Codrops 2026/01](https://tympanus.net/codrops/2026/01/), [2026/04](https://tympanus.net/codrops/2026/04/), [2026/05](https://tympanus.net/codrops/2026/05/), [2026/06](https://tympanus.net/codrops/2026/06/), [2026/10](https://tympanus.net/codrops/2026/10/)
- "Web Shaders: The Next Big Trend in UI Design" describes a component library of WebGPU shader effects. It suggests shaders are moving into reusable UI components — [Abduzeedo](https://abduzeedo.com/node/89081)

**Liquid Glass / glassmorphism revival**
- iOS 26 Liquid Glass drew criticism for legibility and contrast in core system UI (Control Center, notifications), plus "Windows Vista Aero" comparisons — [Apple Developer Forums thread](https://developer.apple.com/forums/thread/811219); [Infinum](https://infinum.com/blog/apples-ios-26-liquid-glass-sleek-shiny-and-questionably-accessible/)
- iOS 26.1 added a Clear/Tinted Liquid Glass choice under Display & Brightness, alongside the existing Reduce Transparency and Increase Contrast settings — [MacRumors how-to](https://www.macrumors.com/how-to/ios-26-1-reduce-liquid-glass-effects/); [Gulf News](https://gulfnews.com/technology/companies/apple-yields-tinted-control-in-ios-261-beta-4-tones-down-liquid-glass-after-backlash-1.500315176). Creative Bloq (23 Oct 2025) asked "Is Apple losing faith in Liquid Glass?" — [Creative Bloq](https://www.creativebloq.com/web-design/ux-ui/is-apple-losing-faith-in-liquid-glass)
- **WWDC 2026 / iOS 27 (June 2026)** changes:
  - A Liquid Glass transparency slider (reported range: fully opaque to fully clear)
  - Extra Liquid Glass layers in app icons to fix blurriness
  - Better adaptation to Reduce Transparency and Increase Contrast
  - macOS 27 fixes to corner radius and sidebars

  — [MacRumors, 10 Jun 2026](https://www.macrumors.com/2026/06/10/how-liquid-glass-is-changing-in-ios-27/); [SiliconANGLE, 8 Jun 2026](https://siliconangle.com/2026/06/08/apple-refines-liquid-glass-design-expands-child-safety-tools-wwdc/); [TweakTown](https://www.tweaktown.com/news/112090/apple-is-adding-a-liquid-glass-slider-in-ios-27-after-a-year-of-user-complaints-about-readability/index.html). One outlet says the slider was not shown on stage and appeared in the public beta — [Neowin](https://www.neowin.net/news/apple-finally-brings-the-slider-for-liquid-glass-and-many-other-changes/)
- **Building Liquid Glass on the web:**
  - The basic recipe is a semi-transparent background, `backdrop-filter` blur and saturation, and a light border.
  - `backdrop-filter` functions cannot displace pixels, so true refraction needs an SVG `feDisplacementMap` filter. That works reliably only in Chromium and is described as "experimental and isn't production-ready."

  — [LogRocket](https://blog.logrocket.com/how-create-liquid-glass-effects-css-and-svg/); [Frontend Masters](https://frontendmasters.com/blog/?p=6644); [ekino/Medium](https://medium.com/ekino-france/liquid-glass-in-css-and-svg-839985fcb88d); [DEV: 6 ways](https://dev.to/devyatov/liquid-glass-on-the-web-6-ways-to-build-it-with-css-and-svg-3m07)
- A W3C CSSWG issue (June 2025) notes that `backdrop-filter` applies uniformly across element bounds and proposes a falloff property — [W3C public-css-archive](https://lists.w3.org/Archives/Public/public-css-archive/2025Jun/0348.html)
- Guidance: under `prefers-reduced-transparency: reduce`, switch glass panels to an opaque background and drop `backdrop-filter` — [The Plus Addons](https://theplusaddons.com/blog/liquid-glass-ui/) (plugin vendor blog)

### Inferences
- For a mobile developer, Liquid Glass is a strong signal that the site speaks the language of current iOS. But the 2025–26 backlash and Apple's own iOS 27 slider make a reduced-transparency toggle or fallback part of the trend itself. A "glass intensity" control that mirrors iOS 27's slider would be on-trend and a design statement.
- Mainstream lists (Figma, IONOS, GoDaddy) lag the creative-dev frontier. Codrops shows that shaders, WebGPU and TSL used as UI material (text, cursor, transitions) are the cutting edge, not just hero backgrounds.
- Bento grids, dark mode and micro-interactions are now baseline expectations rather than differentiators. Kinetic type, shader-as-UI and playful physics are where distinctiveness sits.

### Gaps
- No primary Awwwards "2026 trends" report was retrieved. Webflow's 2026 list could not be fetched.
- No quantitative data (e.g. the share of Awwwards SOTDs using WebGL) was found.
- Sound design, visionOS-inspired spatial UI, and AI-driven generative personalization were not covered by the sources found, beyond Figma's mention of AI chat and voice. They could not be verified as named 2026 trends.

---

## 2. Which interaction paradigms are used for portfolios?

### Takeaway
Playable 3D worlds and games remain the signature high-end portfolio format. Bruno Simon rebuilt his famous car portfolio in 2025 on WebGPU/TSL, and new playable portfolios kept appearing in 2026. "Chat with my portfolio" RAG bots are very common among developers but contested as a gimmick. View transitions are now a practical cross-browser tool for app-like navigation. Experimental and nonlinear navigation is named as a mainstream 2026 trend.

### Cited Findings
- **Playable/3D world portfolios:**
  - Bruno Simon's 2025 portfolio (bruno-simon.com, "folio 2025") rebuilds his car-driving Three.js world, now rendered with TSL on WebGPU with a fallback. It was documented in devlogs, including responsive design (Devlog 10) and performance (Devlog 13) — [Awwwards case study](https://www.awwwards.com/brunos-portfolio-case-study.html); [Web Game Dev Newsletter #027](https://buttondown.com/webgamedev/archive/issue-027/), [#030](https://buttondown.com/webgamedev/archive/issue-030/)
  - Codrops published "Self Doubt and the Quest for Fun: How I Ended up Turning my Portfolio into a Game" (6 Oct 2025) — [Codrops](https://tympanus.net/codrops/2025/10/06/self-doubt-and-the-quest-for-fun-how-i-ended-up-turning-my-portfolio-into-a-game/) (403 on fetch; title only)
- **More 2026 examples:**
  - "Sketching the impossible: a 3D portfolio built without a single 3D model" — [Codrops, 11 Jun 2026](https://tympanus.net/codrops/2026/06/11/sketching-the-impossible-a-3d-portfolio-built-without-a-single-3d-model/)
  - "Where Worlds Take Shape — A Playable WebGL Portfolio built with Three.js" — [three.js forum](https://discourse.threejs.org/t/where-worlds-take-shape-a-playable-webgl-portfolio-built-with-three-js/92294)
  - Mathis Biabiany's new portfolio — [three.js forum](https://discourse.threejs.org/t/mathis-biabiany-new-portfolio/93340)
- **Awwwards recognition:**
  - The Portfolio Honors listing shows "Bruno's Portfolio" with Developer Award and SOTD badges.
  - Listing snippets show "Site of the Year 2025" Developer Award badges for the Lando Norris site (OFF+BRAND.) and "Messenger" by abeto.

  These are unconfirmed and come from fragmented listing pages — [Awwwards Portfolio category](https://www.awwwards.com/inspiration_search/winner_category_portfolio/)
- **AI chat ("ask/interrogate my portfolio"):**
  - Many developer portfolios embed RAG chatbots that answer from the owner's projects and posts.
  - Stacks include Next.js + FastAPI + LangChain, and hosted RAG such as Dify.
  - One designer prefers the phrase "interrogate my portfolio."
  - One AI engineer deliberately shipped without a bot.

  — [GitHub royamit1/Portfolio](https://github.com/royamit1/Portfolio); [DEV: AI chat that speaks as me](https://dev.to/mjd/how-i-built-an-ai-chat-that-speaks-as-me-1hn3); [Contra: retrieval-light RAG](https://contra.com/p/kXmYoRgm-ai-portfolio-guide-retrieval-light-rag-for-a-creative-practice); [DEV: a portfolio that actually gets read](https://dev.to/yukaty/a-portfolio-that-actually-gets-read-3j0n). The search found no industry data showing it is a measured "trend."
- **Experimental/nonlinear navigation** (radial menus, interactive maps, hidden drawers) and **gamified design** are listed as 2026 trends — [Figma](https://www.figma.com/resource-library/web-design-trends/)
- **Playful physics:** a developer portfolio where elements scatter away from the cursor is cited as a 2026 "playful interaction" example — [IONOS](https://www.ionos.com/digitalguide/websites/web-design/webdesign-trends/)
- **View transitions:**
  - Same-document View Transitions became Baseline Newly Available when Firefox 144 shipped on 14 Oct 2025 — [web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available?hl=en)
  - Cross-document (MPA) view transitions are in Chrome 126+ and Safari 18.2+. Firefox support is partial or behind a flag according to caniuse snapshots, and Firefox's Interop 2026 focus is same-document only — [web-features explorer](https://web-platform-dx.github.io/web-features-explorer/features/cross-document-view-transitions); [caniuse](https://caniuse.com/cross-document-view-transitions); [Mozilla Hacks: Interop 2026](https://hacks.mozilla.org/2026/02/launching-interop-2026/)
  - Persistent WebGPU page transitions are a 2026 Codrops tutorial topic — [Codrops 2026/06](https://tympanus.net/codrops/2026/06/)

### Inferences
- For a mobile developer, an "OS/device simulation" maps naturally to their craft: the portfolio as a phone, with app icons as projects and view transitions as app launches. Playable-world portfolios set a very high bar, and most visitors (recruiters) need a fast escape hatch to plain content. Bruno Simon's site and the many forum examples suggest the format is well-trodden, so differentiation needs a concept twist.
- Because Firefox cross-document support is still partial, an SPA or same-document view transitions are safer for app-like navigation than relying on MPA transitions.
- An AI chat feature reads as more credible when it is scoped (e.g. answers only from case studies, with citations) than as a generic bot, given the counter-sentiment.

### Gaps
- No sources were found specifically on command-palette/terminal portfolios, OS-simulation portfolios (e.g. macOS/Windows clones), or sound design in portfolios in 2025–2026. These patterns exist anecdotally, but no citable 2025–26 source was retrieved.
- Awwwards 2025 Portfolio Site of the Year could not be confirmed.

---

## 3. Current tooling and its 2026 status/licensing

### Takeaway
The 2026 creative stack centers on Three.js `WebGPURenderer` + TSL, with an automatic WebGL2 fallback. It is current at r187 (Oct 2026) and supported in all major browsers on most platforms. R3F 9 supports it with caveats. GSAP is fully free, including all former Club plugins, since April 2025 (Webflow), with a non-compete clause. Motion (ex-Framer Motion) is independent at motion.dev. Lenis is active on 1.3.x. Theatre.js appears stalled. Rive and Spline are freemium with watermarks or splashes on free exports.

### Cited Findings
**Three.js / WebGPU / TSL / R3F**
- `WebGPURenderer` has been usable since r171 (29 Nov 2024). The current release per the guide's FAQ is r187 (30 Oct 2026), with code checked against r186 (Sep 2026). Breaking changes:
  - r181 deprecated the `*Async` methods
  - r183 renamed `PostProcessing` to `RenderPipeline`
  - r186 removed `PCFSoftShadowMap` for `WebGPURenderer`

  — [Utsubo WebGPU migration guide (updated 24 Sep 2026)](https://www.utsubo.com/blog/webgpu-threejs-migration-guide)
- WebGPU browser support (Sep 2026):
  - Chrome/Edge 113+ on Windows, macOS and ChromeOS
  - Linux from Chrome 144 (Intel Gen12+) and 147 (NVIDIA on Wayland)
  - Chrome Android 121+ (Android 12+)
  - Firefox 141+ on Windows; Apple Silicon Macs from 145/147. Firefox on Intel Macs, Linux and Android: not yet in stable.
  - Safari 26 on macOS, iOS, iPadOS and visionOS
  - About 87% global support (caniuse, Aug 2026)

  — [Utsubo](https://www.utsubo.com/blog/webgpu-threejs-migration-guide)
- **Fallback:** the backend is chosen once at `init()`. It falls back to WebGL2 with a warning. Check the active backend with `renderer.backend.isWebGPUBackend`. If both backends fail, `init()` rejects and you need a static fallback. `ShaderMaterial`, `RawShaderMaterial` and `onBeforeCompile` do not work with `WebGPURenderer`; use TSL node materials instead. TSL compiles to WGSL on WebGPU or GLSL on WebGL2 — [Utsubo](https://www.utsubo.com/blog/webgpu-threejs-migration-guide)
- **Imports:** `three/webgpu` and `three/tsl`. The official manual recommends always upgrading to the latest release because the renderer improves with each one — [threejs.org manual](https://threejs.org/manual/en/webgpurenderer)
- **R3F:** version 9 is stable (9.8.0, 22 Sep 2026) and v10 is in alpha. The async `gl` factory needs `await renderer.init()`, and node materials need `extend(THREE)` from `three/webgpu`. Reported incompatibilities with `WebGPURenderer`: Drei `Text`, `Environment` with children, and `@react-three/postprocessing` — [Utsubo](https://www.utsubo.com/blog/webgpu-threejs-migration-guide)
- **Performance:** WebGPU is not universally faster; some forum reports show `WebGPURenderer` slower than `WebGLRenderer`. Bundle size rose from 792 KB to 1,155 KB (minified) when `WebGLRenderer` was imported alongside `three/webgpu`. The official compute-particles demo runs 200k particles — [Utsubo](https://www.utsubo.com/blog/webgpu-threejs-migration-guide)
- **Production readiness is disputed:** some say it is ready now that Safari 26 supports it ([Sensei Notes, Jan 2026](https://buttondown.com/wawasensei/archive/sensei-notes-01-webgpu-is-ready-for-production)); others advise pinning versions because APIs still change ([skills.sh three.js package](https://skills.sh/openaec-foundation/three.js-claude-skill-package/threejs-impl-webgpu))

**GSAP**
- Webflow (which acquired GreenSock) made GSAP 100% free for everyone, Webflow customer or not. That includes the formerly paid Club plugins such as SplitText and MorphSVG, under the "Standard 'No Charge' License," effective 30 Apr 2025. GSAP 3.13 was the release that shipped it — [Webflow blog](https://webflow.com/blog/gsap-becomes-free); [GSAP license](https://gsap.com/community/standard-license/); [GSAP 3.13 blog](https://gsap.com/blog/3-13/)
- **License caveat:** Webflow owns the IP. The license excludes "Competitive Products," meaning tools that let users create animations through a visual builder similar to Webflow, without written permission — [GSAP standard license](https://gsap.com/community/standard-license/); [Wind River license summary](https://open.windriver.com/info/uni-license-list/licenses/gsap-standard-no-charge-2025.html)
- The `gsap-trial` package is deprecated — [npm gsap-trial](https://npmjs.com/package/gsap-trial)

**Motion (formerly Framer Motion)**
- Framer Motion became independent as "Motion" (motion.dev) in Nov 2024. It now has vanilla JS APIs beyond React, and the React import moved to `motion/react` — [motion.dev announcement](https://motion.dev/blog/framer-motion-is-now-independent-introducing-motion); [migration docs](https://motion.dev/docs/migration)
- One source reports npm v13.2.0 on 2 Sep 2026, and that Framer overrides still import `framer-motion` — [DEV guide 2026](https://dev.to/stacknotice/framer-motion-motion-react-animations-complete-guide-2026-3e7l) (secondary; verify on the [motion.dev changelog](https://motion.dev/changelog?type=major))
- **Outdated flag:** tutorials that use the `framer-motion` package name for new projects are outdated.

**Lenis**
- Lenis by darkroom.engineering is free and open source. It is on the 1.3.x line (README v1.3.25; docs index v1.3.26) and actively updated through 2025 — [unpkg lenis README](https://unpkg.com/lenis@1.3.25/README.md); [GitHub README](https://raw.githubusercontent.com/darkroomengineering/lenis/main/README.md)

**Theatre.js**
- Theatre.js looks stalled:
  - Snyk classifies it as "Inactive"
  - The public repo's last push was 14 Aug 2024 per ecosyste.ms
  - Development reportedly moved to a private repo
  - The README still says 1.0 is "around the corner"
  - The team's later announcement is titled "Seed"

  — [Snyk](https://snyk.io/advisor/npm-package/theatre); [ecosyste.ms](https://awesome.ecosyste.ms/projects/github.com%2Ftheatre-js%2Ftheatre); [GitHub](https://github.com/theatre-js/theatre); [theatrejs.com/blog/announcing-seed](https://www.theatrejs.com/blog/announcing-seed)
- **Outdated flag:** treat Theatre.js as risky for new projects.

**Rive**
- Rive's pricing page headline is "Build and ship for free"; free exports play a Rive splash screen. Paid tiers per aggregators: Cadet $9/mo, Voyager $32, Enterprise $120 — [Rive pricing](https://rive.app/pricing); [Toolradar](https://toolradar.com/tools/rive/pricing); [comparetiers](https://comparetiers.com/tools/rive)
- Open-source runtimes cover Web, iOS, Android, Flutter, React, React Native, Unity and Unreal — [comparetiers](https://comparetiers.com/tools/rive)

**Spline**
- Free web exports carry a watermark. Paid plan prices are inconsistent across aggregators (Starter $12–15/seat; Professional $20–25), and plans changed in 2026 — [Spline pricing](https://www.spline.design/pricing); [PricingSaaS](https://pricingsaas.com/companies/spline); [frontdeskreview](https://frontdeskreview.com/software/design-tools/spline/)
- Export is via public URL / Spline Viewer, plus React/JS. Users report lag on mobile (anecdotal) — [Spline docs FAQ](https://docs.spline.design/doc/faq/docJF3WvgXVz); [comparedge](https://comparedge.com/tools/spline)

**CSS-native animation**
- Same-document View Transitions are Baseline (Oct 2025) — [web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available?hl=en)
- Safari lists scroll-driven animations as implemented in its Interop 2026 announcement — [WebKit: Interop 2026](https://webkit.org/blog/17818/announcing-interop-2026)
- Chrome 146 adds scroll-*triggered* animations (distinct from scroll-driven); Firefox and Safari do not support them — [web.dev March 2026](https://web.dev/blog/web-platform-03-2026)

### Inferences
- **Recommended creative stack for late 2026:** Astro or Next.js shell; Three.js r18x `WebGPURenderer` + TSL (or R3F 9 if React, avoiding the incompatible Drei and postprocessing pieces); GSAP (free, including SplitText, ScrollTrigger and MorphSVG) or Motion for UI animation; Lenis for smooth scroll; Rive for interactive vector UI and state machines. Rive is especially relevant for a mobile dev because the same runtime ships in Flutter, iOS and Android apps.
- Old WebGL `ShaderMaterial` tutorials do not port to `WebGPURenderer` directly. New shader work should be written in TSL from the start.
- Theatre.js should be swapped for GSAP timelines or Blender-authored camera paths.
- Pin Three.js versions; breaking changes landed in r181, r183 and r186.

### Gaps
- No primary data on Astro vs Next.js usage for creative portfolios. No 2026 status found for Framer Sites (the no-code builder) or Webflow Interactions for portfolios.
- The Webflow and GSAP pages were not fully fetched; the license details come from search snippets of the official pages.
- Spline and Rive prices come from aggregators and conflict, so check the vendor pages.

---

## 4. Performance and accessibility for heavy creative sites

### Takeaway
The consensus practice:
- Paint meaningful HTML first: the LCP should be text or an image, not an empty canvas.
- Lazy-load the 3D bundle after first paint.
- Keep the main thread free for INP, using Workers and OffscreenCanvas where possible.
- Cap pixel ratio by device tier.
- Honor `prefers-reduced-motion` (static poster, no auto-rotation or continuous shaders) and `prefers-reduced-transparency`.
- Always ship a static fallback for no-WebGPU/WebGL or context loss.

### Cited Findings
- **LCP:** on a Three.js hero the LCP element is usually the canvas, and an empty canvas delays LCP. Either render a real image or headline before the 3D, or make the canvas paint a first frame fast. Defer the 3D bundle past first paint, and consider a static image on mobile — [Hon Tran: CWV for animation-heavy sites](https://www.hontran.dev/blog/core-web-vitals-for-animation-heavy-sites) (practitioner blog)
- **INP:** move heavy compile work into a Web Worker with OffscreenCanvas. One report kept INP under 100 ms during load by keeping the main thread clear — [HackerNoon: interaction budget for WebGL](https://hackernoon.com/the-interaction-budget-keeping-webgl-interfaces-usable-on-real-devices) (practitioner)
- **prefers-reduced-motion:** the reduced-motion branch should skip auto-rotation and continuous shaders, or render a static poster. Test it separately, because heavier reduced-motion code paths can worsen INP — [GitHub wiki: motion that doesn't break CWV](https://github.com/Laith0003/ux-skill/wiki/How-to-add-motion-that-doesnt-break-Core-Web-Vitals); [Hon Tran](https://www.hontran.dev/blog/core-web-vitals-for-animation-heavy-sites)
- **WebGL hygiene (MDN):** you cannot query VRAM, so be conservative; reuse geometries and materials; batch draw calls; handle context loss — [MDN WebGL best practices](https://developer.mozilla.org/en-US/docs/WebGL/WebGL_best_practices)
- **SEO for 3D sites:** there is a 2026 guide on making WebGL/Three.js sites rankable — [Utsubo SEO guide](https://www.utsubo.com/blog/webgl-three-js-site-seo-rankable-guide) (not fetched)
- **WebGPU fallback:** `WebGPURenderer` falls back to WebGL2 automatically. If `init()` rejects, show a static fallback — [Utsubo](https://www.utsubo.com/blog/webgpu-threejs-migration-guide)
- **Glass accessibility:** use opaque surfaces under `prefers-reduced-transparency: reduce` — [The Plus Addons](https://theplusaddons.com/blog/liquid-glass-ui/). Apple's own iterations (iOS 26.1 Tinted option, iOS 27 slider) were driven by readability complaints — [MacRumors](https://www.macrumors.com/2026/06/10/how-liquid-glass-is-changing-in-ios-27/)
- **Sustainability:** sustainable web design (lean code, optimized images, keyboard-only flows, high contrast) is itself listed as a 2026 trend — [Figma](https://www.figma.com/resource-library/web-design-trends/)
- **Mobile Spline:** users report notable mobile lag with Spline scenes (anecdotal) — [comparedge](https://comparedge.com/tools/spline)
- **Mobile performance in practice:** Bruno Simon's 2025 devlogs include dedicated responsive-design and performance entries — [Web Game Dev Newsletter #030](https://buttondown.com/webgamedev/archive/issue-030/)

### Inferences
- For a mobile developer's portfolio, mobile performance is part of the pitch. A heavy 3D world that janks on a mid-range Android phone undercuts the "I build smooth mobile apps" message. A tiered approach fits:
  - Full WebGPU on capable devices
  - Reduced effects on WebGL2
  - A static, fast HTML layer with all content for crawlers, recruiters and reduced-motion users
- Provide an explicit "skip to plain/classic view" toggle and motion/sound toggles alongside the media-query defaults.

### Gaps
- Official Core Web Vitals thresholds were not re-verified in this session. Commonly cited "good" values are LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1; confirm on [web.dev](https://web.dev/articles/top-cwv).
- No 2026 HTTP Archive data was found specific to WebGL or creative sites. The [2025 Web Almanac performance chapter](https://almanac.httparchive.org/en/2025/performance) exists but was not fetched.
- No citable guidance found on sound-design accessibility (autoplay policies, mute defaults) for portfolios.
