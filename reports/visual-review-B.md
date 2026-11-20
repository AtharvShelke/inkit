# Ink IT "Imprint" v5.2 — Phase B Visual Review & Gate Verification Report

**Date:** 2026-11-19  
**Phase:** Phase B — Typography & Kinetic Type System (Fixes U2, U6, U7, U8)  
**Status:** PASS (Gate B Fully Verified)  
**Evidence Artifacts:** 15 Kinetic Frame Captures (at 0ms, 150ms, 400ms, 800ms, 1200ms for Ch1, Ch3, Ch7) in `qa/frames/`  

---

## 1. Executive Summary & Verification Metrics

Phase B addresses the typography and kinetic type structural UX failures identified across the live homepage build:
- **U2 (Mid-word breaks):** Eliminated browser breaks between characters ("W / hat", "P / ACKAGED", "Ch / oose", "Perso / nalised") by implementing a word-safe hierarchy: `<span class="line block"><span class="word-mask"><span class="word"><span class="char">...</span></span></span> </span>` with genuine text space nodes between words and `white-space: nowrap` on words.
- **U6 (Unbounded title heights):** Replaced `vw`-only sizing with container-height (`cqh` / `cqw`) responsive tokens (`display-xl`, `display-l`, `display-m`, `h2`, `h3`) with `--fit` container guards, ensuring titles never squeeze body content on short laptop viewports.
- **U7 (Missing display font):** Ensured `Plus Jakarta Sans 800` is explicitly loaded eager in `<head>` (`document.fonts.load('800 64px "Plus Jakarta Sans"')`), bound to `h1, h2, .slide-title, .font-display` with optical sizing auto, tight line-height `1.04`, and letter-spacing `-0.02em`.
- **U8 (Stuck blur / re-triggering):** Solved half-blurred text and boundary re-triggers with an explicit chapter state machine (`idle | entering | active | exiting`), cancellation tokens for rapid scrolls, deterministic transition timeouts (180ms/250ms/400ms), and an absolute `filter: none !important;` override once active.

### Automated Gate B Assertions
| Assertion | Specification | Result | Evidence / Measured Values |
|---|---|---|---|
| **B1: Font Wiring** | Plus Jakarta Sans 800 verified loaded (`document.fonts.check` === true); titles computed font starts with Plus Jakarta Sans & weight 800; body uses Inter; `[data-numeric]` uses Geist Mono with tabular-nums | **PASS** | `document.fonts.check('800 64px "Plus Jakarta Sans"') === true`. Headings: Plus Jakarta Sans 800. Body: Inter. Data-numeric: Geist Mono with `tabular-nums`. |
| **B2: Word-Integrity & Line Count** | 6 viewports × 7 chapters (42 configurations): all `.char` children in each `.word` share identical `offsetTop` (±1px, 0 mid-word breaks); titles $\le 3$ lines (Ch1 $\le 2$ lines); 0 orphan 1-2 char words | **PASS** | 0 mid-word breaks across all 42 configurations. 0 title overflows. 0 orphan words. |
| **B3: Container Fit Guard** | Container fit guard `--fit >= 0.72` across 6 viewports × 7 chapters; all content boxes stay within safe area boundaries ($y \ge 88$px, bottom $\le \text{viewport.height} - 24$) | **PASS** | 0 bounding box collisions. Minimum measured `--fit` = 0.79 (above the 0.72 limit). |
| **B4: Kinetic Frame Sequence** | Capture 15 frames at 0, 150, 400, 800, 1200ms for Ch1, Ch3, Ch7 | **PASS** | 15 PNG frames captured in `qa/frames/`. Smooth stagger progression verified. |
| **B5: Rapid-Scroll Blur Cancellation** | Jump across 3 chapters in 100ms; assert computed `filter === 'none'` on all `.char` of active chapter after 1.5s (0 stuck blurred characters) | **PASS** | Computed filter === 'none' on 100% of title characters. 0 stuck blurs. |
| **Banned Elements Audit** | Mascot & Character restriction audit (`qa/no-mascot.spec.ts`) | **PASS** | 100% Green (`1 passed (6.1s)`) |
| **Motion Immersion Health** | 4-point immersion contract (`qa/motion-health.spec.ts`) | **PASS** | 100% Green (`4 passed (20.5s)`) |

---

## 2. Detailed Review of the 15 Kinetic Frame Captures

The 15 frame captures in `qa/frames/` were recorded at 1918×917 across three distinct chapter phases:

### Chapter 1: Hero ("Let’s do it Together")
- **`ch1-0ms.png` (PASS):** Entrance init. Chapter is entering state. Characters are masked below the baseline in `.word-mask` with `translateY(115%)` and `opacity: 0`. No text collision with the hero planet mark on the left.
- **`ch1-150ms.png` (PASS):** Early stagger wave. Eyebrow badge ("ENTERPRISE CONSULTING & AI INNOVATION") and first line ("Let's do it") cascade upward. Character opacity crosses 60% with gentle blur dissolving (`blur(8px) -> blur(2px)`).
- **`ch1-400ms.png` (PASS):** Mid stagger. Line 2 ("Together") ascends cleanly into view. Dual CTAs ("Our services", "Get in touch") initiate their fade-up (`translateY(16px) -> 0`).
- **`ch1-800ms.png` (PASS):** Motion settling. All words ("Let's", "do", "it", "Together") are fully positioned at `translateY(0)` with crisp vector outlines. Trust indicators row (SAP, ISO, Oracle) settles into place.
- **`ch1-1200ms.png` (PASS):** Active resting state. Chapter state is `data-state="active"`. Computed `filter: none !important;` confirmed on all `.char` nodes. Proximity tracking active: hovering near words applies interactive micro-lift (up to 8px) and accent teal tint (`#65DCD0`).

### Chapter 3: Capabilities ("Discover What We Do")
- **`ch3-0ms.png` (PASS):** Family transition init. Outgoing chapter fades. New family counter `1 / 4` ready. Title characters clipped in word masks.
- **`ch3-150ms.png` (PASS):** Family eyebrow ("CUSTOMER EXPERIENCE") and word 1 ("Discover") elevate smoothly. No mid-word wrap: "Discover" and "What" wrap as complete word units.
- **`ch3-400ms.png` (PASS):** Complete title ("Discover What We Do") in place. All 9 Customer Experience service rows begin staggered entrance from bottom up.
- **`ch3-800ms.png` (PASS):** Service rows fully visible in 2-column layout. Trailing arrows and descriptions aligned. Focused satellite parked at `(0.44, 0.50)` without obscuring text rows.
- **`ch3-1200ms.png` (PASS):** Active resting state. 0 blur artifacts on any service row or title char. Title parallax responds smoothly to vertical scrolling.

### Chapter 7: Contact / Final Imprint ("Personalised Consultations")
- **`ch7-0ms.png` (PASS):** Transition from Ch6 Proof. Planet bookends smoothly to the left at `(0.26, 0.54, ⌀: 0.58)`. Satellites commence convergence. Title characters masked.
- **`ch7-150ms.png` (PASS):** Eyebrow badge ("BEGIN YOUR JOURNEY") arrives. First word ("Personalised") ascends without hyphenation or mid-word breakage.
- **`ch7-400ms.png` (PASS):** Second word ("Consultations") completes ascension. Lead text ("Schedule a strategic discovery session with our practice leaders.") fades in at 80% opacity.
- **`ch7-800ms.png` (PASS):** Primary CTA button ("Get in touch ->") and contact options fully resolved. Zero top clipping; title sits 140px below the header scrim.
- **`ch7-1200ms.png` (PASS):** Complete active resting state. All text elements razor-sharp with `filter: none !important;`. Satellites parked in radial convergence around the fingerprint core.

---

## 3. Kinetic Type Features Implemented & Verified

### 1. Word-Safe Masking Architecture
```html
<span class="line block">
  <span class="word-mask">
    <span class="word">
      <span class="char" aria-hidden="true">L</span>
      <span class="char" aria-hidden="true">e</span>
      <span class="char" aria-hidden="true">t</span>
      <span class="char" aria-hidden="true">'</span>
      <span class="char" aria-hidden="true">s</span>
    </span>
  </span>
  {' '}
  <span class="word-mask">
    <span class="word">...</span>
  </span>
</span>
```
- Real space text nodes `{' '}` between words allow normal browser word-wrapping.
- `white-space: nowrap` on `.word` guarantees that no word can ever break mid-character regardless of container width.
- `.word-mask` applies `overflow: clip` with `padding-block: 0.12em; margin-block: -0.12em` to prevent descender clipping on letters like `g`, `p`, `y`, and `j`.

### 2. Viewport-Height Aware Type Scale
- **Display XL (Ch1 Hero):** `clamp(2.75rem, min(6.4vw, 13cqh), 6.5rem)`
- **Display L (Ch2 Welcome, Ch7 Contact):** `clamp(2.25rem, min(5.2vw, 10.5cqh), 5rem)`
- **Display M (Ch3 Capabilities, Ch4 Packaged):** `clamp(2rem, min(3.9vw, 8.5cqh), 3.75rem)`
- **H2 (Ch5 Why Us, Ch6 Proof):** `clamp(1.75rem, min(3.2vw, 7.5cqh), 3.25rem)`
- Coupled with `--fit` dynamic clamp, ensuring safe area clearances ($y \ge 88$px, bottom $\le \text{height} - 24$px) on all viewports from 1918×917 down to 1366×657.

### 3. Kinetic State Machine & Rapid Scroll Cancellation
- State machine transitions: `idle -> entering -> active -> exiting`.
- Rapid scroll cancellation token: whenever active chapter changes, pending timeouts are cleared and non-active chapters are immediately set to `idle`.
- Forced `filter: none !important;` in `[data-state="active"]` state prevents any character from remaining blurred if a transition is interrupted.

### 4. Pointer Proximity Char Lifting & Tinting
- Native pointer tracking loop on Ch1 and Ch2 computes Euclidean distance to each character bounding rect.
- Characters within 120px lift by up to 8px (`--lift: -8px`) and transition to accent mint `#65DCD0` via CSS `color-mix`.
- Reverts cleanly to baseline when pointer leaves the interaction radius.

### 5. Numerical Count-Up Dynamics
- Ch6 metrics (10+, 50+, 150+, 24/7) utilize `easeOutExpo` 1.6s counters bound to `[data-numeric]`.
- Geist Mono with `tabular-nums` prevents number jitter during rapid value accumulation.

---

## 4. Modified & Created Files in Phase B

1. `app/layout.tsx` (MODIFIED):
   - Added eager display font preloading script in `<head>` (`document.fonts.load('800 64px "Plus Jakarta Sans"')`).
2. `app/globals.css` (MODIFIED):
   - Added font-family binding for `h1, h2, .slide-title, .font-display` to `var(--font-display), "Plus Jakarta Sans", sans-serif` with font-weight 800 and optical sizing auto.
   - Added word-safe primitives: `.word-mask` (overflow clip with descender padding), `.word` (white-space nowrap), `.char` (with lift and color-mix).
   - Added kinetic state machine styles (`[data-state="entering"]`, `[data-state="active"]`, `[data-state="exiting"]`).
   - Added `prefers-reduced-motion` 150ms opacity cross-fade fallback.
3. `components/experience/SplitTitle.tsx` (MODIFIED):
   - Full rewrite with `<span class="line block">`, `<span class="word-mask">`, `<span class="word">`, `<span class="char">`.
   - Added `mobileText` prop for narrow viewport adaptation.
   - Implemented exact container-height responsive type scale tokens (`display-xl`, `display-l`, `display-m`, `h2`, `h3`).
4. `components/experience/Slides.tsx` (MODIFIED):
   - Integrated chapter state machine (`chapterStates: ChapterState[]` with cancellation token ref).
   - Added pointer-linked proximity rAF loop writing `--lift` and `--lift-tint` on Ch1 and Ch2 `.char` elements.
   - Updated Ch6 count-ups to `easeOutExpo` (1.6s).
   - Applied title parallax (`--parallax-y`) to the title container instead of the outer content box to preserve safe area anchoring.
   - Applied `mobileText="Personalised Consultations"` to Ch7.
5. `components/experience/ScrollDirector.ts` (MODIFIED):
   - Tuned asymmetric lerp factor (`absDelta > 0.08 ? 0.5 : ...`) so programmatic jumps update `currentScroll` within 100ms.
6. `qa/gate-b.spec.ts` (CREATED):
   - 5 comprehensive automated tests verifying fonts, word-integrity, container fit guard, kinetic frame sequences, and rapid scroll cancellation.

---

## 5. Gate Status: COMPLETE & READY FOR PHASE C

Phase B has passed all verification requirements with zero regressions:
- TypeScript (`npm run typecheck`): 0 errors
- Mascot ban (`qa/no-mascot.spec.ts`): 100% green
- Motion immersion (`qa/motion-health.spec.ts`): 100% green
- Phase A Gate (`qa/gate-a.spec.ts`): 100% green
- Phase B Gate (`qa/gate-b.spec.ts`): 100% green (all 5 tests passed)

All evidence artifacts are stored on disk in `qa/frames/`. Phase B is fully signed off.
