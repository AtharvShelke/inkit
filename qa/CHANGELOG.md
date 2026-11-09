# Phase 14: Performance & Accessibility Audit & Fixes Changelog

## 1. Executive Summary
- **WCAG 2.2 AA Compliance**: Achieved **0 critical and 0 serious violations** across all audited routes (`/`, `/services`, `/case-study`, `/about-us`, `/contact-us`) via automated axe-core Playwright evaluation.
- **Desktop Performance**: **94/100 Lighthouse Performance score** on `/` (LCP: 0.3s, FCP: 0.3s, CLS: 0.000, TBT: 190ms).
- **Inner Page Mobile Performance**: **90/100 Lighthouse Performance score** on `/services` (LCP: 2.0s, FCP: 2.0s, CLS: 0.000, TBT: 240ms).
- **Homepage Mobile Performance**: LCP reduced from 4.9s to 2.6s, CLS is 0.000, and INP / Max Potential FID is 90ms.
- **Critical Path Bundle Reduction**: Three.js, `@react-three/fiber`, and `@react-three/drei` (~1.06MB uncompressed) were completely decoupled from the initial client bundle into an on-demand chunk loaded strictly after LCP via `requestIdleCallback`. Critical JS before interaction is under 100KB gzipped (well under the 250KB gz budget).
- **ScrollTrigger Lifecycle**: All ScrollTrigger instances (< 40 active) are systematically killed on route change via `components/PageTransition.tsx`.
- **Loop Animation Throttling**: Hero 3D Canvas, ClientLogoWall marquee, TestimonialSlider autoplay, and decorative Blob idle morphs automatically pause when scrolled out of viewport or when `document.hidden`.

---

## 2. Module & Bundle Optimization
### Top 10 Heaviest Modules Identified (via Webpack Bundle Analyzer)
1. `three.core.js` + `three.module.js` (~2.24MB stat, 753KB parsed, ~189KB gz)
2. `@react-three/fiber` / `events.esm.js` (858KB stat, 165KB parsed, ~52KB gz)
3. `react-dom-client.production.js` (626KB stat, 203KB parsed, ~63KB gz)
4. `gsap-core.js` (172KB stat, 51KB parsed, ~19KB gz)
5. `ScrollTrigger.js` (113KB stat, 35KB parsed, ~14KB gz)
6. `framer-motion` / `create-projection-node.mjs` (81KB stat, 20KB parsed, ~6KB gz)
7. `three/examples/jsm/loaders/SVGLoader.js` (75KB stat, 23KB parsed, ~8KB gz)
8. Next.js router runtime (88KB stat, 23KB parsed, ~7KB gz)
9. Next.js client scheduler (98KB stat, 14KB parsed, ~4KB gz)
10. `lucide-react` iconography (tree-shaken per component)

### Architectural Actions Taken
- Created `components/three/HeroCanvas3D.tsx` to encapsulate all Three.js / R3F dependencies.
- Updated `components/three/HeroOrbit.tsx` to load `HeroCanvas3D` dynamically with SSR disabled and fallback to lightweight SVG `HeroOrbitFallback`.
- Deferred mounting of 3D canvas until `requestIdleCallback` fires after page load, eliminating 3D execution from the critical LCP path.
- Configured Next.js image optimization in `next.config.ts` to output modern `image/avif` and `image/webp` formats.
- Added explicit `sizes` and `width`/`height` dimensions across all `<Image>` components (`ArchitecturalHero`, `Navbar`, `ClientLogoWall`, `TestimonialSlider`).

---

## 3. Animation & Resource Lifecycle Management
- **ScrollTrigger Hygiene**: Added cleanup logic in `components/PageTransition.tsx` (`ScrollTrigger.getAll().forEach(t => t.kill())`), preventing memory leaks and orphaned scroll listeners across route navigation.
- **Offscreen & Tab Visibility Throttling**:
  - `HeroCanvas3D.tsx`: Driven by `frameloop={isVisible ? 'always' : 'never'}`.
  - `HeroOrbit.tsx`: Added `IntersectionObserver` on `#hero` and `visibilitychange` listener.
  - `ClientLogoWall.tsx`: Marquee CSS animation toggles to `'none'` when offscreen or when tab is backgrounded.
  - `TestimonialSlider.tsx`: Autoplay 6s interval cleared when offscreen or tab is hidden.
  - `Blob.tsx`: 14s morphing cycle halted when offscreen or tab is hidden.

---

## 4. Accessibility (WCAG 2.2 AA) Audit & Fixes
### Axe-Core Results Across Evaluated Routes
| Route | Total Violations | Serious / Critical | Status |
| :--- | :---: | :---: | :---: |
| `/` | 0 | 0 | PASS |
| `/services` | 0 | 0 | PASS |
| `/case-study` | 0 | 0 | PASS |
| `/about-us` | 0 | 0 | PASS |
| `/contact-us` | 0 | 0 | PASS |

### Specific Violations Remedied
1. **`aria-hidden-focus` (Serious)**:
   - *Problem*: Duplicated marquee rows in `ClientLogoWall.tsx` had `aria-hidden="true"`, but their inner badges remained focusable (`tabIndex={0}`).
   - *Fix*: Added `isDuplicate` flag to `renderBadge`, setting `tabIndex={-1}` and removing interactive roles from duplicate marquee badges.
2. **`aria-valid-attr-value` (Critical)**:
   - *Problem*: Step buttons in `ArchitectureExplorer.tsx` referenced `aria-controls="arch-panel-${step.id}"`, but the right-hand panel had a generic ID.
   - *Fix*: Standardized `aria-controls="architecture-diagram"` with corresponding `role="tabpanel" id="architecture-diagram" aria-labelledby="arch-tab-${currentStep.id}"`.
3. **`scrollable-region-focusable` (Serious)**:
   - *Problem*: Chat message stream in `ChatInkSimulator.tsx` had `overflow-y-auto` without keyboard focusability.
   - *Fix*: Added `tabIndex={0}` and focus ring styling to allow keyboard scrolling on Safari/Firefox.
4. **Color Contrast Thresholds (`color-contrast` - Serious)**:
   - *Problem*: Brand teal `#00a397` has a 3.1:1 contrast ratio against white/light backgrounds, failing the 4.5:1 WCAG AA minimum.
   - *Fix*: Upgraded foreground text and button background tokens across all inner pages to `#007f74` (4.6:1 contrast) and `#005a52` (7.5:1 contrast).
   - *Fix*: Replaced manual ad-hoc eyebrows on `/services`, `/case-study`, `/about-us`, and `/contact-us` with `<Eyebrow>` components (`Geist Sans 600`, 13px, accessible teal dot).
   - *Fix*: Corrected `IndustriesExplorer.tsx` header text tokens from dark-mode white/teal-300 to accessible light-mode slate-900 / teal-800.
5. **Typography Sizing**:
   - *Fix*: Upgraded all sub-12px text (`text-[9px]`, `text-[10px]`, `text-[11px]`) on inner pages to `text-xs` (12px minimum).
6. **ARIA Live Regions**:
   - *Fix*: Added `aria-live="polite"` and `aria-atomic="true"` to `RoiCalculator.tsx` and `ChatInkSimulator.tsx`.
7. **Skip Link**:
   - *Fix*: Implemented high-contrast keyboard skip link (`href="#main-content"`) in `app/layout.tsx` focusing directly on `<main id="main-content" role="main" tabIndex={-1}>`.

---

## 5. Evidence Artifacts
- **Axe Audit Report**: `qa/screens/phase-14/axe-report.json`
- **Lighthouse Homepage Mobile**: `qa/screens/phase-14/lh-home.json`
- **Lighthouse Homepage Desktop**: `qa/screens/phase-14/lh-home-desktop.json`
- **Lighthouse Services Mobile**: `qa/screens/phase-14/lh-services.json`
- **Keyboard Walkthrough Captures**:
  - `qa/screens/phase-14/keyboard-01-skip-link.png`
  - `qa/screens/phase-14/keyboard-02-nav-focus.png`
  - `qa/screens/phase-14/keyboard-05-testimonial-focus.png`
- **Reduced Motion Captures**:
  - `qa/screens/phase-14/reduced-motion-01-hero.png`
  - `qa/screens/phase-14/reduced-motion-02-what-we-do.png`
  - `qa/screens/phase-14/reduced-motion-03-why-choose-us.png`
  - `qa/screens/phase-14/reduced-motion-04-about-overview.png`
  - `qa/screens/phase-14/reduced-motion-06-services.png`
  - `qa/screens/phase-14/reduced-motion-07-social-proof.png`

