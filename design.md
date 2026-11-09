# Ink IT Solutions — Design System v3.0 ("Fingerprint Futurism")

> Supersedes v2.0 ("Playful Futurism"). Changes in v3.0: the mascot is permanently removed; the fingerprint logo becomes the central 3D object with services orbiting it; 3D moves from a hero-only canvas to one shared canvas with several scoped views; every scene must satisfy a testable immersion contract; a motion-health test guards against the site going flat again.
> Stack: Next.js (App Router) · Tailwind · GSAP + ScrollTrigger · Lenis · Framer Motion (`motion/react`) · React Three Fiber + drei (`View`) · three `SVGLoader`. **No Rive, no Lottie, no character art.**

---

## 0. Audit and change log

### 0.1 Why v1 missed the brief (unchanged findings)
| # | Finding | Consequence |
|---|---|---|
| 1 | Brand personality removed (blobs, wave dividers, forest-green bands, accent colours). | Generic SaaS template. "Futuristic" became "sterile". |
| 2 | Hero composition broken: clipped 3D, orphaned headline word, CTAs below the fold. | The one place that must wow, didn't. |
| 3 | Navbar overflow: labels wrapped, three competing right-side controls. | Looked unfinished. |
| 4 | Mono-caps micro-labels everywhere. | Flat hierarchy, low legibility. |
| 5 | Cards inside cards inside cards. | Clutter, no focal point. |
| 6 | 14 near-identical chapters. | Monotony. |
| 7 | Social proof (logo wall, testimonials, stat tiles) lost its punch. | Weaker trust. |
| 8 | Unverified claims (e.g. "100% Clean Core", "<18ms latency", "10 hubs"). | Credibility and legal risk. |
| 9 | Persistent full-page marbled shader behind everything. | Looked dirty, cost GPU, added no meaning. |

### 0.2 What changed from v2.0 to v3.0
| Change | Reason |
|---|---|
| **Mascot banned everywhere** (components, assets, Rive/Lottie, animation states). | The generated mascot looked wrong, and prompts that still referenced it brought it back. |
| **Hero 3D = the fingerprint logo as a "planet", services as orbiting "satellites"** (replaces the glass crystal). | Uses the real brand mark and makes the services the story. |
| **One shared canvas with scoped `View`s** (hero, architecture hub, CTA convergence) replaces "hero-only canvas". | After the 15 prompts, 3D existed only in the hero (and then not at all). A shared canvas gives immersion across the page with a single WebGL context. |
| **Immersion contract** per scene (§9). | The site went flat after the full prompt run; each scene now has measurable entrance, scroll-linked, pointer-linked and depth requirements. |
| **Motion-health guard** (§12): `npm run qa:motion` must pass before any phase is "done". | Prevents silent regressions (hidden canvases, stuck opacity:0, dead ScrollTriggers). |
| Async 3D chunk budget raised from 180KB to **300KB gz**. | Three.js + R3F + drei cannot realistically fit in 180KB. Still lazy, never in the main bundle. |
| Transitions T2 and T5 reworked; T9 and T10 added (§6). | They referenced the mascot. |

**Principle:** keep the brand's warmth (colour, blobs, waves), lose the gimmick (characters), and make the real logo the hero of the experience.

---

## 1. Design Philosophy

### 1.1 "Ink meets Architecture", made literal
- **Ink** = organic: morphing blobs, liquid wave dividers, ink-bleed transitions, fingerprint ridges.
- **Architecture** = precise: strict grid, crisp type, hairlines, orbits, restrained data labels.
- Every scene has **one** organic element and **one** precise element.

### 1.2 The fingerprint is the planet
The Ink IT fingerprint mark is the recurring protagonist: it is the core of the hero orbit, the hub of the architecture diagram, the point the satellites converge on in the CTA, and the large ridge artwork behind the services rail. Services are always shown as things that orbit or connect to it.

### 1.3 Core rules
1. **One focal point per viewport.**
2. **Scenes, not sections.** 8 scenes with deliberate entrances/exits, alternating light and dark.
3. **Colour is earned.** Green + teal carry the brand; coral, amber and periwinkle are small accents.
4. **Motion has meaning.** It reveals structure, shows cause and effect, or guides attention.
5. **Content integrity.** Every number and certification comes from the live site or client-approved content.
6. **Immersion is testable.** If a scene does not pass its row of the contract in §9, it is not done.
7. **No mascot or character art, ever.** The fingerprint ridge art and orbit system are the sole recurring brand protagonist. Character illustrations, floating figures, and cartoon states are banned across all scenes.

### 1.4 Audience arc
Enterprise CIO/CTO/VP Apps → *Trust* (proof) → *Understand* (what they do) → *Believe* (case studies, ROI) → *Act* (book a briefing).

---

## 2. Colour Tokens

> Values marked ≈ are estimates from screenshots; eyedrop them from the live site before shipping.

```css
:root {
  /* Brand core */
  --ink-logo-teal:  #22A9A2;   /* exact fingerprint logo colour (from brand.svg) */
  --ink-forest-900: #1f3d2b;   /* ≈ */
  --ink-forest-700: #3f7a55;   /* ≈ */
  --ink-forest-500: #5b9a6f;   /* ≈ */
  --ink-mint-200:   #cfe6d3;   /* ≈ */
  --ink-teal-500:   #00a397;   /* primary CTA */
  --ink-teal-600:   #00857b;   /* hover */
  --ink-teal-100:   #e6f6f4;

  /* Accents (small doses: ring colours, blobs, one badge per scene) */
  --ink-coral-500:  #ee6f6c;   /* ≈ */
  --ink-amber-400:  #f7bf6c;   /* ≈ */
  --ink-periwinkle-400: #7f95d8; /* ≈ */
  --ink-plum-700:   #4b3f8f;   /* ≈ */

  /* Neutrals */
  --canvas:        #fcfbf9;
  --cream-100:     #f5f4f0;
  --cream-200:     #ebe8df;    /* ≈ */
  --ink-950:       #111513;
  --text-strong:   #18181b;
  --text-body:     #3f4a44;
  --text-muted:    #6b7770;
}
```

### 2.1 Scene theme map
| Scene | Background | Accents | Text |
|---|---|---|---|
| 1 Hero | `--canvas` + one soft mint radial glow behind the 3D column (no flat fill, no hard edge) | ring colours: teal / periwinkle / amber | strong |
| 2 What we do | `--ink-forest-700` → `--ink-forest-900` | ridge art in mint, periwinkle/amber dots | white |
| 3 Why us | `--canvas` | coral, amber, plum, teal (four blob tiles) | strong |
| 4 Architecture | `--ink-950` | teal glow, periwinkle lines | white |
| 5 Proof | `--cream-200` | mint waves | strong |
| 6 Case studies | `--canvas` | amber | strong |
| 7 ROI / ChatINK | `--ink-forest-900` | teal | white |
| 8 CTA + footer | `--ink-forest-700` → `--ink-950` | coral, amber | white |

Rules: scene boundaries are always a wave/ink transition, never a hard cut. Max **3 accent hues** per viewport. The hero must not paint its own flat beige fill.

---

## 3. Typography

| Role | Font | Notes |
|---|---|---|
| Display | **Bricolage Grotesque** (variable 700–800) | Friendly-but-sharp, matches the original's bold headings. Verify at runtime that it actually loads. |
| Body / UI | **Geist Sans** | |
| Data | **Geist Mono** | Restricted, see 3.2 |

### 3.1 Scale (fluid)
| Token | Size | Weight | LH | Tracking |
|---|---|---|---|---|
| `display-xl` | `clamp(2.75rem, 6vw + 1rem, 5.5rem)` | 800 | 1.05 | -0.025em |
| `display-lg` | `clamp(2.25rem, 4vw + 1rem, 4rem)` | 800 | 1.05 | -0.025em |
| `h2` | `clamp(1.75rem, 2.5vw + 1rem, 2.75rem)` | 700 | 1.15 | -0.02em |
| `h3` | `1.25rem–1.5rem` | 700 | 1.3 | -0.01em |
| `body-lg` | `1.125rem` | 400 | 1.6 | 0 |
| `body` | `1rem` | 400 | 1.6 | 0 |
| `small` | `0.875rem` | 500 | 1.5 | 0 |
| `mono-label` | `0.75rem` (min 12px) | 600 | 1.2 | +0.06em |

### 3.2 The mono diet
- Mono only for numbers, versions, latency, coordinates and code-like data.
- Never for eyebrows, nav, buttons, headings or paragraphs.
- Max one mono group per viewport. No text under 12px.
- Eyebrows: Geist Sans 600, 13px, sentence case, small teal dot.
- Uppercase only for footer column headers.
- Use the typographic apostrophe and quotes (Let’s, “…”).

### 3.3 Headline rules
- Hero H1 ≤ 3 lines at 1440px, ≤ 4 at 390px; `text-wrap: balance`; no orphan words.
- Section H2 ≤ 2 lines. Body paragraphs max `62ch`.

---

## 4. Layout, Grid and Rhythm

- Shared container class `.container-ink` used by **both the navbar and the hero** so left edges align within 1px: `max-width: 1280px`, side padding `clamp(20px, 4vw, 64px)`.
- 12-column grid, 24px gutter (16px mobile).
- Scene padding `clamp(80px, 10vw, 160px)`.
- **Hero** = `min-h-[100svh]`; content block vertically centred below the nav; padding-top `calc(nav height + nav offset + clamp(16px, 3vh, 48px))`, bottom `clamp(24px, 4vh, 56px)`. H1, subcopy and both CTAs visible without scrolling at 1440×900, 1920×1080 and 390×844. At 1440×900 the trust row ends ≥ 32px above the viewport bottom.
- **No dead space:** no section may be empty at any scroll position; no gap between content blocks > 1.25× viewport; no pin-spacer taller than 6× viewport.
- Scene archetypes:
  1. Split hero (text left / 3D orbit right, orbit may bleed to the right edge)
  2. Full-bleed pinned horizontal rail over fingerprint ridge art
  3. Centred 4-up blob tiles
  4. Pinned interactive architecture hub (3D)
  5. Marquee + stat tiles + testimonial slider
  6. Asymmetric editorial case-study stack
  7. Two-column interactive demo
  8. Centred CTA with satellite convergence

---

## 5. Brand Assets

### 5.1 The fingerprint mark (hero asset)
- Source: `/public/brand/ink-fingerprint-mark.svg`: 16 ridge paths `ridge-00` … `ridge-15`, `viewBox="2 0 42 43"`, fill `#22A9A2`. Extracted from the official logo; never redrawn.
- Uses: (a) 3D extrusion via `SVGLoader` (§7); (b) large faint ridge art behind the services rail (§8.3); (c) SVG fallback core for all 3D views; (d) favicon / loader.
- Ridges may be animated individually (reveal, scan pulse) because each path has its own id.
- Colour only from tokens; never gradient-fill the mark.

### 5.2 Banned
**Mascots, characters, character state machines, Rive/Lottie character files, floating hands/figures.** Not in any scene, loader, empty state or footer. Enforced by lint (`no-restricted-imports` for /mascot|rive/i) and a test that greps for `Mascot|@rive-app|juggle|celebrate`.

### 5.3 Blobs
- 5 base organic paths in `/public/brand/blobs.svg`; idle morph 12–20s (GSAP MorphSVG or `flubber`); pointer parallax ±12px, scroll parallax ±40px.
- Used in Scene 3 tiles and as ambient accents. **Not used in the hero.**
- Opacity 1 for illustrative blobs, ≤ 0.15 as ambient background.

### 5.4 Wave dividers
- Three stacked paths per boundary (mint → forest-500 → forest-700).
- `<WaveDivider from to variant />`. Paths **overscan** (width 102%, margin-left -1%, `preserveAspectRatio="none"`, wrapper `overflow:hidden`) so there is no seam at the right edge; the darkest layer's bottom edge sits flush with the next scene (no cream strip).
- Waves morph and drift with scroll (T1). Static under reduced motion.

---

## 6. Motion System

All tokens live in `lib/motion.ts`.

### 6.1 Tokens
```ts
durations = { micro: .18, base: .35, deliberate: .65, grand: 1.1, scene: 1.4 }
eases = {
  smooth:     "power3.out",
  expressive: "expo.out",
  snap:       "power2.inOut",
  elastic:    "elastic.out(1,.6)"   // blob pop only
}
stagger = { text: .035, cards: .08, logos: .02, ridges: .03, satellites: .08 }
```

### 6.2 Transition catalogue
| ID | Name | Where | Mechanic |
|---|---|---|---|
| **T1** | Ink Wave Wipe | Every scene boundary | Wave paths morph flat→wavy as the next scene enters; incoming scene colour is the wave fill. Scrubbed. |
| **T2** | Core Portal | Hero → What we do | As the hero exits, the fingerprint core scales toward the camera while a circular `clip-path` of forest green expands from the core's screen position to reveal Scene 2. Driven by `heroProgress`. |
| **T3** | Pinned Scrub Scene | Services rail, Architecture hub | `ScrollTrigger pin: true, scrub: 1`. |
| **T4** | Mask Line Reveal | All headings | Per-line mask `yPercent: 110 → 0`, stagger .08. Content must stay visible if JS fails. |
| **T5** | Counter + Ridge Pulse | Stats | Count-up; on complete the ridge art/core in view fires one scan pulse. No characters. |
| **T6** | Shared-element route transition | Case study card → detail | View Transitions API with Framer fallback. |
| **T7** | Depth Parallax Stack | Case studies | 3 layers (-8 / 0 / +12 `yPercent`) + velocity skew ≤ 2°. |
| **T8** | Magnetic + Ink Ripple CTA | All primary buttons | Magnet pull (x*0.2, y*0.25) + radial ink fill from the click point. |
| **T9** | Orbit Intro / Convergence | Hero intro, CTA | Intro: ridges fade in outer→inner, rings draw on, satellites spiral in. Convergence (CTA): satellites fly back into the fingerprint (reverse of intro). |
| **T10** | Scan Pulse | Core, CTA hover | Emissive wave travels ridge-by-ridge from outer to inner (1.2s). |

### 6.3 Choreography rules
- Entrances: 12–24px translate + opacity, `smooth`, stagger in reading order. Exits ~60% of entrance duration.
- No animation > 1.4s. Max **2 looping animations** per viewport.
- Animate only `transform`, `opacity`, `clip-path` (and `filter` sparingly).
- Lenis ↔ ScrollTrigger bridge: `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker` drives Lenis `raf`, `gsap.ticker.lagSmoothing(0)`; `ScrollTrigger.refresh()` after `document.fonts.ready` and on debounced resize.
- Every trigger is created inside `gsap.context` and reverted on unmount (React StrictMode safe).
- `prefers-reduced-motion`: T1–T10 collapse to 150ms opacity fades; no orbit, no morph, no marquee motion, static 3D poses or SVG fallbacks.

---

## 7. WebGL / 3D Policy

### 7.1 One shared canvas
- `components/three/SceneCanvas.tsx`: a single fixed, `pointer-events: none` canvas with drei `<View.Port />`. Each 3D moment is a `<View track={ref}>` bound to a DOM element; it draws only inside that element's rect. `eventSource` = `document.body` so hover and click work through the DOM.
- Loaded with `next/dynamic` (`ssr: false`) after LCP (`requestIdleCallback`, fallback `setTimeout 400ms`). Named drei imports only; no post-processing library.
- Only views intersecting the viewport render; frameloop is `"never"` when none is visible; pause on `document.hidden`.
- Exactly **one** `<canvas>` exists after idle load, at every scroll position.
- Budgets: async 3D chunk ≤ 300KB gz, nothing 3D in the main bundle; DPR cap 1.5 (1.25 mobile); `PerformanceMonitor` drops DPR to 1 and disables trails/dust on decline; ≥ 58fps desktop, ≥ 45fps on 4× CPU throttle.
- Lighting: procedural only (key directional light from top-left 315°, ambient .35, `<Environment>` built from 3 `<Lightformer>`s). No HDRI downloads.
- Fallback for every view (reduced motion, saveData, no WebGL, load failure): same-footprint inline SVG so there is zero layout shift on swap.
- The marbled full-page shader stays retired. Optional page grain: static overlay at opacity .04.

### 7.2 Views
| View | Scene | Content |
|---|---|---|
| `HeroOrbit` | 1 | Fingerprint core + service satellites on 3 rings |
| `ArchitectureHub` | 4 | Fingerprint core hub with service nodes re-wiring per scroll step |
| `CtaConvergence` | 8 | Satellites converge into the fingerprint; scan pulse on CTA hover |

### 7.3 HeroOrbit specification
**Core (fingerprint planet)**
- `SVGLoader` on `ink-fingerprint-mark.svg`; one `ExtrudeGeometry` per ridge (depth .12, small bevel, curveSegments ≥ 8); centred, ~3.2 units wide, Y flipped.
- Ridges layered at `z = index * 0.02` so pointer tilt reveals depth.
- `MeshPhysicalMaterial`: `#22A9A2`, metalness .15, roughness .35, clearcoat 1, clearcoatRoughness .2, emissive `#22A9A2` at .15. **No transmission.** Faint additive back glow (opacity ≤ .35).
- Idle breathing scale 1 ↔ 1.02 (6s); scan pulse (T10) every 5s.

**Satellites (services)**
- Data comes from the repo's real services module (no invented services); max 12; 3 rings grouped by existing category, else split 3 / 4 / 5.
- Rings: radii ≈ 2.6 / 3.6 / 4.7; tilts ≈ 62°/10°, -28°/-8°, 14°/18°; speeds ≈ .10 / .07 / .05 rad/s, alternating direction; seeded phase offsets.
- Satellite: small glass-like sphere (size .22–.3), emissive tint by ring (inner teal, middle periwinkle, outer amber), short fading trail (≤ 24 points).
- Ring lines: hairline, 18% opacity, with a travelling dash shimmer.
- Ambient dust: ~140 points, slow drift, opacity .25–.5.

**Interaction**
- Pointer parallax: group rotation ≤ 8°, camera ±0.4, damped (no React state per frame).
- Hover/focus a satellite: orbit speed eases to 0.2×, satellite scales 1.35, label chip (icon + name + "Explore →") appears, others dim to .35, its ring brightens. Click/Enter routes to `/services/[slug]`.
- Labels appear only on hover/focus/active, never all at once.
- Accessibility: a visually hidden but focusable `<ul>` of real links mirrors the satellites; focusing a link highlights its satellite. Canvas is `aria-hidden`.
- Touch: tap selects (label), second tap navigates; slow auto-drift instead of pointer parallax.

**Scroll**
- Scrubbed to the hero's exit: camera dolly z 8 → 5.6, rings scale 1 → 1.25 and fade to .4, core rotates Y to 28° and scales to 1.15. Progress exposed via a module-level `heroProgress` ref (also drives T2).

**Layout**
- The view's container spans the right of the hero; rings may bleed past the right edge and behind the nav. A CSS mask (`transparent` until ~38% width, solid by ~58%) guarantees nothing renders under the headline, subcopy or CTAs.
- Overlap test: at ≥ 1024px no satellite's projected position intersects the h1, subcopy or CTA boxes (16px margin).
- Mobile (< 1024px): not full-bleed; in-flow below the trust row, height `min(70vw, 380px)`, max 8 satellites, no dust/trails, labels on tap.

### 7.4 ArchitectureHub specification
- Core at centre; service nodes on 3 rings; pinned for ~4 viewport-heights.
- 4 scroll steps: Clean Core ERP → BTP & Event Mesh → Joule AI → CX & ChatINK. Node positions interpolate between four layouts; links draw with stroke dash; light pulses travel along links; active step's nodes brighten, others dim to .3.
- Hover shows a DOM tooltip with the node's real description from `ArchitectureStepsData.ts`. No invented metrics.
- Mobile: vertical stepper with a simplified diagram per step.

### 7.5 CtaConvergence specification
- As Scene 8 enters, satellites travel back into the fingerprint (T9 reversed). Scan pulse (T10) on CTA button hover. Fallback: SVG with the same convergence via CSS transforms.

### 7.6 Debug and QA hooks
- `window.__hero` (core rotation, satellite screen positions) exists **only** when `SCREENSHOT=1`; used by the overlap and pointer-linked tests.

---

## 8. Components

### 8.1 Navbar
- Floating pill, `max-width: 1200px`, h-16 (h-14 mobile), `backdrop-blur-xl`, `bg-white/80`, L3 elevation, uses `.container-ink` alignment.
- Logo (mark + wordmark only) · Services (mega) · Products · Case studies · About · Insights · Search icon button (⌘K) · one primary CTA "Get in touch".
- Sentence case, Geist Sans 500 15px, `whitespace-nowrap`. GCC Hub lives under About and the footer.
- **No partner badge in the nav** (it appears once, in the hero trust row).
- Hides on scroll down, shows on scroll up; compacts to h-14 after 80px.
- Active link: sliding teal underline. Mobile: full-screen sheet with staggered link reveal, focus trap, ESC to close.

### 8.2 Hero (Scene 1)
- Left (cols 1–7): eyebrow, H1, 2-line subcopy, CTAs, trust row.
  - H1: "Your customers and employees deserve better." then teal "Let’s do it together." (`display-xl`, balanced, ≤ 3 lines at 1440).
  - Subcopy: keeps SAP S/4HANA Clean Core, Joule and BTP mentions; no invented claims.
  - CTAs: "Explore our offerings" (primary, magnetic ink button) and "Book a consultation" (outline).
  - Trust row: SAP Gold Partner badge + ISO/IEC 27001 badge, same height (40px), 1px divider, flush with the text column.
- Right (cols 8–12 and bleeding right): `HeroOrbit` view (§7.3). **No card, no mascot, no blob behind it.**
- Bottom: mint wave divider into Scene 2 (T1) plus the core portal (T2).
- Entrance: H1 mask-line reveal, subcopy/CTAs fade-up 16px, orbit intro (T9). Content readable with JS disabled; no layout shift from line splitting.

### 8.3 What We Do rail (Scene 2)
- Forest background; headline "Discover what we do" with T4.
- **Fingerprint ridge art** (replaces any character): large faint SVG built from the ridge paths in 3 parallax layers moving at different speeds; ridges reveal outer→inner with scroll progress; slow rotation (~1°/s); opacity .08–.18.
- Pinned horizontal rail (T3, scrub 1) of service cards from the real services data (Cloud ALM, Signavio, Fieldglass, Ariba, Integration Suite, S/4HANA, Joule… only those that exist in the repo). Arrow buttons and keyboard support; native scroll-snap carousel under 1024px.
- Card: white, radius 20px, teal line icon, name. **3D tilt ±8° with moving glare**, `translateZ` layers (icon / title / description at different depths). Hover lifts 6px and redraws the icon stroke.
- Beneath: "Premium packaged solutions" blurb + "View all" button.

### 8.4 Why Choose Us (Scene 3)
- Four blob tiles (coral clock, amber check, plum badge, teal rocket): Around the clock support · Swift implementation · ROI-driven strategy · Customer-driven focus.
- Blobs morph on hover and magnet toward the pointer; elastic pop stagger on entrance. No characters.

### 8.5 Architecture Hub (Scene 4)
- Dark `--ink-950`. Left: sticky step list. Right: `ArchitectureHub` view (§7.4). Pinned ~4 viewport-heights with progress dots. Only data labels may use mono.

### 8.6 Proof (Scene 5)
- Order: stat tiles → logo wall → testimonial slider.
- **Stat tiles** (live-site values): 300 Consultants · 30+ Packaged Solutions · 45 POCs · 50+ Clients. Count-up with T5 ridge pulse. No characters.
- **Logo wall**: two rows of circular badges (original assets), opposite-direction marquees (transform only, pause on hover/focus and off-screen); hovered logo scales 1.08 with teal ring, others `opacity .55` (no blur).
- **Testimonials**: draggable slider, progress dots, quote in display font, company logo + role, autoplay 6s pausing on hover/focus, arrow-key support.

### 8.7 Case Studies (Scene 6)
- 3 featured stories as large editorial cards from existing data. T7 depth parallax with velocity skew ≤ 2° (restores to 0). T6 shared-element transition to the detail page.

### 8.8 ROI + ChatINK (Scene 7)
- Keep existing logic, restyled on forest-900: teal sliders with glowing thumbs and large display-font readouts, results tween (0.6s), typing animation in the SMS simulator. No nested cards.

### 8.9 CTA + Footer (Scene 8)
- Headline "Experience premium and personalised consultations"; primary ink-ripple button; `CtaConvergence` view behind/beside it.
- Footer: logo, SAP + Oracle partner badges, address/email/phone from the live site, socials, ISO 27001 + sustainability badges, newsletter, legal links. Ghost wordmark removed or ≤ 6% opacity.

### 8.10 Cards and elevation
Elevation L0–L3 as in v1 (L1 border `rgba(24,24,27,.08)`; L2 teal-tinted shadow; L3 glass, blur 16px). **No card may contain another card.**

### 8.11 Global interactions
- Custom cursor (fine pointers only): 10px dot + 36px ring, grows over interactive elements, hidden over inputs, off for touch and reduced motion.
- Scene progress dots (right edge, ≥ 1280px) driven by the scene provider; 2px teal top progress bar.
- Route change: 400ms ink-wipe overlay; skipped under reduced motion.
- Link hover underline draws left→right (0.35s).
- Focus: 2px teal ring + 2px offset everywhere.

---

## 9. Immersion Contract

Every scene must have **one entrance, one scroll-linked, one pointer-linked and at least two depth layers**. Each cell has a named assertion in `qa/motion-health.spec.ts`.

| Scene | Entrance | Scroll-linked | Pointer-linked | Depth layers |
|---|---|---|---|---|
| 1 Hero | T4 + orbit intro (T9) | Camera dolly, ring spread, core rotation, T2 portal | Orbit parallax ≤ 8°, satellite hover | Core, rings, satellites, dust |
| 2 Services | T4 + card stagger | Pinned rail scrub, ridge reveal, ridge-art parallax | Card tilt + glare | Ridge layers ×3, cards, waves |
| 3 Why us | Elastic pop stagger | Blob parallax | Blob magnet + morph | Blobs, tiles, text |
| 4 Architecture | T4 | Step-driven node re-wiring (pinned) | Node hover tooltip | Core, links, nodes |
| 5 Proof | Count-up (T5) | Marquee drift | Logo focus, slider drag | Rows ×2, tiles |
| 6 Case studies | Card reveal | T7 parallax + skew | Card tilt, T6 on click | Parallax layers ×3 |
| 7 ROI / ChatINK | T4 | Result tween on slider change | Slider glow | Panels, readouts |
| 8 CTA | T4 + T9 convergence | Satellites converge | Magnetic ink button, scan pulse | Convergence view, waves |

---

## 10. Page Architecture

```
/                 8 scenes
/services         Matrix + filter (Industries moved here)
/services/[slug]  Service blueprint
/products, /products/chatink, /products/sapblox
/case-study, /case-study/[slug]
/about-us         Includes GCC hub and global offices
/contact-us
/blog, /blog/[slug]
/privacy-policy, /terms-and-conditions
```
Removed from home: Industries explorer, Global offices map, Ticker, floating chapter dock (components kept, used on inner pages).

---

## 11. Accessibility, Performance, SEO

- WCAG 2.2 AA: body 4.5:1, large 3:1, 2px teal focus ring, 44px touch targets. Skip link, landmarks, `aria-live` on simulators, all marquees/sliders pausable.
- Budgets (mobile, Slow 4G, Moto G Power): LCP ≤ 2.5s, CLS ≤ 0.05, INP ≤ 200ms, JS before interaction ≤ 250KB gz (the async 3D chunk is separate, ≤ 300KB gz, loaded after LCP).
- Images via `next/image` (AVIF/WebP, explicit dimensions); fonts via `next/font`, `display: swap`, subset.
- Pause every loop when off-screen or the tab is hidden. ScrollTrigger instances < 40 total, all killed on route change.
- `devIndicators: false` when `SCREENSHOT=1`.

---

## 12. Engineering Guardrails (anti-flatness)

1. **Motion-health test:** `npm run qa:motion` (Playwright, Chromium 1440×900) must be green before any phase is "done". It asserts: zero console errors and zero Next.js issues; the hero view renders and its canvas pixels are not blank; ≥ 20 ScrollTriggers; Lenis active (wheel scroll moves gradually); a scroll-linked property differs between two scroll positions per scene; a pointer-linked property changes with the mouse; no content left at `opacity:0`/`visibility:hidden` after scrolling through; no pin-spacer > 6× viewport; no gap > 1.25× viewport; exactly one canvas; no mascot references. Re-run under reduced-motion emulation and assert the static fallbacks appear.
2. **Screenshots** are taken by scrolling through the page, never with a `fullPage` capture (it misses scroll-triggered content and shows false blanks).
3. **Gates that disable motion** (reduced-motion, saveData, low-power, mobile/touch) must be verified at runtime on a normal desktop profile. Typical bugs: inverted media query, SSR default `true` never updated, `saveData` treated as truthy object.
4. **Known pitfalls to check on every phase:** leftover rules hiding the canvas (`[data-global-canvas]`); `scroll-behavior: smooth`, `content-visibility: auto` or `contain` on sections; ScrollTriggers created before refs exist or killed by StrictMode (missing `gsap.context`); missing `gsap.registerPlugin`; pinned elements inside `overflow:hidden`/transformed ancestors; `dynamic(..., {ssr:false})` inside a Server Component; entrance code that leaves content hidden if it fails.
5. **Banned content lint:** `no-restricted-imports` for /mascot|rive/i and the no-mascot grep test, wired into `npm run lint`.
6. **Commit after each step** of a phase so regressions can be bisected with the motion-health test.

---

## 13. Definition of Done

1. At 1440×900, 1920×1080, 390×844: hero fully visible, 3D visible and not clipped, no wrapped nav items, no text under the 3D.
2. Every scene boundary has a transition (T1/T2); no hard cuts, no wave seams.
3. At most one mono group per viewport; no text under 12px; no nested cards.
4. No mascot or character art anywhere (lint + test green).
5. Every row of the immersion contract (§9) passes its assertion.
6. Exactly one canvas; paused when no 3D view is visible; fps and bundle budgets met.
7. Stats, logos, testimonials and badges match the live site; any claim not on the live site is listed for client approval.
8. Reduced-motion and saveData modes verified (SVG fallbacks, no blank areas).
9. Lighthouse mobile: Perf ≥ 85, A11y ≥ 95, SEO ≥ 95; CLS ≤ 0.05.
10. `npm run qa:motion` green; scroll-through screenshots of all 8 scenes at 3 widths in `/qa/screens/`.

---

*v3.0 — Fingerprint Futurism. The real logo is the hero. Immersion is tested, not assumed.*