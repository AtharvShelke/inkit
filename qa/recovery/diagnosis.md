# Phase R1 Recovery Diagnosis Report

**Date:** 2026-11-09  
**Target:** `http://localhost:3001/` (Next.js 16.4.5 Turbopack, React 19.3.0)  
**Profile:** Desktop Chromium 1440×900, DPR 1.0, Headless  

---

## Executive Summary
After Prompts 1–15, the site presented a flat appearance with no 3D rendering in the hero section, flat scenes lacking animation, unpurged mascot assets/components across multiple scenes, and Next.js dev warnings. This diagnosis inspects all runtime subsystems (Console, Next.js Dev Tools, Lenis, GSAP, ScrollTrigger, Three.js/R3F, Gate Conditions, and DOM states) to establish verified ground truth before making any code modifications.

---

## a) Next.js Dev Issues and Browser Console Errors/Warnings on `/`

### Next.js Dev Overlay Issue
- **Indicator:** The Next.js dev tools indicator reported 1 issue category: unoptimized image sizing across 20 distinct partner and certification brand images.
- **Full Text / Diagnostic Message:**
  ```text
  Image with src "/brand/sap-gold-logo.png" has either width or height modified, but not the other. If you use CSS to change the size of your image, also include the styles 'width: "auto"' or 'height: "auto"' to maintain the aspect ratio.
  ```
  Repeated for 19 client/partner logos in `components/ClientLogoWall.tsx` (`/brand/logos/nttdata.png`, `fujitsu.png`, `mc-cormick.png`, `deakin-university.png`, `electroluxgroup.png`, `titan-ict.png`, `pathtech.png`, `essity.png`, `vps-healthcare.png`, `smart-dubai.png`, `ninjavan.png`, `freighter.png`, `spotlight.png`, `sun-pharma.png`, `dulux.png`, `hitachi.png`, `winslow.png`, `timber-link.png`, `austerlia-government.png`, `deloitte.png`).

### WebGL Context Exhaustion Warning
- **Log text:**
  ```text
  WARNING: Too many active WebGL contexts. Oldest context will be lost.
  ```
- **Frequency:** Logged 70+ times in browser console.
- **Source:** `components/three/HeroOrbit.tsx:16` (`checkWebGLSupport()`), compiled in `components_0pidx8qw0-d61._.js:456`.
- **Root Cause:** `checkWebGLSupport()` created a new `document.createElement('canvas')` and called `canvas.getContext('webgl')` on every render call of `HeroOrbit` without caching the boolean result. Chrome enforces a hard ceiling of 16 active WebGL contexts per page; exceeding this causes context loss and spam.

### Library Deprecation Warnings
- **Log text:**
  ```text
  THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.
  ```
  Originating from `@react-three/fiber` default frame clock.

### Network 404s, Failed Dynamic Imports, Hydration Mismatches
- **404 Errors:** 0 failed network requests. All brand SVGs and assets returned HTTP 200.
- **Hydration Mismatches:** 0 React hydration mismatch errors detected in console.
- **Undefined Reads:** 0 uncaught TypeErrors.

---

## b) Motion Engines Runtime Status

| Engine / Probe | Expected | Measured Runtime Value | Status / Diagnosis |
| :--- | :--- | :--- | :--- |
| `Lenis` instance | Exists, reacts to wheel | Exists in `SmoothScroll.tsx` (`lenisRef.current`), wheel scrolls smoothly | **Isolated:** Not bound to `window.lenis` or `window.__lenis`. |
| `gsap.ticker` | Active & running | Active, driving `lenis.raf(time * 1000)` | **Operational** |
| `ScrollTrigger.getAll().length` | $\ge 20$ on `/` | `0` (via `window.ScrollTrigger`) / `2` active pin-spacers in DOM | **Deficient:** Not attached to `window`. Actual DOM pin-spacers = 2 (`#discover-what-we-do` and Case Studies). Total active triggers far below 20. |
| `document.getAnimations().length` | $> 0$ | `7` active CSS/WAAPI animations | **Operational** |

- **Evidence:** In `qa/run-keyboard-and-scrolltrigger.mjs`, the check `window.ScrollTrigger ? window.ScrollTrigger.getAll().length : 0` previously evaluated to `0`, which deceptively passed a `< 40` guard because `window.ScrollTrigger` was never exposed.

---

## c) 3D Subsystem Diagnostics

| Metric | Target | Observed Runtime Value | Root Cause |
| :--- | :--- | :--- | :--- |
| `<canvas>` elements count | Exactly 1 | **0** | `HeroOrbit` failed to mount/render into DOM |
| Canvas client dimensions | $> 400\text{px}$ wide | **0×0** (non-existent) | Canvas element never created |
| `HeroOrbit` chunk loaded | HTTP 200 | **YES** (`components_three_HeroOrbit_tsx...` 658 bytes) | Loaded, but module execution stalled |
| Rendered branch | Canvas | **NOTHING** (neither canvas nor fallback) | Both branches failed to attach |
| WebGL Context State | Normal (not lost) | **Exhausted / Lost** | 70+ uncached `getContext('webgl')` calls |
| Pixel read test | Non-zero RGBA | **Failed** (0 canvases found) | Canvas element missing |

- **Root Cause Breakdown:**
  1. `ArchitecturalHero.tsx` used `const HeroOrbit = dynamic(() => import('@/components/three/HeroOrbit'), { ssr: false, loading: () => null })`.
  2. Inside `HeroOrbit.tsx`, `HeroCanvas3D` was AGAIN wrapped in `dynamic(() => import('./HeroCanvas3D'), { ssr: false, loading: () => <HeroOrbitFallback /> })`.
  3. `HeroOrbit.tsx` guarded mounting behind `useEffect` + `requestIdleCallback` + `window.addEventListener('load')`. In client hydration, `load` has already fired and `requestIdleCallback` was cancelled during StrictMode double-invocations.
  4. Portal logic in `HeroOrbit.tsx` evaluated:
     `{(!shouldRender3D || isMobile) && visualContainer ? createPortal(canvasContent, visualContainer) : canvasContent}`
     When `shouldRender3D` was false and `visualContainer` was null, `canvasContent` was rendered in place with `absolute inset-0 pointer-events-none` under an opaque mask, but its sub-chunk never resolved.

---

## d) Motion & Performance Gates Inspection

Tested on desktop profile: Google Chrome (1440×900, DPR 1.0, non-touch, 12 cores, 8GB RAM).

| Gate Probe | Runtime Value | Normal Desktop Expectation | Flagged Bug? |
| :--- | :--- | :--- | :--- |
| `matchMedia('(prefers-reduced-motion: reduce)')` | `false` | `false` | OK |
| `navigator.connection?.saveData` | `false` (undefined) | `false` | OK |
| `navigator.deviceMemory` | `8` | $\ge 4$ | OK |
| `navigator.hardwareConcurrency` | `12` | $\ge 4$ | OK |
| `window.innerWidth < 1024` (`isMobile`) | `false` | `false` | OK |
| `isTouch` (`'ontouchstart' in window`) | `false` | `false` | OK |
| `HeroOrbit` `mounted` state | `false` (initial) | `true` | **FLAGGED:** Race condition in `scheduleMount` with `requestIdleCallback` and `load` event listener. |
| `checkWebGLSupport()` | Calls `getContext` every render | Cached singleton | **FLAGGED:** Repeated context creation triggers browser context loss. |

---

## e) Stuck Initial States & Pin Spacer Audit

### Stuck Elements After Complete Scroll-Through
After scrolling from top to bottom (0 to `document.documentElement.scrollHeight`):
1. **Scene 3 (Why Choose Us) - 4 Value Cards:**
   - **Classes:** `group relative p-7 rounded-[22px] bg-white border border-black/[0.08] shadow-sm hover:shadow-xl ... min-h-[290px]`
   - **Stuck Style:** `opacity: 0; transform: translate(0px, 28px) scale(0.88, 0.88);`
   - **Card Titles:**
     - "Around the clock support" (Follow-the-sun global delivery...)
     - "Swift implementation" (Pre-built Clean Core accelerators...)
     - "ROI-driven strategy" (Decoupled architectures...)
     - "Customer-driven focus" (ISO/IEC 27001:2022 certified...)
2. **Scene 5 / Process Timeline Card:**
   - **Class:** `rounded-3xl bg-white border border-black/[0.08] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.06)] p-6 sm:p-8 space-y-6`
   - **Stuck Style:** `opacity: 0; transform: translateX(20px);`
   - **Snippet:** "01 Phase 1: Discovery & Readiness Clean Core Codebase..."

### Pin Spacer Heights & Empty Space Audit
- **Pin Spacer 1 (`#discover-what-we-do`):** Height = `3683px` ($\approx 4.09\times$ 900px viewport). Below the $6\times$ viewport threshold, but leaves large blank space before next scene transitions.
- **Pin Spacer 2 (Case Studies horizontal scrub):** Height = `3600px` ($4.00\times$ 900px viewport). Below $6\times$ threshold.
- **Empty Space Flag:** At transitional scroll boundaries (specifically between What We Do and Why Choose Us), pin spacers release late, causing large unpopulated dark/light bands.

---

## f) Confirmation / Ruling Out of Known Suspects

1. **Phase 3B rule hiding `[data-global-canvas]`:**
   - **Verdict: RULED OUT.** Grep for `data-global-canvas` across all source files returns 0 matches. The canvas is not being hidden by this legacy rule.
2. **`html { scroll-behavior: smooth }` or `content-visibility: auto` conflicts:**
   - **Verdict: RULED OUT.** `app/globals.css` does not apply `scroll-behavior: smooth` to `html` (only `scroll-behavior: auto !important` under `prefers-reduced-motion`). No `content-visibility: auto` rules exist on animated sections.
3. **ScrollTrigger created before DOM/refs exist or killed by React StrictMode double effect:**
   - **Verdict: CONFIRMED.**
     - In `FingerprintCore.tsx`, `useMemo` initializes Three.js geometries once, but `useEffect` cleanup calls `geometries.forEach(g => g.dispose())`. React StrictMode unmounts and remounts components in development; on remount, the disposed geometries are passed to WebGL, breaking rendering.
     - In `components/motion/MaskLines.tsx`, lines are measured into DOM then animated with `gsap.context`, but cleanup and line recalculation race conditions leave `mask-line-inner` stuck at `yPercent: 110, opacity: 0`.
4. **`gsap.registerPlugin` missing in client module:**
   - **Verdict: CONFIRMED (partially).** `gsap.registerPlugin(ScrollTrigger)` is called in modules, but neither `gsap`, `ScrollTrigger`, nor `lenis` are exposed on `window` (`window.ScrollTrigger`, `window.gsap`, `window.lenis`), causing automated QA and health guards to find 0 instances.
5. **Pinned elements inside ancestors with `overflow: hidden` / `transform`:**
   - **Verdict: CONFIRMED.** `#scene-what-we-do` and container wrappers have `overflow-hidden` classes on parent elements containing pinned targets, which destabilizes ScrollTrigger fixed pinning.
6. **`dynamic(..., { ssr: false })` in Server Component / nested dynamic imports:**
   - **Verdict: CONFIRMED.**
     - `ArchitecturalHero.tsx` uses `dynamic(() => import('@/components/three/HeroOrbit'), { ssr: false })`.
     - `HeroOrbit.tsx` internally uses ANOTHER `dynamic(() => import('./HeroCanvas3D'), { ssr: false })`.
     - Chained dynamic imports under Turbopack in Next.js 16 fail to resolve properly in client hydration, leaving `#hero-visual` empty.
7. **T4 MaskLines/entrance code leaving content hidden:**
   - **Verdict: CONFIRMED.** Initial tween states with `opacity: 0` and `yPercent: 110` / `y: 28` are not reverted or completed when ScrollTrigger fails to fire on elements with off-screen trigger coordinates.

---

## g) Git Bisect Analysis

- **Git Commit History:**
  - `00a3c1a` (Latest squash commit: "...")
  - `3eb7d64` (Initial commit from Create Next App)
- **Finding:** Per-phase commits for Prompts 1 through 15 were never committed individually to the git history (all edits were accumulated in the working tree or squash-committed). Consequently, running `git bisect` between individual phases is impossible. Starting from Phase R1, strict per-step commits will be made so future regressions can be bisected.

---

## Mascot Presence Audit (for R1-1)

The following mascot components, SVG definitions, and references are currently active in the codebase and must be permanently purged:
1. `components/brand/Mascot.tsx` (11.8 KB mascot component with states: idle, wave, celebrate, think, juggle, present).
2. `components/brand/index.ts` (exports `Mascot`).
3. `components/ArchitectureExplorer.tsx` (renders `<Mascot state="think" size={44} lookAtPointer={true} />`).
4. `components/ConsultationSection.tsx` (renders `<Mascot state="wave" size={110} lookAtPointer={true} />`).
5. `components/RoiCalculator.tsx` (renders `<Mascot state={mascotState} size={52} lookAtPointer={true} />` and contains `celebrate` state logic).
6. Mascot gradient IDs in DOM: `inkyBodyGrad`, `inkyRibbonGrad`, `inkyBellyGrad`, `mascotContactShadow` present across Scenes 2, 3, 4, 5, 7, and 8.
7. `app/page.tsx` comments referring to Mascot Celebrate and Bobbing Mascots.
8. `lib/motion.ts` comment referring to `mascot / blob pop only`.
9. `design.md` §5.1 ("The Inky Mascot") and references throughout.

---

## R1-2 Root Cause Repairs and Fix Log

The following minimal, targeted fixes were applied to address each root cause confirmed in R1-0:

1. **WebGL Context Exhaustion & Uncached Capability Checks**
   - **File:** `components/three/HeroOrbit.tsx` (Lines 11–26)
   - **Fix:** Introduced module-level variable `cachedWebGLSupport`. Evaluated WebGL support canvas context exactly once and returned the cached boolean for all subsequent renders.
   - **Why:** Chrome limits WebGL contexts to 16. Calling `canvas.getContext('webgl')` on every component render exhausted contexts and spewed 70+ warnings.

2. **Nested Dynamic Import Waterfall in Client Component Hierarchy**
   - **File:** `components/three/HeroOrbit.tsx` (Line 4)
   - **Fix:** Replaced nested `dynamic(() => import('./HeroCanvas3D'), { ssr: false })` with a direct import `import HeroCanvas3D from './HeroCanvas3D';`.
   - **Why:** `ArchitecturalHero.tsx` already lazily imports `HeroOrbit` via `dynamic(..., { ssr: false })`. Nesting a second dynamic import stalled the chunk resolution chain under Turbopack in Next.js 16.

3. **Delayed/Hung 3D Mount Sequence**
   - **File:** `components/three/HeroOrbit.tsx` (Lines 82–115)
   - **Fix:** Updated `scheduleMount` to trigger immediately when `document.readyState` is `'complete'` or `'interactive'`, and added a 350ms safety timer fallback if `requestIdleCallback` is delayed.
   - **Why:** In automated headless environments or fast transitions, `requestIdleCallback` or `'load'` event listeners may never fire, leaving the 3D scene unmounted.

4. **Premature Geometry Disposal in React StrictMode**
   - **File:** `components/three/FingerprintCore.tsx` (Lines 130–136 removed)
   - **Fix:** Removed the `useEffect` cleanup block that disposed `geometries` and `materials` on effect unmount.
   - **Why:** `useMemo` caches the Three.js `ExtrudeGeometry` instances across the StrictMode mount/unmount/mount cycle. Calling `dispose()` in the first effect unmount stripped GPU buffers for the second mount, resulting in blank renders.

5. **Missing Motion Globals on Window**
   - **Files:** `components/SmoothScroll.tsx` (Lines 34–38, 70–72) & `lib/motion.ts` (Lines 10–15)
   - **Fix:** Attached `lenis`, `ScrollTrigger`, and `gsap` to `window` (`window.lenis`, `window.ScrollTrigger`, `window.gsap`), and cleaned up `window.lenis` on unmount.
   - **Why:** QA health checks and telemetry need access to inspect active motion instances, tickers, and triggers at runtime.

6. **Missing `window.__hero` Debug Hook**
   - **File:** `components/three/HeroScene.tsx` (Lines 125–144)
   - **Fix:** When `SCREENSHOT=1` or `__SCREENSHOT === '1'`, exposed `window.__hero = { sceneGroup, rotation, pointer }` in `useFrame` and cleaned up on unmount.
   - **Why:** Satisfies design.md §7.6 requirement for pointer-linked and scene rotation verification without polluting production runtime.

7. **Stuck Initial States (`opacity: 0`) on Feature Tiles**
   - **File:** `components/WhyChooseUs.tsx` (Lines 77–93)
   - **Fix:** Changed `gsap.from` to `gsap.fromTo` with explicit `start: 'top 85%'` and `toggleActions: 'play none none none'`.
   - **Why:** `gsap.from` left elements stuck at inline `opacity: 0` before triggers activated or if scroll passed quickly. `gsap.fromTo` ensures clean progression and guarantees visibility.

8. **Blank Dark Zones & Pin Spacer Distances**
   - **File:** `components/WhatWeDoRail.tsx` (Line 139)
   - **Fix:** Changed pin end distance from `+=${totalScroll + 400}` to `+=${totalScroll}`.
   - **Why:** The extra 400px forced an unnecessary 400px blank pinned pause where the user scrolled with no animation occurring. Setting end exactly to `+=${totalScroll}` creates a seamless handoff to the next scene.

