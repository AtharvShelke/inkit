# Ink IT Solutions — Comprehensive Design System & Implementation Architecture ("DESIGN.md")

> **Document Status:** Authoritative Design System Specification & Complete Implementation Dossier (v4.3 Production)  
> **Design Codename:** "Fingerprint Futurism" / "Spatial Midnight Elevation"  
> **Source of Truth:** Production codebase (`app/`, `components/`, `lib/`, `data/`, `public/brand/`)  
> **Core Concept:** "Ink meets Architecture" — Organic brand warmth synthesized with enterprise cloud precision.  
> **Tech Stack:** Next.js (App Router) · React 19 / TypeScript · Tailwind CSS · GSAP (ScrollTrigger) · Lenis Smooth Scroll · Motion (`motion/react`) · React Three Fiber + Drei (`View`, `PerspectiveCamera`, `PerformanceMonitor`) · Three.js `SVGLoader`.  
> **Brand Protagonist:** 16-Ridge Ink IT Fingerprint Mark (`#22A9A2`, `/public/brand/ink-fingerprint-mark.svg`).  
> **Compliance & Guardrails:** WCAG 2.2 AA (0 Critical, 0 Serious Violations) · ISO/IEC 27001:2022 ISMS · Absolute Mascot & Character Ban.  

---

## 1. Executive Summary & Design System Identity

The Ink IT Solutions platform redesign embodies **"Fingerprint Futurism"** — a synthesis of enterprise cloud architecture and organic brand warmth under the organizing concept of **"Ink meets Architecture"**:

- **"Ink" (Organic Warmth):** Organic morphing shapes, multi-layered liquid wave dividers, circular ink-bleed portals, and the signature 16-ridge biological fingerprint mark.
- **"Architecture" (Enterprise Rigor):** Strict 12-column structural grid, hairline borders (`1px solid rgba(255, 255, 255, 0.08)` / `border-subtle`), constrained typography, orbital paths, and monospace notation reserved exclusively for verified metrics.
- **The Fingerprint as Protagonist:** The 16-ridge Ink IT fingerprint mark is the hero celestial body. In 3D space, it serves as the central "planet core", with enterprise capabilities (SAP S/4HANA, Joule AI, BTP Cloud, Analytics) orbiting as physical satellites. In 2D space, it appears as watermarks, corner aura badges, and section anchors.
- **Anti-Gimmick Guarantee:** Cartoon characters, mascots, floating disembodied limbs, and playful animation presets (`juggle`, `celebrate`, `present`, `think`) are permanently banned across all components, lint rules, and test suites.

```
       ORGANIC ("Ink")                          ARCHITECTURAL ("Structure")
 ┌───────────────────────────────┐          ┌──────────────────────────────────┐
 │ • Morphing Blobs (5 shapes)   │    +     │ • Strict 12-Column Grid (1200px) │
 │ • 3-Layer Overscanned Waves   │          │ • Single Fixed WebGL Canvas      │
 │ • 16-Ridge Fingerprint Vector │          │ • Pinned ScrollTriggers (400dvh) │
 │ • Circular Expanding Portal   │          │ • Strict Monospace Data Diet     │
 └───────────────────────────────┘          └──────────────────────────────────┘
                 │                                            │
                 └───────────────────────┬────────────────────┘
                                         ▼
                        "FINGERPRINT FUTURISM" (v4.3)
                 Spatial Midnight · Enterprise Rigor · High Immersion
```

### 1.1 Evolution Log: How the Architecture Matured
| Stage | Architectural Flaw in Prior Versions | Remediation in v4.3 Implementation |
|---|---|---|
| **v1.0 (Sterile SaaS)** | Stripped brand identity down to generic white cards and corporate blue buttons. Felt like an unbranded template. | Established the 16-ridge fingerprint mark as the celestial protagonist. Introduced organic ink language and liquid wave dividers. |
| **v2.0 (Playful Futurism)** | Over-corrected with cartoon characters, floating mascot limbs, and busy decorative clutter that undermined enterprise credibility. | Enacted permanent mascot ban enforced via ESLint `no-restricted-imports` and `qa/no-mascot.spec.ts`. Restored enterprise gravitas. |
| **v3.0 (Fingerprint Futurism Baseline)** | Introduced the 3D fingerprint core, but mixed light cream surfaces with dark 3D canvases, causing visual jarring and scissor smear. | Solved Drei View scissor clearing limitation via priority-0 transparent frame clearing (`CanvasFrameClear.tsx`) and single canvas hosting. |
| **v4.x (Spatial Midnight Elevation)** | Light cream bands broke cinematic flow; 3D core was obscured behind headline text on desktop viewports. | Elevated the entire platform to a cohesive **Spatial Midnight** environment (`#050B17`). Implemented screen-space content protection zones, cinematic volumetric lighting, and saturated satellite orbits (`lib/heroConfig.ts`). |

---

## 2. Design Philosophy: "Ink meets Architecture"

### 2.1 The Two Polarities
The visual language operates on the deliberate collision between organic fluidity and technical engineering:
1. **Ink (Organic Fluidity & Craft):** Represents the consultative human touch, deep architecture empathy, and bespoke software delivery. Manifests through:
   - Fluid 3-layer wave boundary dividers (`WaveDivider.tsx`).
   - Morphing SVG ambient blobs (`Blob.tsx`).
   - Circular ink-bleed route transitions (`BlobPortal.tsx`).
   - The 16-ridge biological fingerprint mark (`FingerprintMark.tsx`, `FingerprintRidgeArt.tsx`).
2. **Architecture (Enterprise Rigor & Precision):** Represents SAP Clean Core precision, ISO 27001 governance, and mission-critical cloud stability. Manifests through:
   - Strict 12-column structural grid (`1280px` maximum content width).
   - Razor hairline borders (`1px solid rgba(255, 255, 255, 0.08)`).
   - Directional elevation lighting (315° elevation model with spatial bloom).
   - Constrained monospace telemetry diet (`GeistMono`).

### 2.2 The 16-Ridge Fingerprint Protagonist
The Ink IT fingerprint mark (`/public/brand/ink-fingerprint-mark.svg`) contains exactly 16 discrete biometric ridges (`ridge-00` through `ridge-15`):
- **Official Brand Fill:** `#22A9A2` (True Brand Teal).
- **3D Planet Core (`FingerprintPlanet` in `FingerprintCore.tsx`):** The 16 SVG path vectors are parsed via Three.js `SVGLoader`, extruded with bevel segments, curved over a convex parabolic dome, and rendered with custom ceramic-glass `MeshPhysicalMaterial`.
- **2D Parallax Artwork (`FingerprintRidgeArt.tsx`):** Serves as a 3-layer parallax background art behind the services rail and section backdrops with opacity varying from 0.04 to 0.12.
- **Micro-Watermarks (`StatsTiles.tsx` & `PremiumCard.tsx`):** Positioned in tile corners as authentic proof marks of engineering craftsmanship.

---

## 3. Color System & Design Tokens

Design tokens are declared in `app/globals.css` and mapped to Tailwind CSS utilities via the `@theme inline` block and `lib/heroConfig.ts`.

### 3.1 Master Spatial Midnight Palette
| Token Variable | Hex / Value | Architectural Role & Application |
|---|---|---|
| `--space-midnight` | `#050B17` | Global environment base, deep void backdrop, body background |
| `--space-navy` | `#081426` | Deep atmospheric navy, hero radial center, section gradient floor |
| `--space-surface` | `#0B1928` | Elevated dark surface, L1 card background (80% backdrop blur) |
| `--space-surface-sub` | `#102432` | Secondary elevated surface, nested telemetry containers, active tabs |
| `--space-surface-teal` | `#142D38` | Subtle teal-tinted surface for active states and selected chips |

### 3.2 Brand Core & Precision Accents
| Token Variable | Hex / Value | Architectural Role & Application |
|---|---|---|
| `--teal-core` / `--ink-logo-teal` | `#22A9A2` | Official fingerprint brand mark color, extruded 3D core, emissive glows |
| `--teal-primary` | `#12B8AD` | Primary buttons, interactive links, custom cursor ring |
| `--teal-bright` | `#21C9BE` | Bright cyan-teal highlights, headline accents, active badges |
| `--teal-glow` | `#65DCD0` | Soft illuminated teal, atmospheric halo, volumetric ray highlight |
| `--ink-teal-600` | `#1C8F89` | Hover/active interactive button states |
| `--ink-teal-100` | `rgba(34, 169, 162, 0.12)` | Subtle chip backgrounds, tag fills, badge backdrops |

### 3.3 Saturated 4-Family Satellite Palettes (`lib/heroConfig.ts`)
Each orbiting capability satellite possesses a distinct physical hue family:
| Capability Node | Base Hex | Emissive Hex | Glow Hex | Sheen Hex | Orbit Ring Hex |
|---|---|---|---|---|---|
| **SAP S/4HANA (ERP)** | `#2F7BFF` | `#1A5BD8` | `#68A2FF` | `#C5DBFF` | `#2F7BFF` |
| **SAP BTP (Cloud Extensibility)** | `#5ED8FF` | `#25B4E6` | `#9EE9FF` | `#E0F8FF` | `#5ED8FF` |
| **Analytics Cloud (Intelligence)** | `#9B6BFF` | `#763EF2` | `#C4A6FF` | `#EBE2FF` | `#9B6BFF` |
| **Clean Core & Joule AI (Architecture)** | `#FFB547` | `#E08C16` | `#FFD28A` | `#FFF0D4` | `#FFB547` |

### 3.4 Atmosphere & Volumetric Color System
| Role | Hex / Value | Architectural Usage |
|---|---|---|
| **Deep Void Fog** | `#050B17` (density 0.024) | Three.js `fogExp2` fading geometries into the spatial floor |
| **Volumetric Deep Teal** | `#063C43` | Mid-depth nebula haze, procedural environment reflection map |
| **Volumetric Cyan** | `#28C6C0` | Light shafts, atmospheric horizon sheet, planet rim light |
| **Volumetric Soft Teal** | `#42D9CC` | Core horizon bloom, local point light fill |
| **Volumetric Indigo** | `#28204B` | Restrained background nebula depth, upper-right rim kicker |
| **Volumetric Amber** | `#FFB547` | Subtle counter-reflection (echoing SAP Gold Partner status) |

### 3.5 High-Contrast Typography & Surface Borders
| Token Variable | Hex / Value | Contrast Ratio & Usage |
|---|---|---|
| `--text-primary` | `#F4F7FA` | Primary high-contrast headings and lead copy (15.8:1 on `#050B17`) |
| `--text-secondary` | `#CBD5E1` | Secondary body text and descriptive paragraphs (11.2:1 on `#050B17`) |
| `--text-muted` | `#8797AA` | Muted metadata, timestamps, and mono telemetry labels (6.4:1 on `#050B17`) |
| `--border-subtle` | `rgba(148, 190, 205, 0.12)` | Hairline container borders, table dividing rules |
| `--border-accent` | `rgba(45, 205, 193, 0.22)` | Hover borders for interactive cards and input focus rings |
| `--border-glass` | `rgba(255, 255, 255, 0.08)` | Top rim card highlights and floating navigation border |

### 3.6 Elevation & Spatial Shadows
- `--shadow-spatial-sm`: `0 2px 8px rgba(0, 0, 0, 0.35)`
- `--shadow-spatial-md`: `0 8px 24px -4px rgba(0, 0, 0, 0.45), 0 0 16px -2px rgba(34, 169, 162, 0.08)`
- `--shadow-spatial-lg`: `0 20px 48px -12px rgba(0, 0, 0, 0.60), 0 0 24px -4px rgba(34, 169, 162, 0.15)`

---

## 4. Typography & Micro-Layout System

### 4.1 Strict Monospace Data Diet ("Mono Diet")
Monospace font (`GeistMono`, `font-mono`) is strictly reserved for:
1. Real technical telemetry (e.g., latency numbers, uptime percentages, cluster counts).
2. Physical coordinates (e.g., latitude/longitude in `GlobalOfficesMap.tsx`).
3. Code snippets, architecture protocol IDs, and SAP service codes.

> [!CAUTION]
> **Monospace Ban on Prose:** Monospace must NEVER be applied to section titles, eyebrow category names, paragraph copy, button labels, or navigation links. Doing so causes the "Mono Micro-Label Epidemic" that degraded earlier iterations.

### 4.2 Font Pairing & Hierarchy
- **Display Headings:** `Plus Jakarta Sans` / `Outfit` (`font-display`). Bold, confident geometric sans with optical kerning (`tracking-tight`).
- **Body & Editorial:** `Inter` (`font-sans`). Neutral, highly legible humanist sans.
- **Technical Telemetry:** `Geist Mono` (`font-mono`). Tabular numbers, architectural indices.

| Element / Tier | Font Family | Size (Desktop / Mobile) | Weight | Tracking & Leading |
|---|---|---|---|---|
| **Display H1** | Display Sans | `clamp(2.75rem, 5.5vw, 5.25rem)` | 800 (Extrabold) | `tracking-tight leading-[1.08]` |
| **Section H2** | Display Sans | `clamp(2rem, 3.8vw, 3.25rem)` | 800 (Extrabold) | `tracking-tight leading-tight` |
| **Card H3** | Display Sans | `1.375rem – 1.75rem` | 700 (Bold) | `tracking-normal leading-snug` |
| **Subhead / Lead** | Sans | `1.125rem – 1.25rem` | 400 (Regular) | `leading-relaxed` |
| **Body Copy** | Sans | `0.9375rem – 1.0rem` | 400 (Regular) | `leading-relaxed` |
| **Small / Captions** | Sans | `0.75rem – 0.8125rem` (≥ 12px) | 500 (Medium) | `leading-normal` |
| **Technical Telemetry** | Monospace | `0.75rem – 0.875rem` (≥ 12px) | 600 (Semibold) | `tabular-nums tracking-wider` |

### 4.3 Typography Rules & Sizing Floor
1. **Absolute 12px Floor:** No font size in any component or viewport may render below `12px` (`0.75rem`).
2. **Typographic Apostrophes & Quotation Marks:** Use typographic smart punctuation (`’`, `“`, `”`) instead of straight typewriter marks (`'`, `"`).
3. **Flat Surface Rule:** No card may contain another card. All nested groups must use flat background tints or dividing hairline rules.

---

## 5. Spatial Layout, Grid & Elevation Architecture

### 5.1 12-Column Responsive Structural Grid
- **Maximum Container Width:** `1280px` (`max-w-7xl`).
- **Desktop Columns:** 12 equal columns with `24px` – `32px` gutters.
- **Desktop Outer Margin:** `80px` on standard desktop (`1440×900`), `48px` on compact screens (`1280px`).
- **Mobile Margins:** `16px` – `20px` gutter padding (`390×844`).

```
┌───┬───────────────────────────────────────────────────────────────────────────────────┬───┐
│   │                                1280px MAX CONTAINER                               │   │
│   │ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ │   │
│   │ │ c1 │ │ c2 │ │ c3 │ │ c4 │ │ c5 │ │ c6 │ │ c7 │ │ c8 │ │ c9 │ │c10 │ │c11 │ │c12 │ │   │
│   │ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ │   │
└───┴───────────────────────────────────────────────────────────────────────────────────┴───┘
 80px                                                                                    80px
 margin                                                                                  margin
```

### 5.2 Screen-Space Content Protection & Layout Zoning (`HERO_CONFIG.layoutZones`)
To ensure complete legibility of headline typography while preserving deep 3D celestial immersion, the viewport is divided into mathematical screen-space safe zones:
- **3D Scene Safe Zone (`0%` to `56%` X):** Left 56% of the screen. Holds the extruded 3D fingerprint planet core (centered at `28%` X), inclined orbits, and primary satellite nodes.
- **Editorial Content Safe Zone (`44%` to `100%` X):** Right 56% of the screen. Dedicated to eyebrow badge, H1 headline, subline, dual CTAs, and trust proof marks.
- **Horizontal Mask Fade (`52%` to `62%` X):** Satellites and light ribbons transitioning across this zone attenuate down to `8%` resting opacity (`contentZoneOpacity`), preventing any visual overlap or clipping behind editorial text.
- **Ultra-Soft Radial Scrim (`25%` opacity):** Positioned behind the headline to provide WCAG AA contrast against background nebula dust.

```
VIEWPORT 0% ───────────────────────── 52% ────── 62% ──────────────────────────────── 100%
┌──────────────────────────────────────┬─────────┬──────────────────────────────────────┐
│                                      │ FADE    │                                      │
│         3D SCENE SAFE ZONE           │ MASK    │         EDITORIAL CONTENT ZONE       │
│                                      │         │                                      │
│    [Fingerprint Planet Core]         │  8%     │    "ARCHITECTURE FOR                 │
│      Center at ~28% X                │ resting │     ENTERPRISES THAT                 │
│                                      │ opacity │     DESERVE BETTER."                 │
│    [Keplerian Orbits & Satellites]   │ behind  │                                      │
│                                      │ text    │    [Dual CTAs]  [Trust Proof Row]    │
└──────────────────────────────────────┴─────────┴──────────────────────────────────────┘
```

### 5.3 3-Layer Spatial Depth Hierarchy
1. **Layer 0 (Atmospheric Ambient Floor):** Deep spatial void `#050B17`, multi-layer volumetric radial glows, SVG precision datum grid (160×160px with teal node dots), and delicate film dither (`AtmosphericBackground.tsx`).
2. **Layer 1 (Midground 3D WebGL & Structural Rails):** Single shared WebGL canvas (`SceneCanvas.tsx`), 3D celestial bodies, Keplerian orbits, and horizontal scroll rails (`WhatWeDoRail.tsx`).
3. **Layer 2 (Foreground Glass & High-Contrast Content):** Floating navigation pill, premium glass cards (`PremiumCard.tsx`), interactive forms, and high-contrast typography.

---

## 6. 3D WebGL Architecture & The Celestial Hero System

### 6.1 Single Fixed WebGL Canvas (`SceneCanvas.tsx`)
The application executes all 3D moments through **exactly one global WebGL `<canvas>`**:
- **Technology:** React Three Fiber (`@react-three/fiber`) + Drei (`@react-three/drei`).
- **Multi-Scene Mechanism:** Uses Drei scoped `<View>` instances (`HeroOrbit.tsx`, `ArchitectureHub.tsx`, `CtaConvergence.tsx`) connected to a single persistent `<Canvas>` via `View.Port`.
- **Zero Context Leaks:** Eliminates browser WebGL context exhaustion crashes (which occur when individual sections create separate `<canvas>` elements).
- **Transparent Frame Clearing (`CanvasFrameClear.tsx`):** Executes a priority-0 full-frame clear (`gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)`) to prevent scissor smear artifacts when views scroll offscreen.

### 6.2 Frameloop State Machine & Performance Throttling
- **Dynamic Frameloop:** Switches dynamically between `"always"`, `"demand"`, and `"never"`.
- **Offscreen Throttling:** When no 3D view is visible in the viewport, `isViewVisible()` turns the frameloop to `"never"`, reducing GPU/CPU consumption to 0%.
- **DPR Clamping:** Hard-capped at `1.5` on desktop and `1.25` on mobile devices.
- **Decoupled Bundle Loading:** 3D chunk is loaded lazily after LCP using `next/dynamic` with `ssr: false` and `requestIdleCallback`. Maximum gzipped 3D chunk budget: `≤ 300KB`.

### 6.3 Planet Core Engineering (`FingerprintCore.tsx`)
- **Geometry Generation:** 16 authentic ridge SVG paths parsed via Three.js `SVGLoader`. Geometries are extruded with `depth: 0.36` and `bevelSegments: 3`, then merged via `BufferGeometryUtils.mergeGeometries` into a single draw-call mesh.
- **Parabolic Convex Arch:** Ridge vertices are dynamically deformed across a parabolic dome (`z += domeArch * (1 - (r / maxR)^2)`), creating a tangible spherical planet curvature.
- **Physical Material (`MeshPhysicalMaterial`):**
  - Base: High-end ceramic-glass composite.
  - Transmission: `0.15` (subtle internal light refraction).
  - Roughness: `0.28`, Metalness: `0.10`, Clearcoat: `0.65`, Clearcoat Roughness: `0.15`.
  - Emissive Core Pulse: 6.0-second emissive wave rippling outward through the 16 ridges.
  - Lighting: Lit by saturated emerald/mint rim lights (`#6EFFF0`) with an amber counter-kicker (`#FFB547`).

### 6.4 Keplerian Orbits & Saturated Satellites (`SatellitesOrbits.tsx`)
- **Inclined Orbital Paths:** 3 Keplerian orbital rings inclined at 24°–42° relative to the equatorial plane, rendered as slender ribbon light paths (`ribbonWidth: 0.038`).
- **4 Saturated Physical Satellites:**
  1. *SAP S/4HANA ERP:* Electric Blue (`#2F7BFF`).
  2. *SAP BTP Cloud:* Cyan-Ice (`#5ED8FF`).
  3. *Analytics Cloud:* Violet-Magenta (`#9B6BFF`).
  4. *Clean Core & Joule AI:* Warm Amber-Bronze (`#FFB547`).
- **Physical Point Light Spill:** Each satellite carries a physical point light (`intensity: 1.2`, `distance: 3.0`) casting dynamic colored light onto the planet ridges as it orbits.
- **Micro-Decal Emblems:** Each satellite sphere features a projectively-mapped architectural icon via `DecalGeometry`.

### 6.5 Volumetric Atmosphere & Multi-Tier Particle System
- **Exponential Void Fog:** Three.js `fogExp2` (`#050B17`, density `0.024`).
- **Procedural Reflection Map:** 128×64 canvas-generated equirectangular map tinted midnight navy with atmospheric cyan and warm amber reflections.
- **Multi-Tier Cosmic Particles:**
  1. *Deep Starfield:* 480 deep cosmic field stars across full width (`z: -12.0` to `-18.0`).
  2. *Midground Atmospheric Motes:* 180 floating atmospheric motes drift slowly with Brownian motion.
  3. *Foreground Bokeh Motes:* 22 large circular bokeh motes near camera (`size: 0.32`, color `#B8FFF0`).
- **Galactic Horizon Layer:** Luminous horizontal accretion disc (`discWidth: 38`, `zDepth: -9.0`) grounding the celestial horizon.

### 6.6 Static Fallback Architecture (`HeroOrbitFallback.tsx`)
When `prefers-reduced-motion` is active, WebGL is disabled, or low-power mode is triggered:
- The WebGL canvas is bypassed completely.
- A static SVG fallback with identical visual footprint, 16-ridge vector art, and orbital paths renders immediately.
- Guarantees **Cumulative Layout Shift = 0.000** (CLS = 0).

---

## 7. Motion Orchestration & Interaction Mechanics

### 7.1 GSAP & ScrollTrigger Lifecycle Rules
1. **Scoped Execution:** Every GSAP animation and ScrollTrigger must be created within `useGSAP` or `gsap.context(..., containerRef)`.
2. **Deterministic Cleanup:** All instances must be explicitly reverted and killed on unmount or route change via `ctx.revert()` and `ScrollTrigger.getAll().forEach(t => t.kill())`.
3. **Lenis Bridge:** Lenis smooth scroll updates ScrollTrigger on every tick (`lenis.on('scroll', ScrollTrigger.update)`), with `gsap.ticker.add((time) => lenis.raf(time * 1000))`.
4. **Debounced Refresh:** Triggers are refreshed only after `document.fonts.ready` and on debounced window resize.

### 7.2 Master Entrance Sequence Choreography (~2.4s)
The hero entrance unfolds as a cinematic opening sequence:
```
T = 0.00s ─── Starfield wake & deep cosmic ambient fade-in
T = 0.15s ─── Nebula atmosphere breathing emerges
T = 0.40s ─── 3D Fingerprint Planet emerges from depth (z: -5.0 -> 0.0) with emissive ignite
T = 0.80s ─── Keplerian orbital ribbon paths draw in from 0% to 100%
T = 1.15s ─── Masked H1 headline reveals with vertical slide & blur clear
T = 1.65s ─── Subline copy and dual CTAs glide into position
T = 2.10s ─── Verified telemetry count-up triggers (300+ projects, 50+ clients, 24/7 GDC)
T = 2.40s ─── Entrance complete, interactive mouse-orbit parallax enabled
```

### 7.3 Master Transition Dictionary
| Transition ID | Name & Technique | Application Scope | Easing & Duration |
|---|---|---|---|
| **T1** | Liquid Wave Wipe (`InkWipe.tsx`) | Boundary between dark/light sections | `cubic-bezier(0.16, 1, 0.3, 1)`, 0.8s |
| **T2** | Circular Ink-Bleed Portal (`BlobPortal.tsx`) | Route transition & case study zoom | `cubic-bezier(0.22, 1, 0.36, 1)`, 1.0s |
| **T3** | Masked Line Reveal (`MaskLines.tsx`) | H1 and H2 section headings | `power3.out`, 0.65s staggered |
| **T4** | Kinetic Word Lighting Cascade | Scene 2 About statement scrub | Scroll-linked GSAP scrub |
| **T5** | 3D Service Card Tilt | Hover on horizontal rail cards | `power2.out`, 0.35s dampening |
| **T6** | Topology Rewiring | Scene 4 Architecture Explorer | Pinned 400dvh stepper scrub |
| **T7** | Velocity Skew & Depth Parallax | Scene 7 Case Studies Showcase | Scroll velocity-dependent skew |
| **T8** | Magnetic Pull & Glow Trail | `InkButton.tsx` primary CTAs | 6px magnetic spring radius |
| **T9** | Opposing Infinite Marquee | Client Logo Wall | CSS GPU transform, paused offscreen |
| **T10** | Biometric Ridge Pulse | 16-Ridge Fingerprint Mark | 6.0s continuous sine wave |

### 7.4 Custom Cursor (`CustomCursor.tsx`)
- Renders a 60fps hardware-accelerated tracking dot (`4px`) and trailing ring (`32px`) via `requestAnimationFrame`.
- Displays context-aware micro-labels (e.g., `"EXPLORE"`, `"VIEW"`, `"DRAG"`, `"SCROLL"`) when hovering interactive elements.
- Deactivates automatically on touch devices (`(pointer: coarse)`) or when reduced motion is preferred.

---

## 8. Atmospheric Component Inventory

The component system is located under `components/brand/`, `components/motion/`, `components/hero/`, and `components/three/`:

### 8.1 Foundational Brand Components
- **`AtmosphericBackground.tsx`:** Full-viewport spatial floor featuring multi-layer volumetric radial glows, SVG precision datum grid, and delicate film dither.
- **`SpatialDivider.tsx`:** 1px razor hairline divider with optical bloom and horizon gradient.
- **`SectionHeading.tsx`:** Standardized section header component with dark-theme Eyebrow pill, high-contrast display typography, and optional CTA action.
- **`PremiumCard.tsx`:** Glassmorphic card container with `rgba(11, 25, 40, 0.85)` surface, top hairline highlight, ambient corner glow, and hover elevation.
- **`Eyebrow.tsx`:** Micro-badge pill supporting `dark` and `light` variants, pulsing biometric dot, and SVG brand mark.
- **`FingerprintMark.tsx`:** Exact 16-ridge SVG vector component with customizable glow states.
- **`FingerprintRidgeArt.tsx`:** 3-layer parallax SVG background artwork providing organic brand texture.
- **`WaveDivider.tsx`:** 3-layer overscanned liquid wave boundary divider.
- **`Blob.tsx`:** Organic morphing accent blob in 5 colorways (`teal`, `forest`, `coral`, `amber`, `periwinkle`).

### 8.2 Hero & 3D Celestial Modules
- **`ArchitecturalHero.tsx`:** Split 12-column hero composition with screen-space content protection, masked typography, dual CTAs, trust badges, and 3D host.
- **`HeroScene.tsx`:** Complete Three.js celestial scene with atmospheric fog, procedural environment, volumetric nebula, light shafts, and galactic horizon.
- **`FingerprintCore.tsx`:** Extruded 16-ridge fingerprint planet with parabolic dome arch and ceramic-glass material.
- **`SatellitesOrbits.tsx`:** Inclined Keplerian orbits with 4 saturated capability satellites, Decal badges, and point light spill.
- **`SceneCanvas.tsx`:** Single global WebGL canvas host with dynamic frameloop throttling and DPR clamping.
- **`CanvasFrameClear.tsx`:** Priority-0 full-viewport transparent clear resolving Drei View smear artifacts.
- **`HeroStats.tsx`:** Count-up telemetry tiles highlighting verified operational metrics.
- **`HeroScrollIndicator.tsx`:** Subline scroll indicator with animated pulse dot.

### 8.3 Interactive Enterprise Explorers
- **`WhatWeDoRail.tsx`:** Pinned horizontal rail holding 10 verified service cards with 3D hover tilt, progress bar, and mobile scroll-snap.
- **`ArchitectureExplorer.tsx`:** Pinned 400dvh stepper walking through enterprise architecture layers (Core, Integration, Extension, Intelligence).
- **`ServicesExplorer.tsx`:** Interactive ecosystem browser with Clean Core compliance indicators, search, and capability badges.
- **`IndustriesExplorer.tsx`:** Industry-specific architecture cards (Retail, Utilities, Public Sector, Manufacturing, Healthcare).
- **`ProcessTimeline.tsx`:** 5-phase Clean Core implementation roadmap with scroll-driven SVG path line drawing.
- **`MilestoneTimeline.tsx`:** Company history roadmap from 2014 Melbourne founding to present global expansion.
- **`GlobalOfficesMap.tsx`:** Interactive geographic telemetry map showing headquarters, regional hubs, and Follow-The-Sun GDCs.

### 8.4 Social Proof & Conversion Systems
- **`StatsTiles.tsx`:** Metric tiles featuring verified operational telemetry and corner fingerprint watermarks.
- **`ClientLogoWall.tsx`:** Dual opposing infinite marquees hosting 22 verified enterprise client badges.
- **`TestimonialSlider.tsx`:** 8-client testimonial slider with touch gestures and quote metrics.
- **`CaseStudiesShowcase.tsx`:** 3 editorial case dossiers with velocity skew and Clean Core outcome metrics.
- **`RoiCalculator.tsx`:** 3-slider financial savings and resource reallocation simulator.
- **`ChatInkSimulator.tsx`:** Interactive mobile talent communication simulator for SAP SuccessFactors SMS.
- **`ContactForm.tsx`:** ISO 27001-compliant enterprise consultation request form with office telemetry.
- **`ConsultationSection.tsx`:** Bottom conversion section with reverse satellite convergence and floating blobs.

### 8.5 Navigation & Transition Shell
- **`Navbar.tsx`:** Floating glass pill with mega-menu, search modal trigger (`⌘K`), and mobile drawer.
- **`Footer.tsx`:** Comprehensive 5-column architecture footer with certifications (SAP Gold Partner, ISO 27001, Oracle Partner CoE).
- **`ScrollProgress.tsx`:** Top hairline reading progress bar.
- **`IntroController.tsx`:** Netflix-style biometric brand curtain reveal shown on initial visit.

---

## 9. Complete Route Architecture & Page Blueprint

The application features 14 fully implemented routes adhering to the Spatial Midnight design system:

```
/                             Homepage: 8 Core Scenes + Capabilities + Proof + Timelines + CTA
/services                     Enterprise Services Matrix & Filterable Capabilities Explorer
/services/[slug]              Deep-Dive Service Architectural Blueprints (Dynamic Route)
/products                     Proprietary Packaged Solutions Overview (ChatINK & SAPBlox)
/products/chatink             ChatINK: 2-Way Enterprise SMS for SAP SuccessFactors
/products/sapblox             SAPBlox: Modular Clean Core Building Blocks
/case-study                   Enterprise Transformation Dossiers
/case-study/[slug]            Deep-Dive Case Study Dossier (Dynamic Route)
/about-us                     Company Heritage, Milestone Timeline, Global Offices Map
/gcc                          Global Competency Center & Follow-The-Sun GDC Delivery Model
/contact-us                   Consultation Booking, Interactive Form, Office Telemetry
/blog                         Thought Leadership Insights & Engineering Articles
/blog/[slug]                  Individual Article Editorial Dossier (Dynamic Route)
/privacy-policy               ISO 27001 ISMS & Australian Privacy Principles Policy
/terms-and-conditions         Enterprise Terms of Service & SLA Commitments
/dev/tokens                   Internal Design Token & Elevation Harness
```

### 9.1 Route Specifications
1. **`/` (Homepage):** The master showcase. Contains all 8 core scenes: Architectural Hero, Kinetic About, What We Do Rail, Architecture Explorer, Services Explorer, Process Timeline, Proof Telemetry (Stats, Logos, Testimonials, Case Studies), and Consultation Section.
2. **`/services` & `/services/[slug]`:** Displays Ink IT's 45 verified enterprise offerings categorized across Cloud ERP, BTP Integration, AI & Analytics, and Managed Services. Features interactive capability filtering and detailed architecture diagrams.
3. **`/products/chatink` & `/products/sapblox`:** Dedicated solution pages for proprietary IP. Includes interactive SMS simulator for ChatINK and architectural layer breakdowns for SAPBlox.
4. **`/case-study` & `/case-study/[slug]`:** In-depth enterprise dossiers documenting real Australian and global digital transformations with verified architecture before/after states.
5. **`/about-us`:** Corporate identity page featuring company history milestones (2014–2026), leadership credentials, and the interactive Global Offices Map.
6. **`/gcc`:** Documents the Global Competency Center delivery model, highlighting Follow-The-Sun GDC coverage, 24/7 incident response, and SLA governance.
7. **`/contact-us`:** Consultation booking portal with timezone intelligence, geographic office routing, and ISO 27001 data protection guarantees.

---

## 10. Immersion Contract & Scene-by-Scene Matrix

Every scene on the homepage satisfies the **Immersion Contract**:
- At least **one entrance interaction**.
- At least **one scroll-linked interaction**.
- At least **one pointer-linked interaction**.
- At least **two spatial depth layers**.

| Scene # | Name & Architectural Component | Entrance Interaction | Scroll-Linked Interaction | Pointer-Linked Interaction | Depth Layers |
|---|---|---|---|---|---|
| **Scene 1** | Architectural Hero (`ArchitecturalHero.tsx`) | Starfield wake, planet emerge, masked H1 reveal | Camera dolly & orbit tilt scrub, fade mask | Mouse orbit yaw/pitch, satellite hover glow | 4 (Void floor, 3D core/orbits, text, HUD cursor) |
| **Scene 2** | Kinetic About (`KineticAboutOverview.tsx`) | Staggered pillar entrance | Scrubbed word lighting cascade | Card tilt & glow accent | 3 (Datum grid, word cascade, glass pillars) |
| **Scene 3** | What We Do Rail (`WhatWeDoRail.tsx`) | Rail header slide-in | Pinned horizontal scroll rail | 3D card tilt & cursor label | 3 (Parallax ridge art, 10 cards, progress bar) |
| **Scene 4** | Architecture Explorer (`ArchitectureExplorer.tsx`) | Layer badge slide | 400dvh pinned stepper scrub | Interactive topology node select | 3 (Background haze, 3D hub, glass cards) |
| **Scene 5** | Services Explorer (`ServicesExplorer.tsx`) | Category filter fade | Filter change transition | Card hover elevation & chip select | 2 (Datum grid, service cards) |
| **Scene 6** | Process Timeline (`ProcessTimeline.tsx`) | Stage indicator reveal | Scroll-driven SVG line drawing | Stage click & tooltip popover | 2 (Radial glow, roadmap cards) |
| **Scene 7** | Proof Telemetry (`StatsTiles`, `Testimonials`) | Count-up number ignite | Velocity skew on case studies | Slider swipe & carousel drag | 3 (Watermark ridges, tiles, cursor dot) |
| **Scene 8** | Consultation Section (`ConsultationSection.tsx`) | Section fade & bloom | Reverse satellite convergence | Magnetic CTA pull & form focus | 3 (Volumetric haze, 3D core, glass form) |

---

## 11. Accessibility (WCAG 2.2 AA) & Performance Architecture

### 11.1 Accessibility Compliance (WCAG 2.2 AA)
The platform is certified with **0 Critical and 0 Serious violations** via automated `axe-core` audits:
- **Contrast Ratios:** Primary typography (`#F4F7FA`) achieves `15.8:1` against the spatial midnight floor (`#050B17`). Secondary body copy (`#CBD5E1`) achieves `11.2:1`. Interactive buttons achieve minimum `4.6:1`.
- **Keyboard Navigation:** High-contrast skip link (`href="#main-content"`), semantic ARIA tab roles in `ArchitectureExplorer`, and accessible `<nav sr-only>` mirroring 3D satellite nodes.
- **Focus Rings:** Explicit 2px brand teal focus outline (`#22A9A2`) with 2px offset on all interactive buttons, links, inputs, and sliders.

### 11.2 Reduced Motion Strategy (`prefers-reduced-motion`)
Evaluated systematically via `getReducedMotion()`:
- 3D WebGL canvases remain unmounted.
- Same-footprint static SVG fallbacks render immediately with **CLS = 0.000**.
- T1–T10 transitions collapse to 150ms opacity cross-fades.
- Marquees and autoplays convert to wrapped static grids.
- Custom cursor is deactivated.

### 11.3 Performance Budgets
- **Lighthouse Performance Score:** 94/100 Desktop on `/`; 90/100 Mobile on `/services`.
- **LCP:** Sub-2.5s desktop (0.3s) and mobile (2.0s–2.4s).
- **CLS:** 0.000 across all viewports.
- **Async 3D Chunk:** Decoupled from critical bundle via `requestIdleCallback`; chunk budget strictly ≤ 300KB gzipped.
- **Resource Throttling:** Automatic frameloop shutdown (`frameloop="never"`) when offscreen or document is hidden.

---

## 12. Verification Guardrails & Testing Harness

1. **Motion-Health Guard (`qa/motion-health.spec.ts`):** Playwright verification suite ensuring:
   - Zero console errors or Next.js runtime exceptions.
   - 3D canvas mounts, renders non-blank pixels, and avoids canvas smears.
   - Active ScrollTriggers properly clean up without memory leaks.
   - Exactly one `<canvas>` element exists in the DOM.
   - Every cell of the Immersion Contract passes its named assertion.
2. **No Mascot Grep Test (`qa/no-mascot.spec.ts`):** Scans all files across `app/`, `components/`, `lib/`, `data/`, and `public/` for banned mascot terms (`Mascot|@rive-app|juggle|celebrate`). Must remain permanently green.
3. **ScrollTrigger Lifecycle Cleanliness:** All ScrollTrigger instances must be created inside `useGSAP` or `gsap.context`, and explicitly killed on route navigation (`ScrollTrigger.getAll().forEach(t => t.kill())`).
4. **Verification Policy:** Do not run full test or build suites on minor edits; run targeted verification only when explicit milestones or releases require it.

---

## 13. Definition of Done

A task, phase, or feature is defined as **Done** only when:
1. All requested components and routes remain within scope and follow the established tokens.
2. The 16-ridge fingerprint mark remains the central brand protagonist.
3. No cards are nested within other cards.
4. Typography satisfies the Mono Diet and maintains ≥ 12px minimum size.
5. Zero mascots, characters, or banned animation states are introduced.
6. The single shared WebGL canvas architecture is preserved with proper transparent clearing.
7. Mobile responsiveness is verified at 1440×900, 1920×1080, and 390×844.
8. Reduced-motion fallbacks render seamlessly with zero Cumulative Layout Shift (CLS = 0).
9. Code changes are reviewed and accurately reported.

---

*Ink IT Solutions — Design System v4.3 ("Fingerprint Futurism"). Precision cloud architecture meets organic ink.*
