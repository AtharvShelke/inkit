# Ink IT Solutions — Comprehensive Design System & Implementation Architecture ("DESIGN.md")

> **Document Status:** Authoritative Design System Specification & Complete Implementation Dossier (v5.5 "Imprint: Unboxed Editorial & Luminous Core" Production)  
> **Design Codename:** "Fingerprint Futurism: Imprint v5.5" (Unboxed Editorial Architecture, Luminous Sculpted Core, Volumetric Deep Space, 9-Chapter Continuity, C2 Smooth Progression, Grounded Intro Mark, Master IA Footer, Global Cross-Route Chrome)  
> **Source of Truth:** Production codebase (`app/`, `components/experience/`, `components/brand/`, `components/transition/`, `data/`, `public/brand/`) and verified live crawl (`https://inkitsolutions.com.au`)  
> **Core Concept:** "Ink meets Architecture" — One cinematic 3D experience with the 16-ridge Ink IT fingerprint planet at its core, orbiting capability satellites, and dark, enterprise-trustworthy luxury across all routes.  
> **Tech Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Three.js (r187) · React Three Fiber (`@react-three/fiber`) · `@react-three/drei` · Motion (`motion/react`) · GSAP.  
> **Brand Protagonist:** 16-Ridge Ink IT Fingerprint Mark (`#22A9A2`, `/public/brand/ink-fingerprint-mark.svg`, `ridge-00` through `ridge-15`).  
> **Compliance & Guardrails:** WCAG 2.2 AA (0 Critical, 0 Serious Violations) · ISO/IEC 27001:2022 ISMS · Absolute Mascot & Character Ban.  

---

## 1. Executive Summary & Design System Identity

The Ink IT Solutions platform represents **"Fingerprint Futurism"** elevated to **"Imprint" (v5.5 Production)** — a single unified cinematic stage where enterprise cloud precision converges with organic biometric warmth.

- **"Ink" (Organic Warmth):** Luminous biometric fingerprint planet core with contour ridge glow, atmospheric bloom, fluid interactive waves, organic wave transitions, curvilinear crest crowning, and the signature 16-ridge biometric fingerprint planet mark.
- **"Architecture" (Enterprise Rigor):** Unboxed airy editorial layouts, hairline structural grid with GPU `translate3d` drifting nodes, 9-dash stories progress rail, razor borders (`1px solid rgba(255, 255, 255, 0.10)`), divide-x / border-y stats strips, Keplerian orbital planes, and monospace telemetry strictly isolated to verified metrics (`[data-numeric]`).
- **The Fingerprint as Celestial Planet:** The authentic 16-ridge Ink IT mark is rendered in 3D WebGL as an illuminated planet core with volumetric 3D extruded ridges, curvilinear crest crowning, organic convex dome, dedicated contour ridge glow aura (`ridgeGlowMaterial`), front atmosphere bloom plane (`frontAuraMaterial`), and baked dual-pass vertex colors (`#0A6A62 → #22A9A2 → #42D9CC → #A2FFF7`). Ink IT's 4 capability families orbit as physical satellites with real-time colored point-light spill.
- **Single Canvas, Universal Ambient Layer:** Exactly one `<canvas id="webgl">` mounts across the entire site. On the homepage, it executes the full scroll director (1320vh camera sweep across 9 chapters and Volumetric Deep Space L0–L5). On inner pages, it transitions smoothly (via a 600ms tween without remounting) into **Ambient Mode** — parked top-right ($\approx 18\text{vh}$, 35% emissive) with attenuated motes and subtle atmospheric background.
- **Continuous 9-Chapter Stage Progression:** The entire narrative sequence is structured as 9 continuous spatial chapters (`CHAPTER_SCREENS`, 12.2 chapter screens, 1320vh total physical height) with $C^2$-continuous quintic polynomial hold-and-glide stage interpolation ($\Delta \le 2\times 10^{-4}$), smoothly pulling client proof (Chapter 7), accredited partnerships (Chapter 8), and consultation CTA (Chapter 9) directly into the 3D WebGL stage before transitioning into the master footer.
- **Unboxed Subpage Editorial Architecture:** All secondary routes (`/services`, `/services/[slug]`, `/products`, `/case-study`, `/about-us`, `/gcc`, `/blog`, `/contact-us`, legal pages) are refactored into open, airy editorial hierarchies: heavy boxy glass enclosures are eliminated in favor of razor borders (`border-white/10`), minimal washes (`bg-white/[0.015]` to `bg-white/[0.03]`), and compact divide-x / border-y stats strips, strictly following the single-surface design rule (zero card-in-card nesting).
- **Global Cross-Route Header & Chrome Ready Contract:** The unified site header lives directly in the root layout (`app/layout.tsx`), persisting seamlessly across all routes (`/`, `/services`, `/products`, `/case-study`, `/our-story`, `/gcc`, `/blog`, `/contact-us`, legal pages). Header visibility and stage chrome are governed by a robust `data-chrome="pending" → "ready"` contract with a 7.5s failsafe timer and pre-hydration bypass sync script.
- **Biometric Page Transitions:** Intra-site client route transitions (`TransitionProvider.tsx`) execute a synchronized biometric sequence featuring the 16-ridge SVG path animation, brand lockup, Geist Mono telemetry counter, and circular iris wipe.
- **Master IA Enterprise Footer:** Seamless transition from the 1320vh stage into normal document flow featuring the **12-Column Master IA Footer** with flat credentials row (SAP Gold, Oracle Partner CoE, ISO 27001 ISMS), 25 verified services across 4 families in 2 sub-columns (with mobile accordion), 6 live office locations (`data/offices.ts`) with click-to-copy toast, rate-limited newsletter API, and 3D canvas horizon arc integration (`FOOTER_STAGE_CONFIG`: $cx=0.5, cy=1.5, \varnothing=1.5, \text{dim}=0.8$).
- **Absolute Content Truth:** Every string, stat, office address, milestone, and testimonial is programmatically validated against the live website via `scripts/scrape-live.ts` and `data/live/*.json`. Zero invented services, metrics, or testimonials.
- **Anti-Gimmick Guarantee:** Cartoon characters, mascots, floating disembodied limbs, and playful animation states (`juggle`, `celebrate`, `present`, `think`) are permanently banned across all files, enforced by ESLint (`no-restricted-imports`) and Playwright (`qa/no-mascot.spec.ts`).

```
       ORGANIC ("Ink")                          ARCHITECTURAL ("Structure")
 ┌───────────────────────────────┐          ┌──────────────────────────────────┐
 │ • Volumetric Luminous Core    │    +     │ • Unboxed Editorial Subpages     │
 │ • 16-Ridge Biometric Relief   │          │ • 5-Line Hairline Grid + Motes   │
 │ • Curvilinear Crest Crowning  │          │ • Single Fixed WebGL Canvas      │
 │ • Contour Ridge Glow Aura     │          │ • 1320vh Inertial Scroll Model   │
 │ • Volumetric Deep Space (L0-5)│          │ • 9 Continuous Story Chapters    │
 │ • Chiaroscuro Atmospheric Rim │          │ • Strict Monospace Data Diet     │
 └───────────────────────────────┘          └──────────────────────────────────┘
                 │                                            │
                 └───────────────────────┬────────────────────┘
                                         ▼
                   "FINGERPRINT FUTURISM: IMPRINT" (v5.5)
             Spatial Midnight · Planetary Core · 9-Chapter Continuous Sweep
```

### 1.1 Architecture Evolution Log
| Version | Milestone | Architectural Shift & Remediation |
|---|---|---|
| **v1.0** | Sterile SaaS | Generic white cards and blue buttons. Felt like an unbranded template. Established the 16-ridge mark. |
| **v2.0** | Playful Futurism | Over-corrected with cartoon characters and floating limbs. Permanently banned mascots via `qa/no-mascot.spec.ts`. |
| **v3.0** | Fingerprint Futurism Baseline | Introduced 3D fingerprint core, but mixed light cream surfaces with dark canvases, causing visual jarring. |
| **v4.3** | Spatial Midnight Elevation | Elevated the entire platform to Spatial Midnight (`#050B17`). Implemented content protection zones and Drei `<View>` ports. |
| **v5.0** | "Imprint" (Scroll-Directed Planet) | Unified the homepage into one cinematic 3D experience: single fixed WebGL canvas, 900vh inertial scroll engine, 324° camera sweep, 4 capability satellites, 7 editorial chapter slides. |
| **v5.1** | Content Truth, Fidelity & Site-Wide Coverage | Corrected all content against live crawl (`scrape-live.ts`), restored exact sine-ridge shader (`WaveBackdrop.tsx`), eliminated Ch1 glass card (bare type + radial scrim), aligned planet framing (centre $x=27\% \pm 2\%$, diameter $58\text{--}64\%$), restored reference dolly, resolved real nav routes, established shared canvas ambient mode, and integrated live data verification layer (`data/`). |
| **v5.2** | UX Repair, Kinetic Typography, Intro Loader & Interaction Layer | Systematic engineering overhaul across 6 dedicated phases: (A) Contiguous chapter partition $[0, 1]$ with $\pm 0.008$ hysteresis, center-anchored safe area grid, `--fit` font scaling ($\ge 0.72$), 120px header scrim; (B) Plus Jakarta Sans 800 display typography, inline-block word wrappers eliminating mid-word breaks, 4-state kinetic type lifecycle; (C) Screen-space stage placement (`stage.ts`, `SceneRoot.tsx`, locked camera at $(0, 0, 7)$, FOV 38), 16 ridges extruded to depth 0.07 with conformal projection, 0.008 fine orbit ribbons with near-plane guard, dense physical satellite materials ($r=0.065 \implies 2.7\%$ vh), calibrated chiaroscuro lighting eliminating text-zone glare ($L_{95} \le 0.042 \le 0.16$), NCC = 0.6189; (D) Deterministic 4-phase Intro Loader ($\ge 2.5$s, measured 4.4s) using official SVG ridge drawing, radial circular iris transition, server-rendered via `IntroController.tsx` with `useSyncExternalStore`, background focus trap, CLS 0.0000; (E) Complete Interaction Layer: 7-dash story rail (`aria-current="step"`), global numeric keyboard nav (1–7), arrow keys, Command Palette (⌘K / Ctrl+K), 3D planet drag with inertia (0.92) & 1.2s spring-back, capability satellites click-to-sub-beat, interactive capability tabs, 12-milestone scrubber (2014–2026), 9-client testimonial carousel, click-to-copy email with toast; (F) Automated quality gate verification across all 6 reference viewports (1918×917, 1536×730, 1366×657, 1440×900, 768×1024, 390×844), P99 frame duration $\le 50$ms (41.80ms), 0 console errors, 100% pass rate. |
| **v5.3 Production** | **9-Chapter Continuity, C2 Smooth Progression, Grounded Intro Mark, Master IA Footer, Global Chrome & Volumetric Core** | Production flagship milestone: (A) 9-Chapter Continuous Story Stage (`CHAPTER_SCREENS`: 12.2 screens, 1320vh container), pulling Our Clients (Ch 7), Partners & Accreditations (Ch 8), and Ready to Imprint Consultation CTA (Ch 9) into the 3D scroll director stage; (B) $C^2$-continuous hold-and-glide transition smoother using quintic polynomial easing $S(u) = 6u^5 - 15u^4 + 10u^3$ with zero velocity and acceleration at boundaries ($\Delta \le 2\times 10^{-4}$); (C) Intro mark purity: official 16-ridge SVG path animation strictly matching brand geometry with SSIM $\ge 0.98$ (measured 0.9803 vs SVG mark) and zero unverified labels or mascots; (D) Global cross-route Header in `app/layout.tsx` with `data-chrome="ready"` state machine, 7.5s failsafe timer, pre-hydration bypass sync script, condensed scroll state (>80px or scroll > 0.08), and 6 desktop nav items: Services, Products, Case Studies, Our story, Media, CoE; (E) Volumetric 3D Sculpted Fingerprint Core (`Planet.tsx`) with curvilinear crest crowning (`distToSegment`, `crownElevation`), global organic convex dome, dual-pass vertex colors (`#01120F → #0FB5A0 → #6EFFF0`), physical clearcoat/iridescence/sheen material, and interactive click ripple wave; (F) Hardware-accelerated GPU `translate3d` grid dots; (G) Biometric page transition overlay (`TransitionOverlay.tsx`) for client-side routing; (H) Master IA 12-column footer redesign: flat credentials row (SAP Gold, Oracle Partner CoE, ISO 27001 ISMS) with zero card-in-card, 25 services in 2 sub-columns (collapsible mobile accordion), 6 live office locations (`data/offices.ts`) with click-to-copy toast, rate-limited newsletter API with honeypot & duplicate detection, and hold-and-glide canvas horizon arc stage integration (`FOOTER_STAGE_CONFIG`: $cx=0.5, cy=1.5, \varnothing=1.5, \text{dim}=0.8$); (I) Comprehensive 5-gate Playwright verification suite passing 100% (Gates 1–4, Gates A–F, zero console errors, 62/62 static routes clean). |
| **v5.4 Production** | **Volumetric Deep Space (Scroll-Driven Environment)** | Complete real-time cinematic environment replacement: (A) L0–L5 layer architecture with procedural 64³ Perlin-Worley 3D noise volume generated on GPU in 12ms; (B) Half-float raymarched nebula with temporal accumulation, bilateral upsampling, and Beer-Lambert in-scattering lit by planet and cursor; (C) 3-layer parallax star field (5,900 stars), L0 logarithmic spiral galaxy, and dust-lane rift band; (D) Instanced 36-rock asteroid field and dual ion/dust comet tails with Poisson chapter glide triggers; (E) Three data-driven constellations (12 Milestones, 25 Capability Services, 9 Testimonials) with reactive hover/scrub lighting; (F) Single-driver stage synchronization matching planet progress within 0.0000% error; (G) 4-level quality tier ladder (Tiers 3/2/1/0) with automatic step-down and static/high-contrast fallback; (H) Absolute mascot ban green, 100% look-gate compliance (luminance $\le 0.012$, text-zone $\le 0.04$, no purple). |
| **v5.5 Production** | **Unboxed Editorial Architecture, Luminous Planet Core & Legacy Component Deprecation** | Comprehensive site-wide design elevation: (A) Subpage UI Architecture Modernization across `/services`, `/services/[slug]`, `/products`, `/products/chatink`, `/products/sapblox`, `/case-study`, `/case-study/[slug]`, `/about-us`, `/gcc`, `/blog`, `/blog/[slug]`, `/contact-us`, `/privacy-policy`, `/terms-and-conditions`: replaced heavy, enclosed dark glass card enclosures with unboxed, airy, high-contrast editorial hierarchy, razor hairlines (`border-white/10`), open structural flow, minimal surface washes (`bg-white/[0.015]` to `bg-white/[0.03]`), and divide-x / border-y stats strips; (B) Strict single-surface policy: eliminated nested cards (`[data-surface] [data-surface] === 0`), standardizing page envelopes (`pt-28 sm:pt-32 pb-16 max-w-7xl`); (C) Luminous Planet Core upgrades (`Planet.tsx`): halo bloom texture intensified (`#5EFFF0` at 0.85, `#22A9A2` at 0.60, `#0F827A` at 0.28), saturated emerald-to-mint vertex color gradient (`#0A6A62 → #22A9A2 → #42D9CC → #A2FFF7`), base emissive boosted to 2.2 with hover boost to 2.97, added 1.045 scaled contour glow aura mesh (`ridgeGlowMaterial`, `renderOrder={95}`), front subtle atmosphere bloom plane (`frontAuraMaterial`, `renderOrder={105}`), click pulse wave amplified to 3.6 emissive intensity / 2.6 amp, and dedicated lights boosted (point light 14.0, directional lights 2.8 and 2.2); (D) Core interactive component refinements: `MilestoneTimeline` hairline pipeline, `ConsultationSection` unboxed layout with floating brand blobs & 3D `CtaConvergence`, `GlobalOfficesMap` 2-column responsive layout with timezone pills & deep links, `ContactForm` streamlined inputs; (E) Systematic deprecation & deletion of 25+ legacy/obsolete components (~11,300 lines of dead code removed), including `ArchitecturalHero`, `ArchitectureExplorer`, `ChatInkSimulator`, `WhatWeDoRail`, `HeroScene`, `FingerprintCore`, `WaveBackdrop`, and `TransitionOverlay`; (F) Complete retirement of 2D `WaveBackdrop.tsx`, fully superseded by the 3D Volumetric Deep Space subsystem (L0–L5). |

---

## 2. Page Shell, Scroll Engine & Master Layer Stack

### 2.1 1320vh Physical Scroll Architecture
The homepage operates on an authoritative **1320vh physical scroll container** where scroll position drives all 3D camera sweeps, satellite orbits, light mote turbulence, and slide activations:
- **Container Structure:** `<div id="imprint-experience" style="height: 1320vh; min-height: 1320vh; background: transparent; overflow-x: hidden;">` hosting `<GridOverlay />` and `<CinematicContainer />`, followed directly by native crawlable enterprise `<Footer />` in normal document flow.
- **Mathematical Screen Budget:**
  $$\text{CHAPTER\_SCREENS} = [1.3, 1.2, 3.2, 1.1, 1.0, 1.3, 1.1, 1.0, 1.0] \implies \sum = 12.2 \text{ screens}$$
  $$\text{TOTAL\_PAGE\_SCREENS} = 12.2 + 1.0 = 13.2 \text{ screens} \implies 1320\text{vh}$$
- **Native Scroll with JS Inertial Smoothing:** Lenis smooth-scroll is disabled on `/` (`if (pathname === '/') return;`) to eliminate scroll hijacking. The native wheel/touch scrollbar drives an inertial smoothing engine in `ScrollDirector.ts`:
  $$\text{currentScroll} \leftarrow \text{currentScroll} + (\text{targetScroll} - \text{currentScroll}) \times 0.025$$
- **Scrollbar Concealment:** Native scrollbars are concealed across WebKit, Firefox, and Chromium:
  ```css
  html, body {
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  html::-webkit-scrollbar, body::-webkit-scrollbar {
    display: none;
    width: 0;
    height: 0;
  }
  ```

### 2.2 Master Layer Stack (Z-Order)
Every UI element conforms strictly to the z-index hierarchy:

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ z = 9998 / 9999 : Dual-Ring Custom Cursor (Outer 40px lerp / Inner 6px snap) │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 9990        : Cinematic Intro Curtain & State Machine (Server Controller)│
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 40          : Global Site Header (.site-header, root layout persistent)  │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 35          : Header Scrim Gradient (120px masked backdrop blur)         │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 30          : Master Enterprise Footer (#footer, 12-Column IA, Normal)   │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 10          : Cinematic Container (.slide chapters 1–9 + rail + toast)   │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 5           : Fixed Grid Overlay (70px rule, 5 hairlines, GPU dots)      │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 1           : Fixed WebGL Canvas (#webgl: Deep Space L0–L4 + Core + L5)  │
└──────────────────────────────────────────────────────────────────────────────┘
```

| Z-Index | Layer Name | Selector / Component | Description & Pointer Events |
|:---:|---|---|---|
| **`1`** | Fixed WebGL Canvas | `#webgl`, `<ExperienceCanvas />` | Single R3F scene. Fixed inset-0. Volumetric Deep Space L0–L4 background, sculpted luminous planet core, 4 Keplerian satellites, motes, and L5 foreground near-field wisps. `pointer-events: none` on canvas, satellite & planet raycasting enabled. |
| **`5`** | Grid Overlay | `<GridOverlay />` | 70px horizontal rule, 5 vertical hairlines with GPU `translate3d` drifting dots. `pointer-events: none`. |
| **`10`** | Cinematic Container | `<CinematicContainer />`, `<Slides />` | Fixed container hosting 9 chapter slides, 9-dash stories progress rail, satellite DOM proxies, and clipboard toast. Inactive slides `pointer-events: none`, active slide `pointer-events: auto`. |
| **`30`** | Enterprise Footer | `<Footer />`, `#footer`, `[data-id="enterprise-footer"]` | Complete 12-column crawlable enterprise footer in normal document flow. |
| **`35`** | Header Scrim | `.header-scrim` | Fixed 120px linear gradient `rgba(5, 11, 23, 0.88) → 0` with masked backdrop blur. `pointer-events: none`. |
| **`40`** | Site Header | `<Header />`, `.site-header`, `.main-header` | Global navigation bar mounted in root layout (`app/layout.tsx`), persisting across all routes. Height 72px default, condensed to 60px after Ch1 / 80px scroll. |
| **`9990`** | Cinematic Intro | `<CinematicIntro />`, `<IntroController />` | 4-phase deterministic loading sequence ($\ge 2500$ms, measured 4.4s). Suppressed when interactive. |
| **`9998/9999`** | Dual-Ring Cursor | `<Cursor />`, `<CustomCursor />` | Inner 6px point (`z: 9999`), Outer 40px/64px ring (`z: 9998`). Hidden on touch / reduced motion. |

### 2.3 Chrome Ready State Machine (`data-chrome`)
To eliminate unstyled content flashes, broken navbar states, and layout shifts:
1. `<html>` initializes with `data-chrome="pending"` from server render.
2. An inline synchronous pre-hydration script in `<head>` checks session storage (`inkit_intro_v5_seen`), reduced motion preferences, screenshot flags, or inner route pathnames. If bypassed, it instantly promotes `data-chrome="ready"`.
3. In `IntroController.tsx`, the completion sequence fires `setChromeReady()`, transitioning `data-chrome="ready"` on `<html>`.
4. A **7.5s failsafe timer** guarantees `data-chrome="ready"` is applied unconditionally, ensuring navigation chrome is never trapped invisible.
5. All chrome reveals (header, progress rail, counter, hairlines) are CSS-driven:
   ```css
   html[data-chrome="ready"] .site-header {
     opacity: 1;
     transform: translateY(0);
   }
   html[data-chrome="pending"] .site-header {
     opacity: 0;
     transform: translateY(-12px);
     pointer-events: none;
   }
   ```

---

## 3. 3D WebGL Planetary Architecture

### 3.1 Single Fixed Canvas Engine (`ExperienceCanvas.tsx`)
- **Single Canvas Guarantee:** Exactly one `<canvas id="webgl">` mounts in the DOM, configured with:
  ```tsx
  <Canvas
    gl={{
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      outputColorSpace: THREE.SRGBColorSpace,
      toneMapping: THREE.ACESFilmicToneMapping,
      toneMappingExposure: 1.2,
    }}
    dpr={dpr} // Capped at 1.5 desktop, 1.25 mobile
    camera={{ fov: 38, near: 0.1, far: 100, position: [0, 0, 7.0] }}
    onCreated={({ gl, scene }) => {
      scene.background = new THREE.Color('#000000');
      gl.setClearColor(0x000000, 1);
      gl.domElement.id = 'webgl';
      gl.domElement.setAttribute('aria-hidden', 'true');
      gl.domElement.setAttribute('role', 'presentation');
      gl.domElement.tabIndex = -1;
      gl.domElement.style.position = 'fixed';
      gl.domElement.style.inset = '0';
      gl.domElement.style.zIndex = '1';
    }}
  />
  ```
- **Lifecycle Optimization:** Frameloop switches dynamically between `"always"` and `"never"` based on document visibility state (`document.visibilityState === 'visible'`).
- **Gzipped Chunk Budget:** 3D dependencies are loaded dynamically via `next/dynamic` (`ssr: false`). Production bundle analyzer verifies total gzipped size of the 3D chunk is **$\le 300\text{ KB}$**.

### 3.2 Volumetric Sculpted Fingerprint Core (`Planet.tsx`)
The central celestial hero is a sculpted ceramic-glass celestial sphere embossed with the 16 extruded ridges of the Ink IT logo, elevated with self-illuminating materials and multi-layer luminous atmosphere:
1. **Curvilinear Crest Crowning & Organic Convex Dome:**
   - 16 authentic vector paths (`ridge-00` through `ridge-15`) parsed from `/public/brand/ink-fingerprint-mark.svg` via Three.js `SVGLoader`.
   - Extruded with architectural relief: `depth: 0.36`, `bevel: 0.12`, `bevelThickness: 0.14`, `bevelSegments: 3`, `curveSegments: 24`.
   - **Global Organic Convex Dome:** Vertices are bowed along an elliptical spherical profile:
     $$\text{globalBow} = \max\left(0, 1 - \left[\left(\frac{x}{2.5}\right)^2 + \left(\frac{y}{2.8}\right)^2\right] \cdot 0.38\right) \cdot 0.72$$
   - **Curvilinear Ridge Crest Crowning:** Utilizes point-to-segment distance projection (`distToSegment`) across ridge contour polygons:
     $$\text{normDist} = \min\left(1.0, \frac{\text{minDist}}{0.045}\right), \quad \text{crownElevation} = \sin\left(\text{normDist} \cdot \frac{\pi}{2}\right) \cdot 0.36 \cdot \text{heightMultiplier}$$
   - Vertices merged via `BufferGeometryUtils.mergeVertices` ($10^{-4}$ tolerance), filtered for degenerate triangles.
2. **Baked Dual-Pass Saturated Vertex Colors:**
   - Color interpolation across Z height and normalized contour distance preserving rich brand saturation:
     - Groove Base ($t < 0.25$): Deep Saturated Emerald-Teal (`#0A6A62`).
     - Mid Ascent ($0.25 \le t < 0.75$): Signature Brand Teal (`#22A9A2`) interpolating to Radiant Cyan-Teal (`#42D9CC`).
     - Crest Peak ($t \ge 0.75$): Radiant Cyan-Teal (`#42D9CC`) interpolating to Luminous Energized Mint Glow (`#A2FFF7`).
   - Eliminates dull, washed-out grey/white crests, ensuring intense visual radiance from any viewing angle.
3. **Self-Illuminating Ceramic-Glass Material & Dynamic Wave:**
   - High-refraction ceramic-glass physical material (`MeshPhysicalMaterial`) with `color: #22A9A2`, `vertexColors: true`, base `emissive: #22A9A2`, base `emissiveIntensity: 2.2` (hover boost to $2.97$), `roughness: 0.16`, `metalness: 0.10`, `clearcoat: 0.95`, `clearcoatRoughness: 0.08`, `sheen: 1.0`, `sheenColor: #7EFFF3`.
   - Custom GLSL injection in `onBeforeCompile` animating an organic pulse wave along `aRidgeIndex` (0–15):
     ```glsl
     float ridgePhase = aRidgeIndex * (6.2831853 / 16.0);
     vRidgePulse = 0.5 + 0.5 * sin(uTime * (6.2831853 / 6.0) - ridgePhase);
     totalEmissiveRadiance += emissive * (vRidgePulse * uPulseAmp * 0.35);
     ```
4. **Dedicated Contour Ridge Glow Aura (`ridgeGlowMaterial`):**
   - A dedicated $1.045\times$ scaled clone of the 16-ridge sculpted geometry hugs the outer ridge contours (`renderOrder: 95`), rendering with additive blending, `depthWrite: false`, and mint-teal emissive glow (`#22A9A2`, emissive intensity `1.25`, sheen `#7EFFF3`).
5. **Front Atmospheric Bloom Plane (`frontAuraMaterial`):**
   - A soft circular quad positioned at $z = 0.08$ with `renderOrder: 105`, casting subtle soft volumetric radiance on the ridge crests.
6. **Direct Atmospheric Halo Bloom Texture (`createAtmosphericHaloTexture`):**
   - 512×512 radial gradient from radiant mint-teal `#5EFFF0` (0.85 opacity), signature brand teal `#22A9A2` (0.60 opacity), luminous emerald `#0F827A` (0.28 opacity), to deep cyan haze `#063C43` (0.10 opacity) with smooth outer perimeter falloff.
   - Sits on a 3.8×3.8 plane at $z = -0.04$ with base opacity $0.55$, breathing with $0.52 + 0.10 \sin(1.6 t)$ and boosted by $1.35\times$ on pointer hover.
7. **Interactive Pointer Drag, Idle Spin & Amplified Click Ripple:**
   - Idle continuous rotation: $0.02 \text{ rad/s}$ around the Y-axis.
   - Pointer drag on canvas rotates the planet with inertia damping $0.92$, auto spring-back to chapter preset yaw after 1.2s idle ($\Delta \le 0.001$).
   - Dynamic Click Ripple: Clicking without drag triggers an instant amplified volumetric wave across ridges (`uPulseAmp: 2.6`, `emissiveIntensity` spikes to $3.6$, decaying smoothly over 800ms back to 2.2).
   - Hover boost: `emissiveIntensity` lerps to $2.2 \times 1.35 \approx 2.97$.
   - Mouse parallax lerp: Yaw $[-0.15, 0.15] \text{ rad}$, Pitch $[-0.10, 0.10] \text{ rad}$ with damping $0.05$.
8. **Dedicated Local Planet Lighting Rig:**
   - Key point light at `[0, 0, 2.8]` with `intensity: 14.0`, distance 8, decay 1.2 (`#7EFFF3`).
   - Top directional light at `[0, 1.5, 3.0]` with `intensity: 2.8` (`#A2FFF7`).
   - Side directional fill at `[2.5, -1.0, 1.5]` with `intensity: 2.2` (`#42D9CC`).
9. **Additive Fresnel Atmosphere Shell:**
   - Sits at $R = 1.25 \times 1.018$, color `#22A9A2`, rim 0.35 at grazing angle with power 3 falloff, defining the planet limb.

### 3.3 Keplerian Capability Satellites & Orbit Ribbons (`Satellites.tsx`)
Four physical capability satellites orbit the fingerprint planet on inclined Keplerian rings, hosting Ink IT's 4 capability families:

```
                          ┌───────────────────────────┐
                          │   Data, AI & Supply Chain │ (Violet #9B6BFF, r=1.82, +24°)
                          └─────────────┬─────────────┘
                                        │
             ┌────────────────────────┐ │ ┌────────────────────────┐
             │ People & Workforce     │─┼─│ Core ERP & Platform    │
             │ (Cyan #38BDF8, r=1.70) │ │ │ (Amber #FFB547, r=1.55)│
             └────────────────────────┘ │ └────────────────────────┘
                                        │
                          ┌─────────────┴─────────────┐
                          │   Customer Experience     │ (Teal #22A9A2, r=1.40, +28°)
                          └───────────────────────────┘
                                        │
                             [ FINGERPRINT PLANET ]
```

| Capability Family | Orbit Radius ($r$) | Inclination | Orbit Speed | Brand Hex | Point Light Spill | Apparent Diameter | Real Services Count |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Customer Experience** | $1.40$ | $+28^\circ$ | $0.72$ | `#22A9A2` (Teal) | $0.6 \text{ int}$, $2.0 \text{ dist}$ | $2.7\%$ vh ($r=0.065$) | 9 services |
| **Core ERP & Platform** | $1.55$ | $+38^\circ$ | $0.54$ | `#FFB547` (Amber) | $0.6 \text{ int}$, $2.0 \text{ dist}$ | $2.7\%$ vh ($r=0.065$) | 6 services |
| **People & Workforce** | $1.70$ | $-30^\circ$ | $0.41$ | `#38BDF8` (Cyan) | $0.6 \text{ int}$, $2.0 \text{ dist}$ | $2.7\%$ vh ($r=0.065$) | 4 services |
| **Data, AI & Supply Chain** | $1.82$ | $+24^\circ$ | $0.32$ | `#9B6BFF` (Violet) | $0.6 \text{ int}$, $2.0 \text{ dist}$ | $2.7\%$ vh ($r=0.065$) | 6 services |

**Satellite Dynamic States & Orbit Architecture:**
1. **Dense Physical Material & Procedural Glyphs:** Satellites use opaque `MeshPhysicalMaterial` (`transmission: 0`, `metalness: 0.6`, `roughness: 0.25`, `clearcoat: 1.0`), procedural vector family glyphs (CX Sparkle Diamond, Core ERP Prism Layers, Cloud Arcs, Data/AI Node Network), and emissive cores.
2. **Fine Orbit Ribbons & Near-Plane Guard:** Orbit rings are rendered as ultra-fine $0.008$ world unit ribbons with custom traveling light pulses (12% arc segment on a 14s cycle). A custom shader clips ring fragments closer than 1.0 unit from camera ($z_{\text{world}} > 6.0$), eliminating visual clipping across the viewport.
3. **Text-Zone Alpha Attenuation:** Orbit rings, motes, and satellites automatically fade to $\le 12\%$ opacity when entering active text bounding boxes.
4. **Interactive Family Synchronization (Ch 3):** Clicking an interactive capability tab or 3D satellite smoothly parks the active satellite at screen position $(0.44, 0.50)$ at $1.4\times$ scale, while other satellites attenuate to $0.3\times$ scale and $0.25$ opacity.
5. **Radial Convergence (Ch 9 & Footer Horizon Arc):** In Chapter 9 and as scroll transitions into the footer (`footerProgress > 0`), all 4 satellites converge radially inward toward the planet center, unifying the capabilities into the closing consultation portal.
6. **Focusable DOM Proxies (WCAG 2.2 AA):** Offscreen DOM buttons track satellite screen coordinates, enabling keyboard Tab navigation and screen-reader accessibility for all 3D satellites.

### 3.4 Retirement of 2D Wave Backdrop & Transition to Volumetric Deep Space
The camera-local 2D quad running the sine-ridge shader (`WaveBackdrop.tsx`) has been retired and permanently removed from the active WebGL pipeline.

It is fully superseded by the 6-layer 3D Volumetric Deep Space environment (Layers L0–L5, detailed in Section 15), which provides true depth-sorted, scroll-synchronized volumetric space containing procedural Perlin-Worley 3D nebula clouds, logarithmic spiral galaxy haze, 3-tier star fields (5,900 stars), 36 instanced asteroids, dual-tail comets, and reactive data-driven constellations.

### 3.5 Light Mote Particle System (`Motes.tsx`)
- **Particle Count:** 450 additive motes on desktop; 220 motes on mobile.
- **Deterministic PRNG:** Pure linear congruential generator (LCG) satisfying React 19 compiler purity standards.
- **Palette Split:** 60% Illuminated Teal (`#65DCD0`), 25% Ice Cyan (`#38BDF8`), 15% Warm Amber (`#FFB547`).
- **Scroll Turbulence:** Motes drift vertically with upward Brownian sway, accelerating and spiraling when scroll velocity spikes.

### 3.6 Chiaroscuro Lighting Rig & Glare Elimination
1. **Ambient Void Fill:** `intensity: 0.10`, `#ffffff`.
2. **Key Spotlight:** `intensity: 9.0`, position `[4, 6, 3]`, angle $\pi/4$, penumbra $0.9$, 2048×2048 soft shadow map.
3. **Cool Mint Rim:** `intensity: 7.0`, position `[-5, 3, -4]`, color `#bff7f0` (defines the outer ridge silhouette).
4. **Warm Ambient Kicker:** `intensity: 0.8`, position `[-2, -4, 2]`, color `#ffe9cc` (subtle underside fill).
5. **Counter-Rim Amber Reflection:** `intensity: 2.0`, position `[5, 4, -5]`, color `#FFB547` (recalls SAP Gold Partner heritage).
6. **Luminance Gate Guarantee:** 95th-percentile text-zone relative luminance $L_{95} \le 0.042 \le 0.16$, guaranteeing zero contrast degradation on editorial copy.

---

## 4. Stage Composition & Screen-Space Placement Architecture (`stage.ts`, `SceneRoot.tsx`, `CameraController.tsx`)

The 3D planetary stage utilizes an exact **screen-space placement architecture**:
- **Fixed Camera Baseline:** The camera is fixed at $(0, 0, 7.0)$ looking directly at origin $(0, 0, 0)$ with a narrow, perspective-stable field of view ($\text{FOV} = 38^\circ$). This eliminates wide-angle spherical distortion, prevents satellite edge stretch, and ensures celestial orbits remain geometrically stable.
- **`SceneRoot` Group Matrix (`SceneRoot.tsx`):** All 3D assets (planet, satellites, orbit rings) reside inside a single top-level Three.js `<group>`. Per frame, `SceneRoot` translates, scales, and yaws this group using the screen-space targets defined in `stage.ts`.
- **Screen-to-World Projection Math:** Given viewport dimensions $(W, H)$ and camera distance $D = 7.0$:
  $$\text{visibleHeight} = 2 \cdot D \cdot \tan\left(\frac{38^\circ \cdot \pi}{360^\circ}\right) \approx 4.821$$
  $$\text{visibleWidth} = \text{visibleHeight} \cdot \left(\frac{W}{H}\right)$$
  $$\text{targetX} = (cx - 0.5) \cdot \text{visibleWidth}, \quad \text{targetY} = (0.5 - cy) \cdot \text{visibleHeight}$$
  $$\text{targetScale} = \frac{\varnothing \cdot \text{visibleHeight}}{2 \cdot R_{\text{planet}}}$$

### 4.1 Authoritative Stage Composition Table (`components/experience/stage.ts`)

| Chapter & Sub-beat | Scroll Center | Planet Center $(cx, cy)$ | Planet ⌀ (of $vh$) | Planet Yaw | Editorial Text Zone | Scene Dimming | Satellite Behavior |
|---|:---:|:---:|:---:|:---:|:---:|:---:|---|
| **Ch 1: Hero** | `0.00` | $(0.26, 0.54)$ | **$0.62$** | $0^\circ$ (Front) | $x \in [0.52, 0.94]$, vertical center | $1.0$ | Ambient Keplerian orbit |
| **Ch 2: Welcome** | `0.16` | $(0.74, 0.52)$ | **$0.56$** | $-28^\circ$ | $x \in [0.06, 0.46]$, vertical center | $1.0$ | Ambient Keplerian orbit |
| **Ch 3: Sub-beat 1 (CX)** | `0.25` | $(0.22, 0.52)$ | **$0.48$** | $+40^\circ$ | $x \in [0.50, 0.95]$, vertical center | $1.0$ | CX Satellite parked at $(0.44, 0.50)$ |
| **Ch 3: Sub-beat 2 (ERP)** | `0.31` | $(0.22, 0.52)$ | **$0.48$** | $+90^\circ$ | $x \in [0.50, 0.95]$, vertical center | $1.0$ | ERP Satellite parked at $(0.44, 0.50)$ |
| **Ch 3: Sub-beat 3 (People)** | `0.37` | $(0.22, 0.52)$ | **$0.48$** | $+140^\circ$ | $x \in [0.50, 0.95]$, vertical center | $1.0$ | People Satellite parked at $(0.44, 0.50)$ |
| **Ch 3: Sub-beat 4 (Data/AI)** | `0.43` | $(0.22, 0.52)$ | **$0.48$** | $+190^\circ$ | $x \in [0.50, 0.95]$, vertical center | $1.0$ | Data/AI Satellite parked at $(0.44, 0.50)$ |
| **Ch 4: Packaged** | `0.51` | $(0.76, 0.58)$ | **$0.52$** | $-40^\circ$ | $x \in [0.06, 0.48]$, vertical center | $1.0$ | Ambient Keplerian orbit |
| **Ch 5: Why Us?** | `0.60` | $(0.80, 0.30)$ | **$0.34$** | $-10^\circ$ | Title $x \in [0.06, 0.50]$; 4 items $y \in [0.50, 0.84]$ | $0.7$ | Ambient Keplerian orbit |
| **Ch 6: Proof & Telemetry** | `0.69` | $(0.50, 0.22)$ | **$0.30$** | $0^\circ$ | Stats $x \in [0.06, 0.38]$, Quotes $x \in [0.44, 0.94]$ | $0.45$ | Ambient Keplerian orbit |
| **Ch 7: Our Clients** | `0.79` | $(0.50, 1.12)$ | **$0.95$** | $0^\circ$ | Verified 22+ Client Roster | $0.50$ | Ambient Keplerian orbit |
| **Ch 8: Partners & Accreditations** | `0.88` | $(0.86, 0.30)$ | **$0.30$** | $-10^\circ$ | SAP Gold, Oracle Partner, ISO 27001 | $0.60$ | Ambient Keplerian orbit |
| **Ch 9: Consultation CTA** | `0.96` | $(0.26, 0.54)$ | **$0.58$** | $0^\circ$ (Bookend) | $x \in [0.52, 0.94]$, vertical center | $1.0$ | All 4 satellites converge radially to core |
| **Footer Horizon Arc** | `footerProgress > 0` | $(0.50, 1.50)$ | **$1.50$** | $0^\circ$ | 12-Column Master IA | $0.80$ | Satellites converged into horizon glow |
| **Mobile ($< 768\text{px}$)** | All | $(0.50, 0.24)$ | **$0.34$** | As above | $y \in [0.44, 0.94]$ stacked below | $1.0$ | Orbital radius compressed by $0.75\times$ |

---

## 5. The 9 Contiguous Chapters, C2 Smooth Transitions & Kinetic Type

### 5.1 9-Chapter Continuous Partition & C2 Smoother
The entire homepage narrative is structured as a 9-chapter continuous spatial progression (`CHAPTER_SCREENS`), pulling client proof, partnerships, and consultation CTA directly onto the 3D stage before transitioning into the master footer:

```
SCROLL 0.00 ── 0.106 ── 0.205 ────── 0.467 ── 0.557 ── 0.639 ── 0.746 ── 0.836 ── 0.918 ── 1.000
          │       │       │             │       │       │       │       │       │       │
        Ch 1    Ch 2    Ch 3 (4 Subs)  Ch 4    Ch 5    Ch 6    Ch 7    Ch 8    Ch 9   Footer
       (Hero)  (About) (Capabilities) (Pack)  (WhyUs) (Proof) (Client) (Part)   (CTA)  (12-Col)
```

- **9 Chapter Boundaries (`CHAPTER_STARTS` derived from `CHAPTER_SCREENS`):**
  $$\text{Ch 1: } [0.000, 0.106) \quad \text{Ch 2: } [0.106, 0.205) \quad \text{Ch 3: } [0.205, 0.467)$$
  $$\text{Ch 4: } [0.467, 0.557) \quad \text{Ch 5: } [0.557, 0.639) \quad \text{Ch 6: } [0.639, 0.746)$$
  $$\text{Ch 7: } [0.746, 0.836) \quad \text{Ch 8: } [0.836, 0.918) \quad \text{Ch 9: } [0.918, 1.000]$$

- **$C^2$-Continuous Quintic Transition Smoother:**
  To guarantee mathematical smoothness and zero abrupt camera jerk across chapter boundaries, stage interpolation uses a quintic polynomial smoother $S(u)$ where $u = \text{clamp}\left(\frac{\text{scroll} - s_i}{s_{i+1} - s_i}, 0, 1\right)$:
  $$S(u) = 6u^5 - 15u^4 + 10u^3$$
  $$S'(u) = 30u^4 - 60u^3 + 30u^2 = 30u^2(u - 1)^2 \implies S'(0) = 0, \quad S'(1) = 0$$
  $$S''(u) = 120u^3 - 180u^2 + 60u = 60u(2u - 1)(u - 1) \implies S''(0) = 0, \quad S''(1) = 0$$
  This ensures both velocity and acceleration are strictly zero at every chapter transition boundary, guaranteeing physical realism and passing continuous derivative tolerance $\le 2\times 10^{-4}$.

- **Hold-and-Glide Window ($W = \frac{0.9}{12.2 \times 2} \approx 0.037$):**
  Around each boundary $B_k$, the stage holds firmly in the center region of a chapter before executing a smooth glide across $B_k \pm W$, preventing premature transition triggers during micro-scrolls.

- **Boundary Hysteresis Guard ($\pm 0.008$):** Eliminates boundary chatter during trackpad micro-movements.
- **Hero Exclusion Assertion:** Chapter 1 is strictly excluded from activating whenever $\text{scroll} > 0.106 + 0.008$.

### 5.2 Kinetic Type State Machine & Safe Area Constraints
Each chapter operates under a 4-state lifecycle state machine managing spatial transitions:
1. **`idle`:** Inactive, `opacity: 0`, `pointer-events: none`, `transform: translateY(24px) scale(0.98)`.
2. **`entering`:** Triggered upon scroll crossing boundary. Characters blur-up from `blur(10px) translateY(18px)` with staggered CSS transitions ($350\text{ms}$).
3. **`active`:** Full visibility, `opacity: 1`, `pointer-events: auto`, characters crisp at `blur(0px) transform: none`.
4. **`exiting`:** Smooth blur-fade collapse into background `blur(8px) translateY(-16px)` ($250\text{ms}$).

**Safe Area Grid Anchoring:**
- Header Scrim Height: `--hdr-h: 72px`.
- Inset Boundaries: `--safe-top: calc(var(--hdr-h) + 28px); --safe-bottom: 44px; --safe-x: clamp(24px, 4.2vw, 80px)`.
- Container Layout: `position: fixed; inset: var(--safe-top) var(--safe-x) var(--safe-bottom); display: grid; align-content: center;` — **strictly center-anchored, never bottom-anchored**.
- Runtime `--fit` Guard: Computes $\text{fit} = \min(1.0, \text{clientHeight} / \text{scrollHeight})$ on resize and chapter change, scaling typography dynamically ($\text{fit} \ge 0.72$ guaranteed across all viewports).

### 5.3 Word-Wrapped Fluid Typography System (`SplitTitle.tsx`)
Slide headings utilize viewport-aware fluid clamp scales driven by both viewport width and container query height (`cqh`), ensuring headlines never collide with header chrome or clip descenders:

```typescript
export type SplitTitleSize =
  | 'display-xl'
  | 'display-l'
  | 'display-m'
  | 'hero'
  | 'display'
  | 'h2'
  | 'compact'
  | 'h3';

const SIZE_STYLES: Record<SplitTitleSize, React.CSSProperties> = {
  'display-xl': {
    fontSize: 'clamp(2.75rem, min(6.4vw, 13cqh), 6.5rem)',
    lineHeight: '1.04',
    letterSpacing: '-0.02em',
    fontFamily: 'var(--font-display), "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    fontOpticalSizing: 'auto',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  'display-l': {
    fontSize: 'clamp(2.25rem, min(5.2vw, 10.5cqh), 5rem)',
    lineHeight: '1.04',
    letterSpacing: '-0.02em',
    fontFamily: 'var(--font-display), "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  'display-m': {
    fontSize: 'clamp(2rem, min(3.9vw, 8.5cqh), 3.75rem)',
    lineHeight: '1.04',
    letterSpacing: '-0.015em',
    fontFamily: 'var(--font-display), "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
    textWrap: 'balance',
    overflowWrap: 'normal',
    wordBreak: 'keep-all',
  },
  compact: {
    fontSize: 'clamp(1.65rem, min(3.0vw, 7cqh), 2.5rem)',
    lineHeight: '1.14',
    letterSpacing: '-0.015em',
    fontFamily: 'var(--font-display), "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
  },
  h3: {
    fontSize: 'clamp(1.25rem, min(2.0vw, 5.5cqh), 1.85rem)',
    lineHeight: '1.20',
    letterSpacing: '-0.01em',
    fontFamily: 'var(--font-display), "Plus Jakarta Sans", sans-serif',
    fontWeight: '800',
  },
};
```

**Word-Wrapped Character Integrity Architecture:**
To eliminate mid-word breaks, `SplitTitle.tsx` decomposes text into structured word tokens. Each word is enclosed within an `inline-block whitespace-nowrap` container, within which individual characters animate smoothly:
```tsx
<span className="word inline-block whitespace-nowrap mr-[0.28em]">
  {word.split('').map((char, charIdx) => (
    <span
      key={charIdx}
      className="char inline-block will-change-[transform,opacity,filter]"
      style={{
        transitionDelay: `${charIndex * 0.018}s`,
      }}
    >
      {char}
    </span>
  ))}
</span>
```

### 5.4 The 9 Editorial Chapter Specifications (`Slides.tsx`)

| Chapter # & ID | Scroll Range | Composition $(cx, cy, \varnothing)$ | Editorial Headline & Copy | Architecture & Layout | Key Interactive Elements |
|:---:|:---:|:---:|---|---|---|
| **Ch 1**<br>`#slide-ch1-hero-left` | `[0.000, 0.106)` | $(0.26, 0.54, 0.62)$ | **"Let’s do it Together"**<br>Display font: Plus Jakarta Sans 800.<br>Eyebrow: *"Enterprise Digital Transformation"* | 2-Zone Balanced Layout: Left planet, right editorial with soft radial scrim. $L_{95} \le 0.012$. | Dual CTAs (`/services`, `/contact-us`), trust badge row (SAP Gold, ISO 27001, Oracle). |
| **Ch 2**<br>`#slide-ch2-clean-core` | `[0.106, 0.205)` | $(0.74, 0.52, 0.56)$ | **"Hello, Welcome to INK IT SOLUTIONS"**<br>Heritage from 2014 founding in Melbourne. | Staggered 12-column open architectural composition with hairline dividers. | 12-milestone scrubber (2014–2026), stat pills, link to `/our-story`. |
| **Ch 3**<br>`#slide-ch3-capability-constellation` | `[0.205, 0.467)` | $(0.22, 0.52, 0.48)$ | **"Discover What We Do"**<br>4 Keplerian satellite families across enterprise cloud. | Subdivided into 4 equal sub-beats. Left planet with focused satellite at $(0.44, 0.50)$, right 2-col service list. | 4-family tab selector synched with 3D satellites, Prev/Next buttons, **25 real services**. |
| **Ch 4**<br>`#slide-ch4-transformation-engine` | `[0.467, 0.557)` | $(0.76, 0.58, 0.52)$ | **"PREMIUM PACKAGED SOLUTIONS"**<br>Two confirmed enterprise packages. | Open horizontal cards with fine hairlines; right planet, left editorial. | PeopleSoft Pre-built Tools & HR Imprint links (`/services/premium-packaged-solutions`). |
| **Ch 5**<br>`#slide-ch5-trusted-enterprise` | `[0.557, 0.639)` | $(0.80, 0.30, 0.34)$ | **"Why Choose Us?"**<br>Verbatim enterprise value drivers. | 4-column balanced architectural value grid. Top title, 4 horizontal cards ($y \in [0.50, 0.84]$). | Around the Clock Support, Swift Implementation, ROI Driven Strategy, Customer Driven Focus. |
| **Ch 6**<br>`#slide-ch6-verified-scale` | `[0.639, 0.746)` | $(0.50, 0.22, 0.30)$ | **"The Inside Scoop"**<br>Verified enterprise scale metrics and client testimonials. | Split 12-column synchronized grid: live count-up stats left, quote carousel right. | 300 Consultants, 30+ Packages, 45 POCs, 50+ Clients (`data-numeric`), **9 Testimonials**. |
| **Ch 7**<br>`#slide-ch7-clients-wall` | `[0.746, 0.836)` | $(0.50, 1.12, 0.95)$ | **"Our clients"**<br>Verified 22+ enterprise client roster across Australia & global markets. | Large horizon planet rising from bottom edge; 2 opposing drag-inertia marquees. | Dual opposing marquee rows (`CLIENTS_ROW_1` 60s, `CLIENTS_ROW_2` 72s), pause toggle, clickable testimonial links. |
| **Ch 8**<br>`#slide-ch8-partners-accreditations` | `[0.836, 0.918)` | $(0.86, 0.30, 0.30)$ | **"Partners & accreditations"**<br>Certified enterprise delivery standards. | Top-right planet; 4 flat columns separated by 1px hairlines (zero cards). | SAP Gold, Maturity Award 2025, Oracle Partner, ISO 27001 ISMS, live registry links, SAP PCoE milestone note. |
| **Ch 9**<br>`#slide-ch9-final-imprint` | `[0.918, 1.000]` | $(0.26, 0.54, 0.58)$ | **"Experience Premium and Personalised Consultations"** | Centered consultation portal; bookend with hero; 4 satellites converge radially to core. | Magnetic Contact CTA, satellite nudge on hover, email click-to-copy (`sales@inkitsolutions.com.au`) with `<Toast />`. |

### 5.5 The 25 Real Services in 4 Capability Families (`data/capabilityFamilies.ts`)
All services match the live site crawl (`https://inkitsolutions.com.au/services`), grouped under the design system's 4 Keplerian families:

#### 1. Customer Experience (Teal `#22A9A2`, $r=1.40$, $+28^\circ$) — 9 Services
- **SAP Commerce Cloud** (`/services/sap-commerce-cloud`): *One stop simplified eCommerce solution*
- **SAP Sales Cloud** (`/services/sap-sales-service-cloud`): *Modern sales automation for connected customer experiences*
- **SAP Service Cloud** (`/services/sap-sales-service-cloud`): *Deliver responsive service experiences across every channel*
- **SAP CPQ** (`/services/sap-cpq`): *Simplify complex quoting, pricing, approvals, and proposals*
- **SAP Customer Engagement Platform** (`/services/sap-customer-engagement`): *Unify customer interactions across sales, service, and experience*
- **SAP Customer Data Platform** (`/services/customer-data-platform`): *Connect customer data for trusted, personalised engagement*
- **SAP Order Management Services** (`/services/order-management-service`): *Streamline order capture, orchestration, fulfilment, and service*
- **SAP Enterprise Service Management** (`/services/sap-esm`): *Extend service management practices across the enterprise*
- **SAP Field Service Management** (`/services/sap-fsm`): *Simplify field work processes and service revenue*

#### 2. Core ERP & Platform (Amber `#FFB547`, $r=1.55$, $+38^\circ$) — 6 Services
- **SAP S/4HANA Cloud Public/Private** (`/services/sap-s-4-hana`): *Resource planning, integration, implementation, and migration*
- **SAP ECC** (`/services/sap-ecc`): *Optimise SAP ECC while planning a path to S/4HANA*
- **SAP BTP** (`/services/sap-btp-service`): *Build, integrate, and automate with SAP’s innovation platform*
- **SAP Cloud ALM** (`/services/sap-cloud-alm-service`): *Application lifecycle management for SAP implementations*
- **SAP Signavio** (`/services/sap-signavio`): *Process intelligence for transformation and improvement*
- **Oracle E-Business Suite** (`/services/oracle-services`): *Deliver business faster, better, and to high standards*

#### 3. People & Workforce (Cyan `#38BDF8`, $r=1.70$, $-30^\circ$) — 4 Services
- **SAP SuccessFactors HCM** (`/services/successfactors`): *Cloud human capital management for modern workforces*
- **Oracle PeopleSoft HCM & Campus** (`/services/peoplesoft`): *Dedicated PeopleSoft Centre of Excellence services*
- **HR Imprint** (`/services/sap-hr-imprint`): *Ink-built SAP qualified packaged solution for HR transformation*
- **SAP Fieldglass** (`/services/sap-fieldglass`): *Manage external workforce and services procurement*

#### 4. Data, AI & Supply Chain (Violet `#9B6BFF`, $r=1.82$, $+24^\circ$) — 6 Services
- **SAP Joule** (`/services/sap-joule-service`): *Enterprise AI copilot embedded across SAP solutions*
- **SAP Business AI for CX** (`/services/sap-business-ai-cx`): *Use SAP AI to improve customer experience workflows*
- **SAP Business Data Cloud** (`/services/sap-bdc`): *Unify SAP and third-party data for trusted analytics*
- **SAP Analytics Cloud** (`/services/sap-analytics-cloud`): *Plan, analyse, and act with connected enterprise insights*
- **SAP Ariba** (`/services/sap-ariba-service`): *Improve sourcing, procurement, and supplier collaboration*
- **SAP Integrated Business Planning** (`/services/sap-ibp`): *Connect supply chain planning across demand and supply*

### 5.6 9 Verbatim Testimonials (`data/testimonials.ts`)
1. **Bapcor:** *“We all work as one”* — Digital Transformation Head
2. **Renaissance Services:** *“Excellent”* — Chief People Officer
3. **Titan ICT:** *“Simple, Collaborative & Cost Effective”* — Sales Head
4. **Deakin University:** *“Highly skilled, tremendous support”* — Lead, HR System
5. **Discoverr.AI (BrangChain):** *“Helped us from day one”* — Chief Executive Officer
6. **Essity:** *“Practical excellence”* — CIO
7. **Electrolux:** *“Strong commitment”* — Technology Head
8. **Mitre10:** *“Expert guidance”* — Senior Vice President of Development and Innovation
9. **Zespri:** *“Professional team”* — Principal Client Delivery Manager

### 5.7 12 Verbatim Corporate Milestones (`data/milestones.ts`)
- **2014:** Founded in Melbourne, Australia
- **2015:** Expanded enterprise SAP consulting practice
- **2016:** Delivered first large-scale Australian higher education SAP program
- **2017:** Established global delivery operations in Hyderabad & Noida
- **2018:** Formed dedicated Oracle PeopleSoft & Campus Centre of Excellence
- **2019:** Attained SAP Gold Partner status
- **2020:** Launched 24/7 follow-the-sun global managed support model
- **2021:** Achieved ISO/IEC 27001:2022 ISMS Information Security certification
- **2022:** Released SAP-qualified packaged solution **HR Imprint**
- **2023:** Surpassed 250+ enterprise consultants across 5 global hubs; achieved SAP Direct Vendor & PCoE status
- **2024:** Expanded SAP BTP Innovation Lab & Clean Core advisory practice
- **2025/2026:** Awarded SAP Partner Maturity Index Award 2025; pioneering SAP Joule & Business AI implementations

---

## 6. Overlay UI, Intro Loader & Complete Interaction Layer

### 6.1 Global Site Header & Scrim System (`Header.tsx`)
- **Root Layout Mounting:** Mounted globally in `app/layout.tsx` (`z-index: 40`, `pointer-events: auto`), providing continuous presence across all pages.
- **Dynamic Condense Mode:** Transitions smoothly from 72px transparent header into a 60px condensed bar (`bg-[#050B17]/92` with bottom border and shadow) whenever scrolled $>80\text{px}$ or past Ch1 on the homepage.
- **Header Scrim Gradient:** Fixed 120px linear gradient `linear-gradient(to bottom, rgba(5,11,23,.88), rgba(5,11,23,0))` paired with a matching gradient-masked backdrop blur (`backdrop-filter: blur(10px)`). Prevents text collisions when celestial bodies or satellites pass behind the navigation bar.
- **Nav Items & Active Route Tracking:**
  - **Services:** Links to `/services` (active on `/services` and `/services/*`).
  - **Products:** Links to `/products` (active on `/products`, `/products/chatink`, `/products/sapblox`).
  - **Case Studies:** Links to `/case-study` (active on `/case-study` and `/case-study/*`).
  - **Our story:** Links to `/our-story` (active on `/our-story` and `/about-us`).
  - **Media:** Links to `/blog` (active on `/blog` and `/blog/*`).
  - **CoE:** Links to `/gcc` (active on `/gcc`).
- **Interactive Controls:** Command Palette launcher button (`⌘K` / `Ctrl+K`), SAP Gold Partner badge, Careers link, and magnetic Contact CTA (max 6px pull radius).
- **Accessible Mobile Drawer (WCAG 2.2 AA):**
  - Modal dialog with `role="dialog"`, `aria-modal="true"`.
  - Strict keyboard focus trap (Tab / Shift+Tab cycling).
  - ESC key dismissal with focus return to hamburger trigger.

### 6.2 Cinematic Intro Loader Specification (`CinematicIntro.tsx`, `IntroController.tsx`)
A deterministic, server-integrated 4-phase loading sequence designed to introduce the 16-ridge biometric mark while assets warm up:

```
PHASE 1 (0–1200ms)        PHASE 2 (1200–2400ms)     PHASE 3 (2400–3200ms)     PHASE 4 (3200–4400ms)
┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐  ┌──────────────────────┐
│ Ridge Tracing        │  │ Biometric Ignition   │  │ Typographic Identity │  │ Radial Iris Reveal   │
│ • Pure black #000    │─►│ • 16 ridges complete │─►│ • Official White Logo│─►│ • clip-path circle   │
│ • Paths 00–15 draw   │  │ • Emissive pulse wave│  │ • "Imprint future"   │  │ • Centers on planet  │
│ • Progress counter % │  │ • Gradient fill      │  │ • Blur-to-focus      │  │ • Stage interactive │
└──────────────────────┘  └──────────────────────┘  └──────────────────────┘  └──────────────────────┘
```

- **Duration Contract:** Guaranteed duration $\ge 2500$ms and $\le 6500$ms (Measured: **$4400\text{ms}$**).
- **Server Integration & Zero CLS:** Rendered directly in server HTML (`app/layout.tsx`) via `<IntroController />`. Eliminates unstyled content flashing and layout shifts (**$\text{CLS} = 0.0000$**). Uses `useSyncExternalStore` for clean client hydration and cleanly unmounts from the DOM upon sequence completion.
- **Biometric Path Tracing:** Directly parses the 16 authentic ridge paths (`ridge-00` through `ridge-15`) from `/public/brand/ink-fingerprint-mark.svg`. Ridges stroke-draw progressively with 1.5px `#22A9A2` lines before igniting into a volumetric teal fill. Front-on SSIM cross-correlates against official SVG mark with **$\text{SSIM} \ge 0.98$ (measured 0.9803)**.
- **Radial Iris Reveal:** Exits via dynamic CSS circular clip-path:
  ```css
  clip-path: circle(0% at 26% 54%);
  ```
  The iris collapses precisely toward the 3D planet core's screen coordinates $(0.26, 0.54)$, seamlessly handing off the 2D biometric mark to the 3D rotating planet.
- **Accessibility & Focus Guard:** Sets background `<main id="main-content">` to `inert` and `aria-hidden="true"` during the sequence, trapping keyboard focus within the loader.
- **Bypass Gates & Failsafe:** Instantly bypassed when `prefers-reduced-motion` is active ($1799\text{ms}$ static fallback), when running automated tests (`?intro=0`, `SCREENSHOT=1`), or on intra-site client navigation. A 7.5s failsafe timer ensures navigation chrome is unconditionally released.

### 6.3 9-Dash Stories Progress Rail (`StoriesProgress.tsx`)
- Fixed vertically on the right margin (`z-index: 10`, `top: 50% -translate-y-1/2`).
- Displays 9 interactive story dashes corresponding to Chapters 1–9 (`CHAPTER_RAIL_NAMES`: Start, Welcome, What we do, Packaged solutions, Why choose us, Proof, Clients, Partners, Contact).
- Active dash highlights with `--teal-core` (`#22A9A2`) and expands to $5\text{px}$ width with `aria-current="step"`. Inner fill scales smoothly with chapter scroll progress (`scaleY(fillFraction)`).
- Clicking any dash executes smooth programmatic scrolling to the exact chapter start position.
- Interactive tooltip in Inter 12px displays the chapter name on hover or keyboard focus.

### 6.4 Dual-Ring Custom Cursor (`Cursor.tsx`, `CustomCursor.tsx`)
- **Inner Dot:** 6px solid `#ffffff`, snaps immediately to pointer coordinates (`z-index: 9999`).
- **Outer Ring:** 40px diameter, `1.5px solid rgba(255, 255, 255, 0.70)`, follows pointer with inertial lerp $0.20/\text{frame}$ (`z-index: 9998`).
- **Interactive States:** Over links, buttons, and 3D hit targets (`data-cursor="EXPLORE"`, `data-cursor="VIEW"`, `data-cursor="OPEN"`, `data-cursor="DRAG"`), outer ring expands to 64px, gains a subtle teal fill `rgba(34, 169, 162, 0.12)`, and renders an uppercase micro-label in Inter 12px.
- **Suppression:** Automatically suppressed on touch devices (`@media (pointer: coarse)`) and under reduced motion preferences.

### 6.5 Complete Interaction Layer Map

| Interaction Target | Gesture / Input | Visual & Spatial Feedback | WAI-ARIA & Accessibility |
|---|---|---|---|
| **Global Chapter Navigation** | Numeric keys `1`–`9` | Instant smooth-scroll to chapter target | Polite live region announces *"Chapter X: [Title]"* |
| **Step Navigation** | Arrow Up/Down, PageUp/Down | Advances or retreats one chapter | Visual focus ring and live region update |
| **Command Palette** | `⌘K` / `Ctrl+K` or Header Search button | Opens modal palette with backdrop blur | `role="dialog"`, `aria-modal="true"`, focus trapped |
| **Command Palette Search** | Typing query in search field | Real-time fuzzy filtering of 9 chapters & 25 services | Up/Down arrow selection, `Enter` to navigate, `Esc` closes |
| **3D Planet Drag** | Click + Drag on `#webgl` | Rotates planet with mouse delta; inertia damping $0.92$ | Springs back to chapter preset orientation after 1.2s idle |
| **3D Planet Click Ripple** | Click without drag on `#webgl` | Triggers volumetric radial pulse wave along ridges | Emissive pulse amp spikes to 2.4, decaying over 800ms |
| **Capability Satellites** | Click on 3D satellite | Raycaster triggers smooth-scroll to Chapter 3 sub-beat | Accessible DOM focus proxies with `aria-label` |
| **Capability Family Tabs** | Click or Left/Right Arrow | Swaps active capability family, updates service list | `role="tablist"`, `aria-selected="true"`, synched with 3D |
| **Capability Prev/Next** | Click Prev / Next buttons | Advances or retreats capability family | Disabled state at boundaries, aria-controls binding |
| **Milestone Year Scrubber (Ch 2)**| Drag slider or Left/Right Arrow | Scrubs 12 corporate milestones (2014–2026) | `role="slider"`, `aria-valuenow`, `aria-valuetext` |
| **Testimonial Carousel (Ch 6)** | Click client logos or Prev/Next | Displays verbatim quote from 9 enterprise clients | Auto-advance 7s, pauses on pointer hover or focus |
| **Client Logo Marquee (Ch 7)** | Drag marquee horizontally | 2 opposing rows move with drag delta & inertia | Pause/Resume toggle button (WCAG 2.2 AA) |
| **Contact Email Copy (Ch 9)** | Click on email link | Copies `sales@inkitsolutions.com.au` to clipboard | Triggers `<Toast />` notification: *"Copied to clipboard"* |

---

## 7. Enterprise Credibility & Accreditation Architecture

Enterprise validation assets are integrated into Chapter 7 and Chapter 8 of the continuous 3D stage (`Slides.tsx`), backed by modular components (`ClientLogoShowcase.tsx` and `PartnershipShowcase.tsx`):

### 7.1 Client Portfolio Architecture (`data/clients.ts`)
- **Verified Enterprise Portfolio:** Displays 22+ enterprise client logos verified through real client engagements and official assets (Deakin University, Electrolux Group, Essity, Titan ICT, Deloitte, Hitachi, Fujitsu, NTT DATA, McCormick, Sun Pharma, Dulux, Spotlight Retail Group, Timberlink, Winslow Constructors, Ninja Van, Smart Dubai, Adelaide City Council, Hirslanden, Pathtech, Freighter / MaxiTRANS, Discoverr.AI, Bapcor, Renaissance Services, Mitre 10, Zespri).
- **Dual Opposing Marquees in Chapter 7:**
  - `CLIENTS_ROW_1` (12 clients, loops left at 60s cycle).
  - `CLIENTS_ROW_2` (13 clients, loops right at 72s cycle).
  - Drag inertia enables horizontal scrubbing.
  - Interactive client buttons trigger smooth jump to Chapter 6 with that client's testimonial selected.
  - Single accessible Pause/Resume motion toggle button (WCAG 2.2 AA).

### 7.2 Partnerships & Accreditations Architecture (`data/accreditations.ts`, `data/partners.ts`)
A dedicated 4-column architectural trust showcase validating Ink IT's enterprise standing:
1. **SAP Gold Partner:** Verified SAP PartnerFinder Profile ID `0001722919`. Gold Partner since 2021.
2. **SAP Partner Maturity Index Award 2025:** Winner 2025 for delivery maturity and clean-core architecture.
3. **Oracle Partner CoE:** Oracle Partner since 2020. Dedicated PeopleSoft HCM, Campus Solutions, and STP2 Center of Excellence.
4. **ISO/IEC 27001 Certified ISMS:** Independently audited Information Security Management System via Sustainable Certification registry.
5. **Vendor Milestone Note:** SAP PCoE Partner & SAP Direct Vendor Status (achieved 2023), linking to `/our-story`.

---

## 8. Complete Master IA Enterprise Footer Architecture (`Footer.tsx`)

Mounted in normal document flow at the base of the page, the enterprise footer provides crawlable site navigation, operational compliance, and spatial continuity with the 3D canvas stage:

### 8.1 12-Column Master IA & Container Alignment
- **Container Alignment:** Aligned to the site-wide `--safe-x` container boundary (`clamp(24px, 4.2vw, 80px)`), matching slide headings within $\pm 1\text{px}$.
- **Top Closing Band:** 
  - Left: Headline "Imprint your future" (`SplitTitle` display-l size) and description: *"We are a global IT consulting company that specialises in cutting-edge cloud and enterprise applications with a primary focus on SAP solutions."* with "Get in touch" CTA button.
  - Right: Newsletter subscription form with client-side regex, bot honeypot protection, server-side sliding-window rate limiting (5 req/15min via `/api/newsletter`), and duplicate email detection returning HTTP 409.
- **Credentials Row (Single, Flat Row — Zero Cards):**
  - SAP Gold Partner (verified SVG/PNG link to SAP PartnerFinder).
  - Oracle Partner PeopleSoft CoE (internal link).
  - ISO/IEC 27001 Certified ISMS (external link to Sustainable Certification registry).
  - Categorical descriptor: "Global Enterprise Applications & Cloud Systems Integration". No unverified claims or fake metrics.

### 8.2 4 Master Link Columns
1. **Column 1: Services (6 Columns):**
   - Direct link to `/services` and `/services/premium-packaged-solutions`.
   - 25 services across 4 capability families displayed in 2 sub-columns on desktop.
   - Collapsible mobile accordion with accessible `aria-expanded` toggle ("View all 25" / "Collapse").
2. **Column 2: Company (2 Columns):**
   - Verified internal routes: Our story (`/our-story`), Media & Awards (`/blog`), Global Competence Center (`/gcc`), Careers (`https://careers.inkitsolutions.com.au`), Contact Us (`/contact-us`), Products (`/products`), Case Studies (`/case-study`).
3. **Column 3: Contact & Global Presence (3 Columns):**
   - Melbourne HQ (`Level 3, 480 Collins St, Melbourne VIC 3000`).
   - 6 active office hubs from `data/offices.ts` (Melbourne, Sydney, Adelaide, Auckland, Singapore, Noida/Hyderabad).
   - Click-to-copy telephone (`+61 423 29 7917`) and email (`sales@inkitsolutions.com.au`) with instant toast feedback.
4. **Column 4: Follow (1 Column):**
   - 4 centered $44\times 44\text{px}$ icon buttons (LinkedIn, Instagram, YouTube, Facebook) with verified profile links and cursor hover cues.

### 8.3 Bottom Bar & Stage Horizon Arc Integration
- **Bottom Bar:** Dynamic copyright (2026), Privacy Policy (`/privacy-policy`), Terms & Conditions (`/terms-and-conditions`), and "Back to top" smooth scroll button.
- **3D Horizon Arc Integration:**
  - As scroll transitions into the footer, `ScrollDirector` computes `footerProgress` ($0.0 \to 1.0$).
  - `getInterpolatedStage` smoothly tweens the 3D planet into `FOOTER_STAGE_CONFIG`:
    $$cx = 0.50, \quad cy = 1.50, \quad \varnothing = 1.50, \quad \text{dim} = 0.80, \quad \text{convergeSatellites} = \text{true}$$
  - The planet rises as a massive, glowing teal-rimmed celestial horizon directly behind the closing band, unifying the 3D narrative into the page footer.

---

## 9. Biometric Page Transitions & Unboxed Subpage Architecture

### 9.1 Biometric Page Transition System (`TransitionProvider.tsx`)
Intra-site client transitions execute a synchronized biometric sequence designed to maintain aesthetic continuity between routes:
- **`covering` Phase (0–260ms):**
  - Deep black curtain fade-in (`opacity: 1`).
  - Volumetric radial glow bloom (`scale: 1.15`, `opacity: 0.75`).
  - 16-ridge fingerprint mark emergence with staggered `#65DCD0` ignition along all 16 ridges.
  - Brand lockup reveal (`/brand/logo-white.svg` + *"Enterprise Cloud Precision · Imprint Your Future"*).
  - Geist Mono telemetry counter with `data-numeric` interpolating from 0% to 100%.
- **`covered` Phase:**
  - Next.js route navigation settles cleanly behind the full-coverage curtain.
- **`uncovering` Phase (260–600ms):**
  - Circular clip-path iris reveal expanding outwards (`circle(150% at 50% 50%)`).
  - Content fades in crisply with zero unstyled flashes or layout shifting.

### 9.2 Subpage UI Architecture & Unboxed Editorial System
All secondary and deep routes have been systematically elevated from heavy, boxy glass card enclosures to an open, airy, high-contrast **Unboxed Editorial Architecture**:

1. **Standardized Page Envelope & Spacing:**
   - Container layout: `relative min-h-screen pt-28 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 sm:space-y-16 bg-transparent text-[#F4F7FA]`.
   - Subtle atmospheric depth: `<AtmosphericBackground variant="subtle" />` mounted behind all subpage content.
2. **Editorial Header & Typographic Hierarchy:**
   - Semantic `<Eyebrow variant="dark" icon={<LucideIcon className="w-3.5 h-3.5 text-[#22A9A2]" />}>` with brand teal icon accents.
   - Display H1: `text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight`.
   - Readable body intro: `text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto`.
3. **Compact Divide-X / Border-Y Stats Strips:**
   - Standardized architectural stats ribbon across `/about-us`, `/gcc`, etc.:
     ```tsx
     <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 border-y border-white/10 py-6 sm:py-7 relative z-10 text-center">
       {stats.map((s) => (
         <div key={s.label} className="py-4 md:py-0 px-4 space-y-1">
           <span className="text-3xl sm:text-4xl font-extrabold text-[#54F0E4] block tracking-tight font-mono">
             {s.value}
           </span>
           <span className="text-xs sm:text-sm text-slate-300 block font-medium">
             {s.label}
           </span>
         </div>
       ))}
     </div>
     ```
4. **Single-Surface Policy & Elimination of Nested Cards:**
   - Strict adherence to `[data-surface] [data-surface] === 0`: heavy dark card shells (`bg-black/75`, `backdrop-blur-2xl`) have been replaced with razor borders (`border-white/10`), open architectural negative space, and light surface washes (`bg-white/[0.015]` to `bg-white/[0.03]`).
5. **Unified Filter & Tab Controls:**
   - Compact horizontal pill tabs (`px-3 py-1.5 rounded-lg text-xs font-medium`, active `bg-[#22A9A2] text-[#050B17] font-semibold`) paired with sleek industry dropdowns and search inputs (`bg-white/[0.02] border border-white/10`).
6. **Key Route Specifications:**
   - **`/services` & `/services/[slug]`:** Unified category filter tabs, industry sector selector, and 25 service cards with `ArrowRight` hover transitions; integration with `IndustriesExplorer` and unboxed `ConsultationSection`.
   - **`/products` (ChatInk & SAPBlox):** High-contrast dual product showcase for **ChatInk** (SuccessFactors conversational AI) and **SAPBlox**, unboxed architecture with capability badges and direct deep-dives.
   - **`/gcc` (Global Competency Center):** Delivery model spanning Australia, Malaysia, and India; divide-x stats strip, open dual flagship programs (Young Talent Program & Enterprise Leadership Pathway), curriculum tracks, leadership quotes, and streamlined application form.
   - **`/about-us` / `/our-story`:** Corporate history, Melbourne heritage, divide-x stats strip, open philosophy section, and `MilestoneTimeline` hairline pipeline.
   - **`/contact-us`:** Clean two-column layout with `GlobalOfficesMap` (real-time Australian timezone indicator, click-to-copy phone/email, Google Maps links) and `ContactForm`.
   - **Legal Pages (`/privacy-policy`, `/terms-and-conditions`):** Clean editorial reading flow with top hairline divider, eliminating heavy modal-like card containers.

---

## 10. Color System & Design Tokens

Design tokens are declared in `app/globals.css` and mapped to Tailwind CSS utilities:

### 10.1 Master Palette
| Token Variable | Hex / Value | Architectural Role |
|---|---|---|
| `--space-midnight` | `#050B17` | Global void base, body background floor |
| `--space-navy` | `#081426` | Deep atmospheric navy, radial horizon backdrop |
| `--space-surface` | `#0B1928` | Elevated card background (80% backdrop blur) |
| `--space-surface-sub` | `#102432` | Secondary surface, nested telemetry containers |
| `--teal-core` / `--ink-teal-500` | `#22A9A2` | Primary brand teal, extruded 3D ridges, focus outlines |
| `--teal-bright` | `#21C9BE` | Bright cyan-teal, progress dash fills, active tags |
| `--teal-glow` | `#65DCD0` | Illuminated soft teal, volumetric particle highlights, stat counters |
| `--text-primary` | `#F4F7FA` | Primary display headings (15.8:1 contrast on `#050B17`) |
| `--text-secondary` | `#CBD5E1` | Secondary body text and slide descriptions (11.2:1 contrast) |
| `--text-muted` | `#8797AA` | Muted metadata and technical telemetry labels |
| `--border-subtle` | `rgba(148, 190, 205, 0.12)` | Hairline container borders, grid lines |
| `--border-accent` | `rgba(45, 205, 193, 0.22)` | Interactive element hover borders |

---

## 11. Typography & Layout Rules

1. **Absolute 12px Sizing Floor:** No text element renders below `12px` (`0.75rem`).
2. **Strict Monospace Data Diet:** Monospace (`Geist Mono`, `font-mono`) is strictly restricted to verified operational telemetry (e.g. `300`, `30+`, `45`, `50+`, `2014`, `100%`), coordinates, and technical indices. Never applied to headings, nav, eyebrows, or body prose.
3. **No Nested Cards (Single-Surface Rule):** No card may contain another card (`[data-surface] [data-surface] === 0`). Nested groups must use flat background tints, airy negative space, or hairline dividing rules (`border-white/10`).
4. **Subtle Surface Washes:** Container surfaces must use low-opacity washes (`bg-white/[0.015]` to `bg-white/[0.04]`) with hairline borders (`border-white/10`), never opaque black slabs.
5. **Standardized Divide-X / Border-Y Patterns:** Grouped statistics and indicators must use open border dividers (`divide-white/10 border-white/10`) rather than individual floating boxed cards.
6. **Smart Punctuation:** All typography enforces smart typographic quotes and apostrophes (`’`, `“`, `”`).
7. **Fluid Heading Disciplines:** Headings must adhere to `SplitTitle` fluid clamp scales (`display-xl`, `display-l`, `display-m`, `compact`) to prevent layout shifting or visual competition with 3D WebGL assets.

---

## 12. Accessibility (WCAG 2.2 AA) & Fallback Engine

### 12.1 Accessible Reduced-Motion Engine (`ExperienceFallback.tsx`)
When `prefers-reduced-motion: reduce` is detected or WebGL context is unavailable:
- The 1320vh scroll container and WebGL canvas are **completely bypassed**.
- The page renders a semantic, standard-scrolling document containing all 9 chapters in normal stacked order.
- Chapter 1 mounts `HeroOrbitFallback.tsx`: an authentic static SVG planet with identical visual footprint, ensuring **Cumulative Layout Shift = 0.000 (CLS 0)**.
- Custom cursor is suppressed, returning the native system pointer.
- All 9 client testimonials, 22 enterprise client logos, and 25 capability services render as accessible DOM elements.

### 12.2 Keyboard Navigation & Focus Rings
- High-contrast skip link (`href="#main-content"`).
- Visible 2px `#22A9A2` focus rings with 2px offset on all interactive buttons, links, and form fields.
- Modal dialogs (such as the mobile navigation drawer and Command Palette) implement strict keyboard focus traps (Tab/Shift-Tab cycling) and ESC key listeners.

---

## 13. Complete Component & Directory Map

```
app/
├── globals.css                # Master tokens, safe areas, scrollbar hide, blur-up .char transitions
├── layout.tsx                 # Root layout, Plus Jakarta Sans + Inter + Geist Mono, <IntroController />, <Header />
├── page.tsx                   # Master homepage mounting <ExperienceRoot />
├── api/newsletter/route.ts    # Rate-limited newsletter subscription API with honeypot & duplicate handling
├── about-us/page.tsx          # Our Story & Company History (Unboxed editorial layout)
├── our-story/page.tsx         # Verified Our Story route
├── products/                  # Enterprise product directory (ChatInk, SAPBlox)
│   ├── page.tsx               # Products catalog overview
│   ├── chatink/page.tsx       # ChatInk conversational AI specification
│   └── sapblox/page.tsx       # SAPBlox modular enterprise solution
├── case-study/                # Enterprise case study directory and [slug] dynamic routes
│   ├── page.tsx               # Case studies index
│   └── [slug]/page.tsx        # Dynamic case study detail page
├── services/                  # Services listing and dynamic detail routes (/services/[slug])
│   ├── page.tsx               # 25-service catalog with filter tabs & search
│   └── [slug]/page.tsx        # Dynamic service detail specification
├── contact-us/page.tsx        # Contact page with verified global delivery centers & map
├── gcc/page.tsx               # Global Competence Center delivery model (Australia, Malaysia, India)
├── blog/                      # Media, awards, articles, and [slug] dynamic routes
│   ├── page.tsx               # Media & news article index
│   └── [slug]/page.tsx        # Dynamic article reader
├── privacy-policy/page.tsx    # Privacy policy compliance document (Clean editorial flow)
└── terms-and-conditions/page.tsx # Terms of business compliance document (Clean editorial flow)
components/
├── CommandPalette.tsx         # Quick navigation and search palette (⌘K / Ctrl+K)
├── ConsultationSection.tsx    # Unboxed consultation section with 3D CtaConvergence & brand blobs
├── ContactForm.tsx            # Streamlined consultation request form with validation
├── Footer.tsx                 # Complete 12-column crawlable enterprise footer with horizon arc
├── GlobalOfficesMap.tsx       # Interactive delivery centers map with timezone status & deep links
├── IndustriesExplorer.tsx     # Industry sector browser with interactive domain cards
├── LiquidRippleCanvas.tsx     # 2D canvas ripple backdrop for interactive hero sections
├── MilestoneTimeline.tsx      # Hairline milestone pipeline (2014–2026) with year scrubber
├── Navbar.tsx                 # Standalone navigation bar component
├── PageTransition.tsx         # Page transition wrapper
├── ScrollProgress.tsx         # Top horizontal scroll progress bar
├── SmoothScroll.tsx           # Lenis smooth-scroll provider for inner routes
components/brand/
├── AtmosphericBackground.tsx  # Radial ambient backdrop mesh with subtle/prominent variants
├── Blob.tsx                   # Organic brand blob artwork with SVG path morphology
├── ClientLogoShowcase.tsx     # 22+ verified enterprise client logos 4-sector slide deck
├── Eyebrow.tsx                # Semantic eyebrow pill with dark/light variants and icon slot
├── FingerprintMark.tsx        # 16-ridge SVG fingerprint mark with path definitions
├── FingerprintRidgeArt.tsx    # Biometric ridge decorative background artwork
├── HeroOrbitFallback.tsx      # Authentic static SVG planet fallback for reduced motion
├── PartnershipShowcase.tsx    # SAP Gold, Maturity Award, Oracle CoE, ISO 27001 showcase
├── PremiumCard.tsx            # Surface card container with hover sheen
├── SectionHeading.tsx         # Section title and eyebrow typographic lockup
├── SpatialDivider.tsx         # Spatial hairline divider with brand accent dot
├── WaveDivider.tsx            # Organic wave section transition divider
└── index.ts                   # Brand module barrel exports
components/experience/
├── CameraController.tsx      # Fixed (0,0,7) FOV 38 camera with pointer parallax
├── CinematicContainer.tsx    # Fixed z=10 layer holding Slides, StoriesProgress, Satellite proxies, Toast
├── CinematicIntro.tsx        # 4-phase deterministic SVG ridge intro (>= 2500ms)
├── Cursor.tsx                 # Dual-ring custom cursor with micro-labels
├── ExperienceCanvas.tsx       # Single fixed <Canvas id="webgl"> with Deep Space & planet
├── ExperienceFallback.tsx     # Accessible static fallback for reduced-motion / no-WebGL
├── ExperienceLifecycle.ts     # Deterministic experience lifecycle state machine
├── ExperienceRoot.tsx         # Client orchestrator with 1320vh physical scroll container
├── GridOverlay.tsx            # 70px rule, 5 vertical hairlines with GPU translate3d drifting dots
├── Header.tsx                 # Global navigation, 120px scrim, condensed mode, 6 nav links, WCAG drawer
├── IntroController.tsx        # Server-rendered useSyncExternalStore intro lifecycle controller with 7.5s failsafe
├── Motes.tsx                  # 450 deterministic additive light motes with scroll turbulence
├── Planet.tsx                 # Volumetric 16-ridge sculpted fingerprint core with contour glow aura
├── Satellites.tsx             # 4 inclined Keplerian capability satellites with glyphs & point lights
├── SceneRoot.tsx              # Top-level 3D group mapped to screen-space stage coordinates
├── ScrollDirector.ts          # 0.025 inertia scroll engine & 9-chapter contiguous range state machine
├── Slides.tsx                 # 9 chapter slides with synchronized capability tabs, marquees, partnerships, quotes
├── SplitTitle.tsx             # Word-wrapped fluid clamp per-character blur-up headings
├── StoriesProgress.tsx        # 9-dash vertical progress indicator with step navigation
├── Toast.tsx                  # Accessible clipboard copy toast notification
├── stage.ts                   # Authoritative screen-space coordinate table (desktop & mobile)
└── index.ts                   # Experience module barrel exports
components/experience/space/
├── Asteroids.tsx              # 36 instanced basalt rocks across 6 variants & dual-tail comets
├── bake.ts                    # Static fallback texture baker for Tier 0 and reduced motion
├── blueNoise.ts               # Blue noise sampling table for raymarching dither
├── Constellations.tsx         # Reactive data-driven asterisms (Milestones, Capabilities, Testimonials)
├── DeepSpace.tsx              # Root deep space orchestrator managing layers L0–L4
├── GalaxyHaze.tsx             # Layer L0 procedural logarithmic 2-arm spiral galaxy & dust rift
├── gpuTimer.ts                # Precision GPU pass timing via EXT_disjoint_timer_query_webgl2
├── idleLife.ts                # Idle life triggers (slow comets, nebula breathing pulse)
├── NearField.tsx              # Layer L5 camera-facing dust ribbons and foreground asteroids
├── NebulaVolume.tsx           # Half-float volumetric nebula raymarching with temporal accumulation
├── noise3d.ts                 # GPU-accelerated 64³ Perlin-Worley RGBA8 3D texture generator
├── Noise3DDebug.tsx           # 3D noise volume slice debugger
├── quality.ts                 # 4-level quality tier ladder (Tiers 3/2/1/0) & auto-step-down
├── SpaceController.tsx        # Background space controller subscribing to stage zones
├── spaceZones.ts              # Authoritative per-chapter parameter table for deep space
├── Stars.tsx                  # 3-layer parallax star field (5,900 stars) with shader twinkle
└── timingVerification.ts      # Mathematical verification of planet vs background progress
components/motion/
├── BlobPortal.tsx             # Morphing blob portal container
├── CustomCursor.tsx           # Dynamic custom cursor with lerp tracking
├── InkButton.tsx              # Magnetic ripple button with hover bloom
├── InkWipe.tsx                # Biometric circular iris wipe transition
├── MaskLines.tsx              # Staggered line-mask headline reveal
├── Scene.tsx                  # Motion scene container
├── SceneContext.tsx           # 3D scene activation and ambient state provider
└── index.ts                   # Motion module barrel exports
components/three/
├── CanvasFrameClear.tsx       # Frame clear utility for R3F
├── CtaConvergence.tsx         # 3D fingerprint convergence mark for consultation CTAs
├── heroOrbitData.ts           # Orbital trajectory parameters
├── progressRefs.ts            # Mutable scroll progress references for 60fps loops
├── SafeHtml.tsx               # Drei Html wrapper with SSR guards
├── SceneCanvas.tsx            # Persistent shared canvas wrapper
├── SceneCanvasRoot.tsx        # Persistent background canvas coordinator
└── sceneVisibility.ts         # Viewport intersection observer for 3D scenes
components/transition/
├── IntroController.tsx        # Transition lifecycle intro controller
├── TransitionContext.tsx      # Page transition state context and types
├── TransitionProgress.tsx     # Biometric progress counter for transitions
├── TransitionProvider.tsx     # Biometric page transition coordinator
├── usePageTransition.ts       # Hook for programmatic transition triggers
└── index.ts                   # Transition module barrel exports
data/
├── live/                      # Raw JSON content manifests scraped from live website
├── accreditations.ts          # Verified enterprise credentials, badges, and registry URLs
├── capabilityFamilies.ts      # 4 capability satellite families and 25 verified services
├── clients.ts                 # 22+ verified enterprise clients with logo assets, sectors & quotes
├── company.ts                 # Verified corporate telemetry, facts, trust signals, and badges
├── constellations.ts          # Data-driven constellation graph topologies for milestones, services, testimonials
├── gcc.ts                     # Global Competence Center statistics, programs, and pathways
├── milestones.ts              # 12 verbatim corporate milestones (2014–2026)
├── offices.ts                 # Headquarters, regional, global, nearshore & offshore centers
├── partners.ts                # Verified credentials (SAP Gold, Oracle CoE, ISO 27001, Awards)
├── products.ts                # Verified product specifications (ChatInk, SAPBlox)
├── services.ts                # Full 25-service content database
└── testimonials.ts            # 9 verified enterprise client testimonials
scripts/
├── scrape-live.ts             # Programmatic crawler & TypeScript truth layer generator
├── perf-space.ts              # Production Playwright benchmark runner for deep space
└── qa-phase7.ts               # Tier Ladder screenshot and look-gate verification harness
qa/
├── gate-1.spec.ts             # Gate 1: Navbar persistence across all routes & data-chrome contract
├── gate-2.spec.ts             # Gate 2: Intro mark purity, SSIM >= 0.98, 16 ridges, zero fake labels
├── gate-3.spec.ts             # Gate 3: Mathematical C2 continuity (delta <= 2e-4), hold-and-glide
├── gate-4.spec.ts             # Gate 4 & 5: 9-chapter sweep, descenders, zero nested cards, footer IA
├── gate-a.spec.ts             # Gate A: Contiguous chapter partition, safe areas, layout
├── gate-b.spec.ts             # Gate B: Typography, kinetic type state machine, word integrity
├── gate-c.spec.ts             # Gate C: 3D scene legibility, NCC >= 0.55, C6 hero lock, luminance
├── gate-d.spec.ts             # Gate D: Intro loader contract (>= 2500ms), CLS = 0, focus trap
├── gate-e.spec.ts             # Gate E: Interaction layer, keyboard 1-9, scrubber, satellite click
├── gate-f.spec.ts             # Gate F: Multi-viewport regression, P99 scroll <= 50ms, 21 screens
├── motion-health.spec.ts      # 4-point immersion contract verification
├── content-audit.spec.ts      # DOM content truth auditor against live crawl
└── no-mascot.spec.ts          # Permanent banned mascot and character grep audit
```

---

## 14. Quality Gates & Release Verification

A release or feature milestone is defined as **Production Ready** only when all automated quality gates and foundational guardrails are 100% green:

### 14.1 Architectural Quality Gates (Gates 1–5)
| Gate | Focus Area | Automated Suite | Target Thresholds & Pass Criteria |
|:---:|---|---|---|
| **Gate 1** | **Navbar Persistence & Chrome Ready** | `qa/gate-1.spec.ts` | Header persistence on `/` across all scroll positions ($0, 0.3, 0.6, 1.0$) and across all inner routes (`/services`, `/blog`, `/our-story`, `/gcc`, `/contact-us`, `/privacy-policy`). Failsafe recovery $\le 7.5\text{s}$ even under forced intro error. Multi-viewport verification across all 6 canonical viewports. |
| **Gate 2** | **Intro Logo Clean & Brand Purity** | `qa/gate-2.spec.ts` | Front-on SSIM cross-correlation against official brand SVG mark $\text{SSIM} \ge 0.98$ (Measured: **$0.9803$**). Exactly 16 authentic vector ridges. Absolute absence of unverified slogans ("100% Clean Core", "0s latency", fake hub counts) or mascots. |
| **Gate 3** | **C2 Stage Continuity & Performance** | `qa/gate-3.spec.ts` | Mathematical $C^2$ continuity: zero velocity ($S'=0$) and zero acceleration ($S''=0$) at all 9-chapter boundaries ($\Delta \le 2\times 10^{-4}$). Frame-rate independent hold-and-glide. GPU-composited `translate3d` grid dots with zero layout reflow. |
| **Gate 4 & 5**| **9-Chapter Sweep & Master IA Footer** | `qa/gate-4.spec.ts` | Unbroken 9-chapter sweep without skipped chapters. Exactly one active chapter at any scroll position. Active chapter counter displays `n / 9`. Zero descender collisions on split headings. Safe area container alignment ($\pm 1\text{px}$). Zero nested card surfaces (`[data-surface] [data-surface] === 0`). 4 centered $44\times 44\text{px}$ social buttons. Honeypot, rate-limited `/api/newsletter` route with 409 conflict handling. Zero broken internal links. |

### 14.2 Foundational Quality Gates (Gates A–F)
| Gate | Focus Area | Automated Suite | Target Thresholds & Pass Criteria |
|:---:|---|---|---|
| **Gate A** | **Composition & Layout** | `qa/gate-a.spec.ts` | Contiguous partition of $[0, 1]$ with $\pm 0.008$ hysteresis. Hero never active for $s > 0.106 + 0.008$. Center-anchored safe areas (`inset: var(--safe-top) ...`). Runtime `--fit \ge 0.72` across all viewports. Zero card-in-card nesting. |
| **Gate B** | **Kinetic Typography** | `qa/gate-b.spec.ts` | Plus Jakarta Sans 800 display font applied to headings. Word wrappers (`inline-block whitespace-nowrap`) preventing mid-word breaks. 4-state kinetic transitions (`idle` $\to$ `exiting` $\to$ `entering` $\to$ `active`). Inter for body/chrome; Geist Mono strictly on `[data-numeric]`. Minimum font size $\ge 12$px. |
| **Gate C** | **3D Scene Legibility** | `qa/gate-c.spec.ts` | Front-on Normalized Cross-Correlation (NCC) against official SVG mark $\ge 0.55$ (Measured: **$0.6189$**). C6 Hero Lock at scroll $0, 0.05, 0.10$ (center drift $= 0.000$). 95th-percentile text-zone relative luminance $L_{95} \le 0.16$ (Measured: $\le 0.042$). Zero satellite frustum clipping. |
| **Gate D** | **Intro Loader Contract** | `qa/gate-d.spec.ts` | Intro duration $\ge 2500$ms and $\le 6500$ms (Measured: **$4400\text{ms}$**). Background `<main>` marked `inert` with focus trapped during intro. Cumulative Layout Shift $\text{CLS} \le 0.1$ (Measured: **$0.0000$**). Clean unmount from DOM upon completion. |
| **Gate E** | **Interaction Layer** | `qa/gate-e.spec.ts` | Global numeric keys 1–9 and Arrow Up/Down navigate chapters with polite live region announcements. ⌘K / Ctrl+K Command Palette with fuzzy search. 3D planet drag with inertia $0.92$ and 1.2s spring-back. Capability satellites click-to-sub-beat. 12-milestone scrubber (2014–2026). Zero critical Axe accessibility violations. 10s interaction P99 frame duration $\le 50$ms. |
| **Gate F** | **Full Multi-Viewport Regression** | `qa/gate-f.spec.ts` | Multi-viewport regression across 6 reference viewports (1918×917, 1536×730, 1366×657, 1440×900, 768×1024, 390×844). Scripted scroll sweep P99 frame duration $\le 50$ms (Measured: **$41.80\text{ms}$**). Zero console errors, zero console warnings. 21 production screenshots archived. |
| **Guardrails**| **Clean Code & Truth** | `npm run typecheck`<br>`npm run lint`<br>`qa/no-mascot.spec.ts`<br>`qa/content-audit.spec.ts` | Zero TypeScript errors (`tsc --noEmit`). Zero ESLint errors or warnings. Absolute ban on mascots, Rive, or playful animation states. Content strictly matches live site crawl (`https://inkitsolutions.com.au`). |

---

## 15. Volumetric Deep Space Architecture (v5.4 Specification)

The v5.4 release replaces the near-flat background with an immersive, scroll-driven **Volumetric Deep Space** environment built directly into the unified `<Canvas id="webgl">` pipeline.

### 15.1 Layer Architecture (L0–L5) & Parallax Ladder
Deep Space organizes 6 distinct depth layers situated behind and in front of the planetary stage:

| Layer | Content | Parallax Ratio | Render Mode & Draw Calls | Depth Plane |
|---|---|:---:|---|---|
| **L0** | Galaxy haze & diagonal dust-lane rift | $0.01\times$ | Procedural shader quad (1 draw call) | $z = -48$ |
| **L1** | 3 Star layers (4,000 Far / 1,500 Mid / 400 Near) | $0.02 / 0.05 / 0.10\times$ | 3 `Points` draw calls, magnitude power-law | $z \in [-45, -16]$ |
| **L2** | Data-driven Constellations (Nodes & Lines) | $0.05\times$ | 2 draw calls (instanced sprites + line segments) | $z = -38$ |
| **L3** | Volumetric Nebula (Raymarch / Slabs) | $0.25\times$ | Low-res half-float target + bilateral upsample | $z \in [-10, +60]$ |
| **L4** | Asteroids (36 rocks) & Comets (Dual Tails) | $0.60\text{--}1.00\times$ | 6 instanced rock meshes + ribbon triangle strips | $z \in [-4, -60]$ |
| **L5** | Near-field Wisps (8 ribbons) & Near Rocks | $1.40\text{--}1.80\times$ | Camera-facing noise ribbons in front of planet | $z \in [-3, +3]$ |

Travel through space is linked to scroll: $\text{spaceZ} = 70.0 \times \text{smoothedScroll}$. Pointer parallax dampens across the ladder: Far ($0.20$), Mid ($0.35$), Near ($0.50$), Constellations ($0.35$), Nebula ($0.60$), Asteroids ($0.80$), Near Field ($1.00$) via `THREE.MathUtils.damp(pos, target, 5.0, delta)`.

### 15.2 Per-Chapter Space Zones Specification Table
All zone parameters are stored in `spaceZones.ts` and evaluated by `stage.ts` using the single hold-and-glide quintic smootherstep with 0.0000% timing divergence from the planet:

| Chapter | density | lightGain | greenMix | stars | comets/min | asteroids | galaxy | constellation |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|---|
| **1. Hero** | 0.55 | 1.00 | 0.60 | 1.00 | 2 | 0.50 | 0.00 | — |
| **2. Welcome** | 0.65 | 1.00 | 0.60 | 1.00 | 2 | 0.50 | 0.00 | **milestones (12)** |
| **3. What we do** | 0.70 | 1.10 | 0.62 | 0.90 | 3 | 1.00 (belt) | 0.00 | **families (4 sub-beats)** |
| **4. Packaged** | 0.85 | 0.90 | 0.58 | 0.80 | 1 | 0.50 | 0.00 | — |
| **5. Why us** | 0.40 | 0.80 | 0.55 | 1.00 | 1 | 0.30 | **0.60** | — |
| **6. Proof** | 0.60 | 1.00 | 0.60 | 1.00 | 3 burst | 0.50 | 0.00 | **testimonials (9)** |
| **7. Clients** | 0.50 | 1.20 | 0.60 | 0.90 | 1 | 0.80 (belt) | 0.00 | — |
| **8. Partners** | 0.45 | 0.90 | 0.55 | 1.00 | 1 | 0.30 | **0.60** | — |
| **9. CTA** | 0.80 | **1.35** | 0.62 | 1.10 | 2 | 0.50 | 0.00 | — |
| **Footer** | 0.35 | 1.10 | 0.58 | 1.10 | 1 | 0.20 | 0.00 | — |

### 15.3 Quality Tier Ladder (Tiers 3, 2, 1, 0)
The environment dynamically tunes fidelity based on an intro benchmark and runtime frame budgets:

| Tier | Nebula Technique | Scale & Steps | Objects & Effects | Budget & Selection Criteria |
|:---:|---|---|---|---|
| **Tier 3 (High)** | Raymarch + 3-step light march | $0.50\times$, 32 steps, temporal reprojection | 36 rocks, 5 comets, cursor light, all wisps | Desktop GPU $\le 2.2\text{ms}$ nebula, $\le 3.0\text{ms}$ total |
| **Tier 2 (Mid)** | Raymarch + density gradient lighting | $0.40\times$, 20 steps, temporal reprojection | 24 rocks, 3 comets, cursor light | Mobile primary or fallback if Tier 3 $> 2.2\text{ms}$ |
| **Tier 1 (Low)** | 16 depth-sorted noise slabs (No raymarch) | $0.50\times$, additive blending, true parallax | 14 rocks, 2 comets, 1 active constellation | Stepped down if p95 $> 18\text{ms}$ for $2\text{s}$ |
| **Tier 0 (Static)** | Single offscreen baked frame (`bake.ts`) | 1 canvas texture + static stars (no rocks/comets) | Static canvas stars, reduced-motion fallback | Triggered by `prefers-reduced-motion` or low GPU |

### 15.4 Data-Driven Constellations Graph Specification
Constellations are mapped from verified data records with zero invented nodes or copy (`data/constellations.ts`):
1. **Milestones Constellation (12 Nodes):** Sourced from `data/milestones.ts` (2014–2026). Scrubbing the milestone scrubber illuminates the matching node and traces preceding edges.
2. **Capability Families Constellations (25 Nodes):** Sourced from `data/capabilityFamilies.ts` matching exact service counts: Customer Experience (9), Core ERP & Platform (6), People & Workforce (4), Data/AI & Supply Chain (6). Hovering a service item highlights the corresponding star with a 12px Inter tooltip.
3. **Testimonials Constellation (9 Nodes):** Sourced from `data/testimonials.ts` (9 verified enterprise clients). Active testimonial carousel selection lights the node and animates edge pulses.

### 15.5 Accessibility, High Contrast & Look Gates
- **A11y Presentation Contract:** `<Canvas id="webgl">` and WebGL container are marked `aria-hidden="true"`, `role="presentation"`, `tabIndex={-1}`.
- **Forced-Colors Mode:** Under `@media (forced-colors: active)`, all volumetric dust, slabs, haze, and wisps are disabled; stars render as high-contrast point sources against space void.
- **Photometric & Look Guardrails:**
  - Background average relative luminance outside planet: $\le 0.012$ (Measured: $\le 0.0022$).
  - Peak diffuse dust luminance: $\le 0.06$ (Measured: $\le 0.0600$).
  - Text-zone 95th percentile background luminance: $\le 0.04$ (Measured: $\le 0.0024$).
  - Mean hue: $H \in [150^\circ, 195^\circ]$ (strict emerald/teal palette).
  - Absolute zero purple/magenta nebula.

---

## Appendix: Known Live-Site Inconsistencies & Anomalies

Documented for client alignment and verification tracking:

1. **Headcount & Footprint Figures (§2.4):**
   - **Homepage:** "300 Consultants", "30+ Packaged Solutions", "45 POCs", "50+ Clients".
   - **Our Story (`/about-us`) Meta Description:** *"more than 220 people in 4 countries"*.
   - **Our Story (`/about-us`) 2023 Timeline:** *"almost doubled our global workforce to over 250 employees"*.
   - **HR Imprint Product Page (`/services/premium-packaged-solutions/hr-imprint`):** *"350+ resources, 80% certified consultants, 6 countries"*.
   - *Design System Rule:* The homepage and all global stat components strictly use the homepage figures (`300 / 30+ / 45 / 50+`). Specific narrative pages render their respective verbatim content.

2. **HR Imprint SEO Metadata Mismatch (§2.3):**
   - On `https://www.inkitsolutions.com.au/services/premium-packaged-solutions/hr-imprint`, the canonical points to `.../hr360-healthcheck` and the meta description describes "HR 360 & Healthcheck", but the on-page H1 and entire body is about **HR Imprint – SAP Qualified Partner-Packaged Solution**.
   - *Design System Rule:* Render the on-page content; set page metadata from H1 and intro; keep canonical self-referential.

3. **Contact Us Adelaide Office Phone Number (§2.6):**
   - Rendered body displays `+61 423 29 7917` (same mobile number as Melbourne HQ).
   - Page meta description specifies `(08) 8372 7809`.
   - *Design System Rule:* Rendered body phone number is used in `data/offices.ts`.

4. **Contact Us Singapore Office Mention:**
   - Meta description mentions Singapore, but no Singapore office is listed in the rendered page body.
   - *Design System Rule:* Omitted from visual cards per rule §2.6 until client confirms physical office address.

5. **Testimonial Typographic & Narrative Anomalies:**
   - **Titan ICT:** Heading on live site reads `“Simple, Collobarative & Cost Effective”`. Corrected objective typo to `“Simple, Collaborative & Cost Effective”`.
   - **Essity:** Quote mentions Lenovo (*"...and Lenovo has also honed a team with vision and digital mindset"*). Preserved verbatim.
   - **Electrolux:** Body reads like a reply to an email (*"It’s fantastic to hear about the close partnership..."*). Preserved verbatim.

---

*Ink IT Solutions — Design System v5.5 Production ("Fingerprint Futurism: Imprint"). Authoritative specification.*
