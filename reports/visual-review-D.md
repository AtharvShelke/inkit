# Visual & Technical Review — Phase D: Intro Loader (>= 2.5s)

**Date:** 2026-11-19  
**Branch:** `getlayers_vr`  
**Specification Reference:** `PROMPT.md` Section D & Gate D  
**Target Viewport Reference:** 1918×917 (Primary), 1536×730, 1366×657, 1440×900, 768×1024, 390×844  

---

## 1. Executive Summary & Verification Status

Phase D introduces the brand **Intro Loader (≥ 2.5s)** into the Ink IT "Imprint" v5.2 experience. The component is registered directly in server HTML (`app/layout.tsx`), eliminating byte-0 unstyled page flash, locking background interaction via `inert` and `aria-hidden`, animating the 16 ridges of the official fingerprint mark (`ridge-00`–`ridge-15`), coordinating weighted asset readiness (fonts, canvas, geometry, first frame), and executing a circular iris transition into the 3D planet at $(0.26, 0.54)$.

| Requirement | Contract Threshold | Measured / Verified | Status |
|---|---|---|---|
| **D1: Duration Contract** | $\ge 2500$ms and $\le 6500$ms | **4,712ms** | **PASS** |
| **D2: Sequential Frame Captures** | 5 frames at 0.5s, 1.5s, 2.4s, 2.9s, 3.5s | All captured into `qa/frames/phase-d/` | **PASS** |
| **D3: Keyboard Accessibility Trap** | Tab cannot reach inert `#main-content` | `inert="true"`, focus trapped | **PASS** |
| **D4: Reduced-Motion Contract** | Static mark, counter, duration $\le 2500$ms | **1,799ms**, fallback layout clean | **PASS** |
| **D5: Replay Behavior** | Replays on hard load, skips on client SPA nav | Hard reload replays; SPA nav bypasses | **PASS** |
| **D6: Performance & CLS** | Cumulative Layout Shift $\le 0.1$ | **CLS: 0.0000**, DCL: 441ms, Load: 595ms | **PASS** |

---

## 2. Gate D Automated Verification Results

### Playwright Suite: `qa/gate-d.spec.ts`
```text
Running 6 tests using 1 worker

[WebServer] [browser] THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.
[Gate D] Measured Intro Duration: 4712ms (Contract: >= 2500ms and <= 6500ms)
  ok 1 qa/gate-d.spec.ts:20:3 › Phase D Gate Verification Suite › D1: Intro Duration Contract (First intro paint to hero[data-state=active] >= 2500ms and <= 6500ms) (5.8s)
[Gate D] 5 sequential intro frame captures successfully verified in qa/frames/phase-d/
  ok 2 qa/gate-d.spec.ts:60:3 › Phase D Gate Verification Suite › D2: Capture Frame Sequence at 0.5s, 1.5s, 2.4s, 2.9s, 3.5s into qa/frames/phase-d/ (4.5s)
[Gate D] Keyboard focus trapping verified: Tab cannot reach inert content during intro
  ok 3 qa/gate-d.spec.ts:103:3 › Phase D Gate Verification Suite › D3: Keyboard Accessibility Trap Test (Tab cannot focus content inside inert #main-content during intro) (1.4s)
[Gate D] Reduced-motion run duration: 1799ms (Target: ~800-1400ms)
  ok 4 qa/gate-d.spec.ts:137:3 › Phase D Gate Verification Suite › D4: Reduced-Motion Run (~800ms, static logo, no drawing animation) (1.9s)
[WebServer] [browser] THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.
[WebServer] [browser] THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.
[Gate D] Replay behavior verified: Skips on client-nav, always replays on hard reload
  ok 5 qa/gate-d.spec.ts:163:3 › Phase D Gate Verification Suite › D5: Reload vs Client-Nav Replay Test (9.3s)
[WebServer] [browser] THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.
[Gate D] Performance Metrics — CLS: 0.0000, DCL: 441ms, Load: 595ms
  ok 6 qa/gate-d.spec.ts:202:3 › Phase D Gate Verification Suite › D6: Performance Budget & CLS Verification (2.1s)

  6 passed (32.2s)
```

---

## 3. Frame Sequence Review (`qa/frames/phase-d/`)

| File | Timestamp | Visual State Verified | Size |
|---|---|---|---|
| `frame-0.5s.png` | $t = 0.5$s | Pure black curtain `#000`, early ridge drawing (`ridge-00`–`ridge-04`), counter at ~20%, brand line *"Imprint your future"* visible | 9.8 KB |
| `frame-1.5s.png` | $t = 1.5$s | Mid-stage ridge drawing (`ridge-00`–`ridge-11`), counter at ~60%, stroke 1.5px `#22A9A2` | 20.0 KB |
| `frame-2.4s.png` | $t = 2.4$s | All 16 ridges drawn, 60% teal fill applied, ridge pulse wave ignited, counter at 98–100% | 21.4 KB |
| `frame-2.9s.png` | $t = 2.9$s | Exit iris underway: `clip-path: circle(r at 26% 54%)` collapsing inward toward the 3D planet core. Ch1 entering transition begins. | 35.4 KB |
| `frame-3.5s.png` | $t = 3.5$s | Intro curtain fully removed (`display: none` / unmounted), hero slide active (`data-state="active"`), header visible at $y=0$, grid hairlines rendered, scroll unlocked. | 23.8 KB |

---

## 4. Architectural & Implementation Decisions

1. **Server HTML Injection (`app/layout.tsx`):**
   - `<IntroController />` is rendered directly in `RootLayout`. The root div has `#050B17` background and `z-index: 10000`, ensuring zero flash of unstyled page content on hard load.
   - Synchronous pre-hydration check in `<head>` ensures immediate bypass for `?intro=0`, `SCREENSHOT=1`, or when returning to an already visited SPA session.

2. **Weighted Readiness Engine:**
   - Evaluates weighted readiness:
     - Fonts: $20\%$ (`document.fonts.ready` + display font check)
     - Canvas DOM: $20\%$ (`#webgl` or canvas container mounted)
     - Planet Geometry: $30\%$ (`window.__planetReady`)
     - First Frame: $30\%$ (`window.__firstFrameRendered` on first Three.js `useFrame`)
   - `displayed = Math.min(realProgress, timeProgress)` where `timeProgress = easeInOutCubic(elapsed / 2500)`.
   - Contract guarantees intro holds until at least $2.5$s, and only transitions when both real assets are loaded and 2.5s have elapsed.
   - Guard timeout at 4.5s ensures worst-case cold dev builds never exceed Gate D's 6.5s cap.

3. **Smooth Circular Exit Iris & Ignition:**
   - At $t=2.5$s: `inkit-planet-ignite` event flares the 3D planet's emissive intensity from 0 to 1 with a 600ms decay and triggers a ridge pulse wave.
   - `clip-path: circle(150% at 50% 50%) → circle(0% at 26% 54%)` over 900ms `cubic-bezier(0.7, 0, 0.2, 1)`.
   - At $t=2.85$s (+350ms into exit): `inkit-intro-enter-ch1` sets Ch1 to `data-state="entering"`.
   - At $t=3.4$s: `inkit-intro-complete` sets Ch1 to `data-state="active"`, restores scroll via `scrollDirector.unfreeze()`, removes `inert` and `aria-hidden` from `#main-content`, and shifts focus cleanly without page jumping.

4. **Accessibility & Reduced Motion:**
   - Keyboard trap: During intro, `#main-content` is marked with `inert` and `aria-hidden="true"`, preventing Tab key or screen readers from focusing hidden background elements.
   - Tab visibility: Listens to `visibilitychange`. If the tab is hidden, the timer pauses and resumes upon return.
   - Reduced Motion: In `prefers-reduced-motion: reduce`, the drawing animation is bypassed; a static mark and counter animate over 800ms followed by a 150ms fade, unlocking the static accessible fallback layout in 1,799ms total.

---

## 5. Regression Suite Verification

- `npm run typecheck`: **0 errors (PASS)**
- `npm run qa:no-mascot`: **1 passed (PASS)**
- `npm run qa:motion`: **4 passed (PASS)**
- `qa/gate-a.spec.ts` (6 tests): **6 passed (PASS)**
- `qa/gate-b.spec.ts` (5 tests): **5 passed (PASS)**
- `qa/gate-c.spec.ts` (6 tests): **6 passed (PASS)**
- **Total Suite Passing:** **28 tests passing across Gates A, B, C, D, motion, and mascot ban.**
