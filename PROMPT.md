# PROMPT — Ink IT "Imprint" v5.3: Intro Logo, Navbar Regression, Scroll Smoothness, Connected Lower Sections, Footer Redesign

You are a senior creative front-end engineer on the Ink IT Solutions Next.js 16 / React 19 / R3F codebase (`DESIGN.md` v5.2 context). The hero is now in good shape (planet left, text right, scroll cue, chapter counter). Five problems remain, seen in 5 new screenshots (**S1** hero · **S2** loader at 20% · **S3** client logo wall · **S4** certifications · **S5** footer). Fix them as specified. Do not touch what already works (hero composition, chapter text, chapter rail, kinetic type) except where listed.

> **How to run:** 6 phases. Execute **only the phase I name** per session ("Run Phase 3"). Every phase ends with a **Gate**: measured evidence and screenshots you have actually viewed. Don't claim done from reading code.

---

## 0. Standing rules (unchanged)
- Content = live site via `data/*` (v5.1 scrape layer). **No invented copy, claims, badges or routes.** Functional UI labels ("Next", "1 / 4", "Back to top") are fine. Where a section title isn't on the live site, use a plain functional label and list it in the report as **needs client approval**.
- One `<canvas id="webgl">`; ≥12px text; mono only inside `[data-numeric]`; **no card inside a card**; typographic quotes; WCAG 2.2 AA; reduced-motion fallback with CLS 0; mascot ban.
- QA bridge `window.__imprint` (only when `NEXT_PUBLIC_QA=1`) stays; extend it where a phase says so.
- Reference viewports for all gates: **1918×917**, 1536×730, 1366×657, 1440×900, 768×1024, 390×844.

---

## 1. Diagnosis

| ID | Evidence | Problem | Probable cause | Phase |
|---|---|---|---|---|
| **V1** | S2 | Loader logo looks **embossed / thick-bordered**: double edges, dark inner gaps | The brand ridge paths are **filled outline shapes**. The draw-in strokes their *outline* (`stroke-dasharray`) and then fills at partial opacity → doubled edge + overlap shading. Probably also uses the planet's heavy mark instead of the clean header artwork | 2 |
| **V2** | S1, S3, S4, S5 | **No navbar at all** on any screen (S1 even shows an empty header border line at the top). It existed before the intro was added | Chrome (header, rail, counters) is gated behind an intro state that never flips to "ready" (or `inert/opacity:0` is never cleared) | 1 |
| **V3** | user report | **Planet motion on scroll is not smooth** | Compounded smoothing (scroll lerp + stage blend + camera/root lerp), frame-rate-dependent `lerp(0.025)`, short stage blend windows (planet "snaps" between holds), possibly native `scroll-behavior:smooth` stacked on JS damping, heavy per-frame cost (transmission pass, shadows, many lights), DOM updates via `top`/layout | 3 |
| **V4** | S3, S4, S5 | After the 900vh experience the page falls into **ordinary stacked sections**: no planet, no shader, no grid hairlines, no chapter rail, different layout language (pills, cards, mono "01/04"), so it reads as a different site | The experience ends at Ch7; everything after is normal flow | 4 |
| **V5** | S3 | Headline "Trusted bv Enterorises." — **descenders of y and p are clipped**; headline also appears selected (teal highlight) | Word-mask `overflow:clip` has too little bottom padding for Plus Jakarta descenders; `::selection` too loud | 4 |
| **V6** | S3, S4, S5 | **Invented / unverifiable content**: "ENTERPRISE CREDIBILITY", "VERIFIED ENTERPRISE TRUST", "Trusted by Enterprises. Built for Impact.", "tier-1 organizations globally", sector tabs (Technology & Enterprise IT, Consumer & Life Sciences…), "View All 22", "Active Certifications · 2026 Audit Complete", "Verified SAP PartnerFinder ID", long capability blurbs inside cert cards, footer "Enterprise Clients 50+ Australia, APAC, USA & Middle East", footer links "Enterprise Case Studies", "About INK IT Solutions" | Content not on the live site | 4, 5 |
| **V7** | S3, S4 | Card-in-card (panel containing cards containing badge tiles), mono for "01–04" and "04 / 04", "Verify" overlaps the caption in cert card 2 | Layout and Mono-Diet violations | 4 |
| **V8** | S5 | Footer: four trust cards **plus** a "Trust & Governance" column **plus** the cert section above = the same 3–4 credentials shown 3 times; container edges don't align (rule line spans x=121–1800, content x=205–1717); social icons sit at the top-left of their tiles instead of centred; newsletter placeholder truncated; offices reduced to "AU, US, IN" (live has 6 countries) | Unplanned accretion | 5 |

---

## PHASE 1 — Navbar regression + "chrome ready" contract (V2)

1. **Diagnose first, then fix.** In the running build, inspect the DOM at `/` after the intro finishes and report: does `<header>` exist, its computed `opacity`, `visibility`, `transform`, `z-index`, `inert`, `aria-hidden`, parent `data-*` state, and whether any ancestor has `overflow:hidden` + transform/clip-path that hides it. Record this in `reports/v5.3-navbar-diagnosis.md` before changing code.
2. **Contract:** `IntroController` owns a single attribute `data-chrome` on `<html>`: `pending → ready`. Header, chapter rail, chapter counter, grid hairlines, scroll cue and cursor render in their final DOM position from the start (SSR) and are **revealed by CSS from `data-chrome="ready"`** — never created or removed by the intro. `data-chrome` MUST become `ready` in a `finally` block of the intro flow **and** by a failsafe timer (`7.5s` after mount) **and** immediately when `?intro=0`, on client-side navigations, and under reduced motion. The intro can never leave chrome hidden.
3. **Navbar spec** (re-confirm; it's the earlier spec, now enforced): height 72px; logo (header artwork) left; centre nav **Our offerings · Media · Our story · CoE** with the *resolved live hrefs*; right group **SAP Gold badge, LinkedIn, Careers (external), Contact (pill)**. Scrim: 120px gradient `rgba(5,11,23,.88)→0` + masked `backdrop-filter: blur(10px)`; nav text 12px, `.14em` tracking, subtle text-shadow. **Condensed state** after Ch1: height 60px, stronger blur, logo scales 0.9; never auto-hides. Mobile: hamburger + drawer (focus-trapped, Esc closes, includes Careers, Contact, SAP badge, LinkedIn). Active-link indicator: teal underline for the current route / current chapter's nav item (Our offerings is active during Ch3–Ch4).
4. **Header on every route** (`/`, `/services`, `/services/*`, `/our-story`, `/contact-us`, legal pages, Media, CoE) — it lives in the root layout, not inside the homepage experience component.

**Gate 1:** Playwright: at `/` after intro, at scroll 0, 0.3, 0.6, 1.0 and in the footer: `header` has `opacity:1`, `visibility:visible`, rect.top = 0, rect.height ∈ [60,72], contains all 4 nav links + Contact; same on 6 other routes. A test that **forces the intro to throw** (inject error via a QA flag) and asserts chrome still becomes `ready` ≤ 7.6s. Screenshots at 6 viewports reviewed.

---

## PHASE 2 — Intro logo: clean "version 2" (V1)

**Interpretation (apply this exactly):** the loader must show the **clean thin-line fingerprint mark exactly as it appears in the header logo** (the version that looks right in S1's header earlier), then resolve into the **full lockup** (mark + INK IT SOLUTIONS wordmark + "Imprint your future") — i.e. two logo versions in one sequence. Never the heavy filled/stroked ridge artwork used to extrude the 3D planet. Before coding, list every file in `public/brand/` and the header's logo source in `reports/v5.3-logo-audit.md`; pick the header's mark artwork as `INTRO_MARK_SRC` and the header lockup as `INTRO_LOCKUP_SRC` (both constants at the top of `IntroController.tsx`). If a file in `public/brand/` is explicitly named as a second/alternate logo version and it is the clean one, use it and say so in the report.

**Rendering rules (fixes the embossed look):**
- Final mark is a **single solid fill** `#22A9A2`: `stroke="none"`, no `filter`, no `drop-shadow`, no `paint-order`, no layered opacity, no `mix-blend-mode`. No outline of any kind.
- **Draw-in without stroking the artwork:** reveal each ridge with an SVG `<mask>`: for ridge *i*, put a thick white **stroke** along the ridge's centreline (compute via the path itself with `stroke-width` ≥ 1.3× the ridge's thickest part, `stroke-linecap: round`) inside the mask, animate its `stroke-dashoffset` (pathLength normalised to 1), and apply the mask to the *filled* ridge path. Edges stay crisp because only the mask moves. If centrelines aren't available, use a directional **clip wipe** per ridge (linear-gradient mask sweeping along the ridge's principal axis). Ridge *i* starts at `0.25 + i·0.07s`, duration 0.9s.
- Once all ridges are revealed: one soft pulse (scale 1→1.02→1, 600ms; glow via a separate blurred copy *behind* the mark at 18% opacity — not a filter on the mark itself).
- **Stage 2 (lockup):** at ≈ 1.95s the mark translates to its lockup position (FLIP, 500ms) while the wordmark **INK IT SOLUTIONS** wipes in from the left (clip-path, 450ms) and **Imprint your future** fades in below (Inter 12px, `.14em`, `--text-muted`). Counter `0–100%` stays under the lockup in Geist Mono (`data-numeric`), 12–14px.
- Keep the timing contract: finish only when `displayed === 1 && elapsed ≥ 2500ms`, hard cap 7s, reduced motion = static lockup + counter ≈ 800ms. The exit remains the circle collapse into the planet position.
- Render crisp at all DPR (inline SVG, `shape-rendering: geometricPrecision`), logo width `clamp(140px, 14vw, 220px)` for the mark, lockup max 360px.

**Gate 2:** frame captures at 0.4s, 1.0s, 1.8s, 2.2s, 2.6s (reviewed); **pixel check**: render the final mark at 2× DPR, sample 200 random points on ridge edges and assert no pixel darker than the base colour by >6% (no outline/inner-shade), plus assert `getComputedStyle` of every path: `stroke === 'none'`, `filter === 'none'`; a diff vs the header logo mark rasterised at the same size (SSIM ≥ 0.92).

---

## PHASE 3 — Scroll smoothness (V3)

**Measure first.** Add `scripts/perf-scroll.ts` (Playwright + CDP) that drives these scroll patterns on `/` at 1918×917: (a) mouse-wheel notches (120px every 50ms) for 8s, (b) constant 1200px/s programmatic scroll, (c) scrollbar-drag jump, (d) keyboard chapter jumps. Record per-frame: rAF delta, long tasks (`PerformanceObserver('longtask')`), JS/Style/Layout/Paint/GPU time from a trace, `planetScreenCircle()` centre per frame. Run once at normal speed and once with CPU throttling 4×. Save `reports/perf-before.json`. **Do not change code until the profile is written** (`reports/perf-before.md` — top 5 causes ranked with evidence).

**Then fix, in this order** (re-measure after each; keep only changes that improve numbers):

1. **One smoothing stage.** Replace every `lerp(0.025)` / chained easing with **one frame-rate-independent critically-damped smoother** on the scroll value: `smoothDamp(current, target, velocityRef, smoothTime ≈ 0.32s, maxSpeed ∞, dt)` with `dt = clamp(delta, 0.001, 0.05)`. Everything else (stage placement, yaw, motes, rail fill, grid, titles) is a **pure function of the smoothed scroll** — no additional lerps on camera/root/planet except pointer parallax and drag (Phase E). Remove any double smoothing (e.g. CSS `scroll-behavior:smooth` on `html`; a JS tween layered on top of native smooth). For programmatic jumps use one custom eased tween (`easeInOutCubic`, 0.9–1.4s, cancellable by wheel/touch).
2. **Stage motion is C2-continuous.** Replace "hold + 0.03 blend" with **hold-and-glide**: each chapter holds its composition; between chapters the glide spans **0.9 screens of scroll centred on the boundary** (compute in px from `CHAPTER_SCREENS`, not in raw 0–1 fractions) and uses **smootherstep** `6t⁵−15t⁴+10t³` per property (cx, cy, ⌀, yaw, pitch, dim, textZone x0/x1). Ch3's four sub-beats glide yaw/focus the same way. Result: velocity and acceleration are zero at the ends of every glide, so there are no visible "steps".
3. **Cut per-frame GPU cost:** remove `transmission` from the planet/satellite materials (it triggers an extra scene render pass — fake glass with fresnel + env map); disable shadow maps unless a visible shadow is proven necessary; cap real-time lights at 4 (merge the amber counter-rim into the env map); `dpr` via Drei `PerformanceMonitor` with `[1, 1.5]` desktop and automatic step-down when p95 > 18ms for 2s; `gl.compileAsync()` and a warm-up render **during the intro** so no shader compiles mid-scroll; pre-upload all textures; reuse `Vector3/Quaternion/Matrix4` (no per-frame allocations).
4. **Cut per-frame DOM cost:** grid dots, chapter rail fill, parallax/skew titles and Drei `Html` labels move with **`transform: translate3d`** written from one rAF (no `top/left`, no layout reads in the loop); batch writes after reads; `will-change: transform` only on elements that move every frame; no React state in the loop (refs / external store).
5. **One clock:** a single `rAF` drives smoothing, R3F `useFrame` (use `frameloop="demand"` + `invalidate()` from that same rAF, or `always` with the smoother in `useFrame` — pick one and delete the other loop).
6. **Pointer parallax and drag** stay but use the same `damp` helper (`1 − exp(−k·dt)`).

**Gate 3 (numbers in `reports/perf-after.md` next to `perf-before`):**
- Wheel-notch run and constant-speed run at 1918×917: **p95 frame time ≤ 16.7ms, p99 ≤ 22ms, zero long tasks > 50ms, zero frames > 33ms**. With 4× CPU throttling: p95 ≤ 33ms, zero frames > 66ms.
- **Smoothness metric** (constant-speed run): per-frame planet-centre delta `d_i`; assert `p95(|d_i − d_{i−1}|) ≤ 1.5px` and no `d_i > 3 × median(d)` in any 1s window; across every chapter boundary the planet's screen velocity must be continuous (max single-frame velocity change ≤ 25% of the local median).
- Frame-rate independence: run the same scroll at a forced 30fps and 144fps (CDP throttle / headed) and assert the planet's position at a fixed scroll value differs by ≤ 1% of viewport width.
- Before/after table in the report; list every change that did **not** help and was reverted.

---

## PHASE 4 — Make the lower sections part of the experience (V4, V5, V6, V7)

**Principle:** there is no "normal page" below the slides. Clients and accreditations become **chapters** of the same director: same canvas, same grid hairlines, chapter rail, kinetic type, buttons, spacing, no cards, no mono labels.

### 4.1 Chapters re-based (derive everything from one table)
Create `CHAPTER_SCREENS` (one source of truth; scroll starts, ranges, rail dashes, hysteresis, glide windows are all computed from it). The page height becomes `(sum + 1) × 100vh`.

| # | Chapter | Screens |
|---|---|---|
| 1 | Hero | 1.3 |
| 2 | Welcome | 1.2 |
| 3 | What we do (4 sub-beats × 0.8) | 3.2 |
| 4 | Premium packaged solutions | 1.1 |
| 5 | Why choose us | 1.0 |
| 6 | Proof (stats + testimonials) | 1.3 |
| 7 | **Clients** (logo wall) | 1.1 |
| 8 | **Partners & accreditations** | 1.0 |
| 9 | Consultation CTA | 1.0 |

(Starts ≈ 0 · .106 · .203 · .463 · .553 · .634 · .740 · .829 · .919; derive in code.) Chapter rail has **9** dashes; counter `n / 9`; keyboard digits 1–9; command-palette entries updated.

### 4.2 Stage keyframes for the new chapters
| Ch | Planet centre | ⌀ (of vh) | Yaw | Dim | Text zone |
|---|---|---|---|---|---|
| 7 Clients | 0.5, 1.12 (a large **horizon arc** rising from the bottom edge) | 0.95 | 0° | 0.5 | heading x 0.06–0.5 at top; **full-bleed logo marquee** at y 0.46–0.74 |
| 8 Partners | 0.86, 0.30 | 0.30 | −10° | 0.6 | heading x 0.06–0.5; four **flat columns** across y 0.50–0.86 |
| 9 CTA | 0.26, 0.54 | 0.58 | 0° | 1.0 | x 0.52–0.94 (bookend of the hero), satellites converge |
| Footer | 0.5, 1.5 (a huge teal-rimmed arc at the very bottom) | 1.5 | 0° | 0.8 | footer content (Phase 5) |

### 4.3 Chapter 7 — Clients (logo wall)
- **Source of truth is the live site.** Show exactly the client logos the live homepage shows (at minimum the 9 testimonial clients: Bapcor, Renaissance Services, Titan ICT, Deakin University, Discoverr.AI (BrangChain), Essity, Electrolux, Mitre10, Zespri). The current build's extra badges (Australian Government, VPS Healthcare, "22 logos", sector tabs) are **not verified**: if they are not on the live site, **remove them from the build** and list them in the report; do not ship sector grouping, "View All 22", or "tier-1 organizations globally".
- Heading: functional label **Our clients** (needs client approval; recorded in the report) + the live line **we deliver proof of value solutions** is NOT reused here (it belongs to Ch6). No eyebrow.
- Layout: two **opposing full-bleed marquees** (CSS transform, GPU, 60s/72s loops) of monochrome logos (white at 70% → full colour on hover), paused offscreen and on hover/focus. Make the marquee **draggable with inertia** (pointer drag changes speed/direction, springs back). Each logo whose client has a testimonial is a button: click → smooth-scroll to Ch6 and select that testimonial; others are non-interactive. Cursor labels `DRAG` / `VIEW`. `prefers-reduced-motion`: static wrapped grid.
- Remove: counter "04 / 04", pause/prev/next cluster (replace by a single Pause toggle for a11y), mono indices, the nested panel and cards.

### 4.4 Chapter 8 — Partners & accreditations
- Heading: functional label **Partners & accreditations** (approval flag). No "Verified Enterprise Trust", no "Active Certifications · 2026 Audit Complete".
- Four flat columns separated by 1px vertical hairlines (no cards): **SAP Gold Partner** (live badge; fact line: *SAP Gold Partner since 2021* — from Our story), **SAP Partner Maturity Index Award** (*Winner 2025* — HR Imprint/Our story), **Oracle Partner** (live Oracle Services badge; *Oracle Partner since 2020*, PeopleSoft HCM — Our story), **ISO 27001** (live badge; fact line from the live footer/cert link only). Each has a "View" link to the live destination (SAP partner profile, certification page) — external, `rel="noopener"`, with a visible external icon. Every fact line must carry a `source` URL in `data/accreditations.ts`; if a fact can't be sourced, show the name and badge only.
- Fix the S4 overlap (link/caption collision): link sits on its own line, `min-height` equal across columns.
- Optional but recommended: SAP PCoE partner and SAP direct-vendor status (2023) appear as a one-line row beneath the four columns if the live Our story page states them.

### 4.5 Typography fixes in these chapters (V5)
- **Descender clipping:** the word mask must clip with `padding-block: .28em; margin-block: -.28em` (Plus Jakarta Sans descenders ≈ .22em) — apply to **every** kinetic title site-wide. Add a test: for every `.word`, `canvas.measureText(word)` at the computed font gives `actualBoundingBoxDescent/Ascent`; assert both ≤ the mask's padded box. Add a visual assertion on the strings "by", "Enterprises", "Together", "Packaged" (screenshot crop, no clipped tails).
- `::selection { background: rgba(34,169,162,.28); color: #fff }`; `user-select: none` on display titles and on chips/rows.

### 4.6 Continuity checks
- The header, chapter rail, grid hairlines (5 lines, ending at the footer's top rule), cursor and ambient scroll cue are identical through Ch7–9 and the footer.
- Chapter 6→7→8→9 transitions use the same glide and kinetic state machine; no abrupt background change (the canvas never unmounts; no section sets its own opaque background; text-zone scrims apply).
- Content audit v3: assert absence of "ENTERPRISE CREDIBILITY", "VERIFIED ENTERPRISE TRUST", "Trusted by Enterprises", "Built for Impact", "tier-1", "2026 Audit Complete", "View All 22", "Enterprise Case Studies", and any sector tab labels, unless a live-site source URL is attached.

**Gate 4:** chapter sweep (exactly one active chapter, none skipped, `n / 9`); the stage-glide smoothness metric from Gate 3 repeated across Ch6→9 and the footer; luminance gate (95th-percentile luminance under every text rect ≤ 0.16) for Ch7 and Ch8; descender test; screenshots of Ch6–Ch9 + footer at 6 viewports, viewed and reviewed in `reports/visual-review-v5.3.md`; content audit v3 green.

---

## PHASE 5 — Footer redesign (V8)

**Goal:** the footer is the final "scene", not a different page. It sits over the planet's horizon arc (Ch footer keyframe), uses the same grid/type/buttons, and carries **each fact once**.

### 5.1 Structure (desktop 12-col, container identical to the rest of the page: `padding-inline: var(--safe-x)`, same max-width — fixes the 121 vs 205 mismatch)
1. **Closing statement + newsletter**
   - Left (cols 1–7): the live brand line **Imprint your future** as a large kinetic title (Display L, word-reveal), the fingerprint mark as a 6%-opacity watermark behind it, one sentence of live copy (use the live homepage welcome sentence: *We are a global IT consulting company that specialises in cutting-edge cloud and enterprise applications with a primary focus on SAP solutions.*), and the primary button **Get in touch** (→ `/contact-us`).
   - Right (cols 8–12): **Subscribe To Our Newsletter** (live heading). Visible `<label>`, input placeholder "Email address", primary submit button (text "Subscribe", not icon-only), inline validation, `aria-live="polite"` success/error message, honeypot field, rate-limit on the server action; reuse the project's existing endpoint if one exists, otherwise a server action + provider config and report that credentials are needed (**never fake success**). One-line privacy note linking `/privacy-policy`.
2. **Credentials row (single, flat)** — SAP Gold Partner, Oracle Partner (live Oracle Services badge), ISO 27001 as logos only (grayscale 70% → colour on hover), each linking to its live destination; 28–36px tall. **Delete** the four-card strip above the footer and the "Trust & Governance" column. (The detailed accreditations live in Ch8.) No claims like "Enterprise Clients 50+ Australia, APAC, USA & Middle East".
3. **Link columns** (live-verified links only)
   - **Services:** "All services" (`/services`), "Premium packaged solutions", then the four family headings (design-system groupings) each followed by their real services as compact 13px links to `/services/<slug>` (25 links, two sub-columns; accordion on mobile).
   - **Company:** Our story (`/our-story`), Centre of Excellence (resolved CoE URL), Media (resolved Media URL), Careers (external), Contact. **Remove** "About INK IT Solutions", "Enterprise Case Studies", "Our Story & Heritage (2014)" unless the live nav has those exact pages.
   - **Offices:** Headquarters — Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004; `04 23297917` (`tel:+61423297917`); `info@inkitsolutions.com.au`; then the **six** live office countries/cities from `data/offices.ts` (Melbourne HQ, Adelaide, USA, Malaysia, UAE, KSA, India) as a compact list linking to `/contact-us#offices`. Not "AU, US, IN".
   - **Follow:** LinkedIn, Instagram, YouTube, Facebook — four **44×44px** icon buttons with the icon **centred** (flex centering; the S5 icons sit top-left), hover teal ring, `aria-label` + external icon not needed, `rel="noopener"`.
4. **Bottom bar:** `© {current year} INK IT SOLUTIONS. All Rights Reserved` · Privacy Policy · Terms & Conditions · SAP Partner Profile (external) · **Back to top** (button; eased scroll to Ch1; Inter 14px with arrow).

### 5.2 Visual & motion
- No cards anywhere. Separators are 1px hairlines at `rgba(255,255,255,.10)`; the five vertical grid lines continue down to the footer's top rule.
- Background transparent over the canvas with a bottom scrim `linear-gradient(to top, rgba(5,11,23,.94) 55%, rgba(5,11,23,.55) 85%, transparent)`; the planet horizon arc (stage keyframe above) glows behind the statement; luminance gate applies.
- Reveal: statement uses the kinetic word-reveal; columns stagger 60ms; credentials fade in last.
- Interactions: magnetic **Get in touch**; click-to-copy on email and phone with a toast ("Copied"); hover underline-slide on links; cursor labels `OPEN` on external links; newsletter input has a teal focus ring and success micro-animation (mark draws a check). Keyboard: all links reachable in visual order; skip-link target `#footer`.
- Mobile (<768): columns stack in this order: statement → newsletter → credentials → Services (accordion) → Company → Offices → Follow → bottom bar; no horizontal scroll.
- Mono only for numbers in phone/address if wanted (`data-numeric`), otherwise Inter.

**Gate 5:** DOM audit: no `[data-surface] [data-surface]`; every `href` in the footer resolves (internal 200, external HEAD-checked and reported); text overlap test (no two text boxes intersect in the footer at 6 viewports); icon centring test (icon bbox centre within ±1px of its button centre); container alignment test (footer content left edge equals the page's `--safe-x` edge ±1px); newsletter form tests (invalid/valid/duplicate/server-error states); axe 0 critical/serious; screenshots at 6 viewports reviewed.

---

## PHASE 6 — Final QA & report
Run all gates again end-to-end on a production build (`next build && next start`), not dev:
1. Navbar present on all routes at all scroll positions; failsafe test passes.
2. Intro: min 2500ms, ≤ 6500ms; logo pixel/SSIM checks; reduced-motion ≈ 800ms.
3. Scroll smoothness gates (before/after table) on prod build.
4. Chapter sweep with 9 chapters; glide continuity; luminance gate Ch1–Ch9 and footer.
5. Descender test; fonts test; word-integrity; no nested surfaces; mono-diet sweep; min 12px.
6. Content audit v3 + link checker.
7. Lighthouse `/` ≥ 94 desktop / ≥ 90 mobile; 3D chunk ≤ 300KB gz; zero console errors/warnings; `typecheck`, `lint`, `no-mascot` green.
8. `DESIGN.md` → **v5.3** (9 chapters, `CHAPTER_SCREENS`, smoother, glide, intro logo rules, footer spec).

Deliver `reports/v5.3-report.md`: files changed; every constant changed (before → after); perf tables; every screenshot with PASS/FAIL (**no FAIL may remain**); every item removed for lack of a live source; every functional label needing client approval (**Our clients**, **Partners & accreditations**); anything unverifiable.

---

## Definition of done (v5.3)
- The loader shows a clean, single-fill fingerprint mark (no outline, no emboss) that draws in and resolves into the full header lockup, ≥ 2.5s.
- The navbar is visible on every route and scroll position, and cannot be left hidden by the intro.
- Planet motion is visibly smooth: single damped scroll, glide windows, measurable p95/p99 and smoothness metrics met, frame-rate independent.
- Clients and accreditations are chapters 7–8 of the same experience (canvas, grid, rail, kinetic type); the page has no unconnected "normal" sections; descenders render intact.
- Footer is a single coherent closing scene: no duplicated credentials, correct container alignment, centred icons, live links only, all six offices, a working newsletter, no cards.
- No invented copy remains; anything unverified is removed or flagged for client approval.