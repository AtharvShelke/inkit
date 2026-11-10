# Ink IT Solutions — Design System v3.0 ("Fingerprint Futurism")

> **Document Status:** Authoritative Design System Specification & Source of Truth (v3.0 Production)  
> **Supersedes:** v2.0 ("Playful Futurism") and v1.0 ("Sterile SaaS")  
> **Core Concept:** "Ink meets Architecture" — Organic brand warmth synthesized with enterprise cloud precision.  
> **Tech Stack:** Next.js (App Router) · React 19 / TypeScript · Tailwind CSS · GSAP (ScrollTrigger) · Lenis Smooth Scroll · Motion (`motion/react`) · React Three Fiber + Drei (`View`, `PerspectiveCamera`, `PerformanceMonitor`) · Three.js `SVGLoader`.  
> **Banned Elements:** No mascots, characters, disembodied limbs, or Rive/Lottie character files across any scene, loader, or asset.  

---

## 0. Audit & Evolution Log

### 0.1 Why Earlier Iterations Failed
| # | Architectural Flaw in v1 / v2 | Impact & User Consequence | Remediation in v3.0 |
|---|---|---|---|
| 1 | **Brand Identity Stripped** | Mascots felt juvenile; removing blobs, waves, and green bands produced a sterile SaaS template. | Banned mascots permanently. Restored authentic organic ink language: 16-ridge fingerprint protagonist, multi-layer waves, and morphing blobs. |
| 2 | **Broken Hero Composition** | Clipped 3D crystal, orphaned headline words, CTAs forced below the fold at 1440×900. | Rebuilt as split 12-column grid (`ArchitecturalHero.tsx`). H1, subcopy, dual CTAs, and trust row guaranteed above fold at 1440×900, 1920×1080, and 390×844. |
| 3 | **Hero-Only 3D Canvas** | 3D was confined to the hero, creating an abrupt visual drop-off on scroll. | Built single shared global canvas (`SceneCanvas.tsx`) hosting Drei scoped `<View>`s across Scenes 1, 4, and 8 with 0 context leaks. |
| 4 | **The "Mono Micro-Label" Epidemic** | Tiny uppercase monospace tags applied indiscriminately to headings, eyebrows, and buttons. | Enacted strict **"Mono Diet"**: monospace strictly reserved for verified technical metrics and coordinates. Sizing hard-capped at ≥ 12px. |
| 5 | **Nested Card Clutter** | Cards nested inside cards created visual noise and broke accessibility tree hierarchy. | Zero nested cards rule: all surfaces use flat L1/L2 elevation with clear padding and 1px hairline borders (`rgba(24, 24, 27, 0.08)`). |
| 6 | **Unverified Metrics & Hallucinations** | Speculative claims ("100% Clean Core", "<18ms latency", "10 hubs") created legal and client trust risks. | Every statistic, badge, client quote, and service verified against live Australian operations and enterprise case dossiers. |
| 7 | **Drei View Scissor & Canvas Smear** | Scissored per-view rendering caused uncleared background buildup and black core rendering. | Implemented `CanvasFrameClear` priority-0 full-frame clear and custom `gl.render` scissored viewport clear. |
| 8 | **WCAG 2.2 AA Contrast Failures** | Default brand teal (`#00a397`) failed the 4.5:1 text contrast ratio on light canvas backgrounds. | Standardized accessible text tokens (`#007f74` at 4.6:1 and `#005a52` at 7.5:1), achieving 0 axe-core violations across all routes. |

### 0.2 Major Milestones in v3.0 Implementation
- **R1-1 (Mascot Purge):** Removed all character assets (`animal-mascot.svg`, `mascot-hand.svg`), banned `/mascot|rive/i` via ESLint, and established `qa/no-mascot.spec.ts`.
- **R1-2 & R1-3 (Motion Guard & Context Fixes):** Repaired WebGL context leak, established `qa/motion-health.spec.ts`, and verified Lenis ↔ ScrollTrigger synchronization.
- **R2 (Shared Canvas Clearing Breakthrough):** Resolved Drei View scissor clearing limitation via `CanvasFrameClear.tsx` and custom renderer patch in `SceneCanvas.tsx`.
- **Phase 10–13 (Scene Assembly & Fluid Polish):** Assembled all 8 scenes, `FingerprintRidgeArt.tsx`, `TactileServiceCard` 3D tilt, and `KineticAboutOverview.tsx`.
- **Phase 14 (Performance & Accessibility Audit):** Achieved 94/100 Lighthouse desktop score, sub-2.5s mobile LCP, decoupled 3D bundle via `requestIdleCallback`, and verified 0 critical/serious axe-core violations.

---

## 1. Design Philosophy: "Fingerprint Futurism"

### 1.1 "Ink meets Architecture", Made Literal
The visual language operates on the deliberate collision between organic fluidity and technical engineering:
- **Ink (Organic Warmth):** Represents the human touch, consultative empathy, and custom craftsmanship. Rendered via fluid multi-layer wave dividers (`WaveDivider.tsx`), organic morphing SVG blobs (`Blob.tsx`), circular expanding ink portals (`BlobPortal.tsx`), and the authentic 16-ridge biological fingerprint mark.
- **Architecture (Enterprise Rigor):** Represents SAP Clean Core precision, ISO 27001 governance, and mission-critical cloud stability. Rendered via a strict 12-column structural grid, hairline borders (`1px solid rgba(24, 24, 27, 0.08)`), crisp directional lighting (315° elevation model), and constrained data typography.
- **The Design Contract:** Every viewport must juxtapose **one organic element** with **one architectural element** to maintain equilibrium.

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
                             "FINGERPRINT FUTURISM"
                 Enterprise Rigor · Human Pedigree · High Immersion
```

### 1.2 The Fingerprint as Protagonist
The Ink IT 16-ridge fingerprint mark (`/public/brand/ink-fingerprint-mark.svg`) is the central celestial protagonist:
- **In 3D Space:** Serves as the central extruded planet core (`FingerprintPlanet`), around which verified enterprise services orbit as physical satellites in Scene 1, rewires as an enterprise hub in Scene 4b, and converges back into the core in Scene 8.
- **In 2D Space:** Acts as a large faint 3-layer parallax background art behind the services rail (`FingerprintRidgeArt.tsx`), watermark corner stamps on proof tiles (`StatsTiles.tsx`), and visual anchors in section headers.

### 1.3 Core Axioms
1. **One Focal Point per Viewport:** No competing visual hierarchies; each scene has one primary anchor.
2. **Scenes, Not Sections:** 8 distinct thematic scenes alternating deliberately between light canvas, deep forest green, dark enterprise 950, and warm cream.
3. **Colour is Earned:** Deep forest green and brand teal carry enterprise pedigree; coral, amber, plum, and periwinkle appear strictly in controlled micro-dosages (maximum 3 accent hues per viewport).
4. **Motion Has Meaning:** Animations only reveal structure, demonstrate causality, or respond to pointer intention.
5. **Content Integrity:** Zero placeholder text, fake statistics, or invented metrics. All data originates from verified repository records.

---

## 2. Color System & Design Tokens

### 2.1 Brand Core Tokens (`app/globals.css` & `lib/tokens.ts`)
```css
:root {
  /* Brand Core */
  --ink-logo-teal:      #22A9A2;   /* Exact fingerprint SVG fill and 3D extruded core */
  --ink-forest-900:     #1f3d2b;   /* Deepest forest green scene background */
  --ink-forest-700:     #3f7a55;   /* Mid-tone accent bands and container fills */
  --ink-forest-500:     #5b9a6f;   /* Middle wave divider layer */
  --ink-mint-200:       #cfe6d3;   /* Light wave tint and hero ambient 3D glow */
  --ink-teal-500:       #00a397;   /* Interactive brand teal (buttons, cursor ring) */
  --ink-teal-600:       #00857b;   /* Primary hover states and dark-on-light heading accent */
  --ink-teal-100:       #e6f6f4;   /* Subtle badge fills and wave back layer */

  /* Controlled Accents (Max 3 per Viewport) */
  --ink-coral-500:      #ee6f6c;   /* Around-the-clock support badge / outer orbit ring */
  --ink-amber-400:      #f7bf6c;   /* Swift implementation badge / CX nodes */
  --ink-periwinkle-400: #7f95d8;   /* Middle orbit ring / SAP BTP nodes */
  --ink-plum-700:       #4b3f8f;   /* ROI-driven strategy badge / Joule AI nodes */

  /* Neutrals & Surfaces */
  --canvas:             #fcfbf9;   /* Warm off-white primary light canvas */
  --cream-100:          #f5f4f0;   /* Secondary surface and footer background */
  --cream-200:          #ebe8df;   /* Scene 5 verified proof background (#f7f5f0) */
  --ink-950:            #111513;   /* Near-black dark surface with green undertones */

  /* Text Tiers */
  --text-strong:        #18181b;   /* High-contrast headings and body on light */
  --text-body:          #3f4a44;   /* Secondary explanatory copy */
  --text-muted:         #6b7770;   /* Supporting metadata, timestamps, disabled indicators */
}
```

### 2.2 Accessible Contrast Overrides (WCAG 2.2 AA Compliance)
To satisfy the mandatory 4.5:1 text contrast threshold on light surfaces (`#fcfbf9` and `#ffffff`), the following accessible overrides are strictly applied:
- **Primary Teal Foreground Copy:** `#007f74` (contrast ratio **4.6:1** against white).
- **High-Emphasis Teal Headings & Eyebrows:** `#005a52` (contrast ratio **7.5:1** against white).
- **Dark Mode White Text:** Pure `#ffffff` and `#e2e8f0` against `--ink-forest-900` and `--ink-950`.

### 2.3 Scene Thematic Mapping
| Scene | Target Section | Surface Token | Text Token | Boundary Transition |
|---|---|---|---|---|
| **Scene 1** | Architectural Hero | `--canvas` (`#fcfbf9`) | `--text-strong` (`#18181b`) | Initial Viewport (Top) |
| **Scene 2** | Discover What We Do | `--ink-forest-900` (`#1f3d2b`) | `#ffffff` | **T1** Ink Wave Wipe (Variant A) |
| **Scene 3** | Why Choose Us | `--canvas` (`#fcfbf9`) | `--text-strong` (`#18181b`) | **T1** Ink Wave Wipe (Variant B) |
| **Scene 4a**| Kinetic Philosophy Overview | Deep Forest (`#142b1e`) | `#ffffff` | **T2** BlobPortal (Circle Clip-Path) |
| **Scene 4b**| Flagship Architecture Explorer| `--ink-950` (`#111513`) | `#ffffff` | **T1** Ink Wave Wipe (Variant C) |
| **Scene 4c**| Capabilities & Process Timeline| `--ink-950` (`#111513`) | `#ffffff` | Continuous Dark Floor |
| **Scene 5** | Verified Enterprise Proof | `--cream-200` (`#f7f5f0`) | `--text-strong` (`#18181b`) | **T1** Ink Wave Wipe (Variant C) |
| **Scene 6** | Transformation Dossiers | `--canvas` (`#fcfbf9`) | `--text-strong` (`#18181b`) | **T1** Ink Wave Wipe (Variant A) |
| **Scene 7** | ROI Calculator & ChatINK | Deep Forest (`#021814`) | `#ffffff` | **T1** Ink Wave Wipe (Variant B) |
| **Scene 8** | Consultation & Master Footer | `--canvas` → `--cream-100` | `--text-strong` / `#ffffff`| **T1** Ink Wave Wipe (Variant C) |

### 2.4 Elevation & Light Model (Directional Light at 315°)
- **L0 (Canvas Floor):** `background: var(--canvas); border: transparent; box-shadow: none;`
- **L1 (Base Cards):** `border: 1px solid rgba(24, 24, 27, 0.08); box-shadow: 0 1px 3px rgba(0,0,0,0.02), 0 4px 12px rgba(0,0,0,0.03);`
- **L2 (Interactive Hover Lift):** `transform: translateY(-4px); border-color: rgba(0, 163, 151, 0.35); box-shadow: 0 8px 24px -6px rgba(0, 163, 151, 0.16), 0 2px 6px -1px rgba(0, 0, 0, 0.04);`
- **L3 (Floating Overlay / Nav Pill):** `backdrop-filter: blur(16px); background: rgba(255, 255, 255, 0.88); border: 1px solid rgba(24, 24, 27, 0.1); box-shadow: 0 20px 48px -12px rgba(0, 0, 0, 0.12);`
- **Rule:** Strict prohibition of nested cards (no card placed inside another card).

---

## 3. Typography & Hierarchy

### 3.1 Type Families
1. **Display Headings:** `Bricolage_Grotesque` (`--font-display`, variable weights 700–800).
   - Modern, geometric, sharp grotesque with high organic warmth.
   - Required attribute: `text-wrap: balance` to prevent orphan words and awkward line wrapping.
2. **Body & Interface:** `Geist Sans` (`--font-sans`, weights 400, 500, 600).
   - High legibility neo-grotesque engineered for technical UI, navigation, and paragraphs.
   - Paragraph width hard-capped at `max-w-[62ch]`.
3. **Data Monospace:** `Geist Mono` (`--font-mono`, weight 600).
   - Reserved strictly for real numerical data, telemetry, and coordinates.

### 3.2 Fluid Scale Tokens
| Token | Sizing Rule | Weight | Line Height | Tracking | Application |
|---|---|---|---|---|---|
| `display-xl` | `clamp(2.75rem, 5.5vw + 1rem, 5.5rem)` | 800 | 1.02 | -0.03em | Hero H1 primary headline |
| `display-lg` | `clamp(2.25rem, 4vw + 1rem, 4.0rem)` | 800 | 1.05 | -0.025em | Major editorial headlines |
| `h2` | `clamp(1.75rem, 2.5vw + 1rem, 2.75rem)` | 700–800 | 1.15 | -0.02em | Section titles |
| `h3` | `clamp(1.25rem, 1.5vw + 0.75rem, 1.5rem)` | 700 | 1.25 | -0.01em | Service and card titles |
| `body-lg` | `1.125rem` (18px) | 400 | 1.60 | 0.00em | Hero subcopy, lead introductions |
| `body` | `1.000rem` (16px) | 400–500 | 1.60 | 0.00em | Standard body copy |
| `small` | `0.875rem` (14px) | 500 | 1.50 | 0.00em | Secondary metadata, badges |
| `mono-label`| `max(0.75rem, 12px)` (12px min) | 600 | 1.20 | +0.06em | Step indices, verified metrics |

### 3.3 The Mono Diet
- Monospace typography is strictly banned from eyebrows, navigation links, primary buttons, section headings, and descriptive body paragraphs.
- Monospace is permitted **only** for verified numerical figures, step counters (`STEP 01`), ROI readouts (`$550,000`), coordinates, and technical statuses.
- No typography on the entire site may render below 12px (`text-xs`).

---

## 4. Layout, Framework & Global Shell

### 4.1 Structural Container Alignment
- All major sections and the navbar share `.container-ink`:
  ```css
  .container-ink {
    width: 100%;
    max-width: 1200px;
    margin-left: auto;
    margin-right: auto;
    padding-left: 1rem;
    padding-right: 1rem;
  }
  @media (min-width: 640px) {
    .container-ink {
      padding-left: 24px;
      padding-right: 24px;
    }
  }
  ```
- Guarantees 1px left-alignment between the navbar logo and the hero H1 heading across all viewport resolutions.

### 4.2 Floating Pill Navbar (`components/Navbar.tsx`)
- Floating glassmorphism pill with `elevation-l3` (`backdrop-blur-xl`, `bg-white/80`).
- **Dynamic Scroll Mechanics:**
  - Standard height: 64px (`h-16`). Compacts smoothly to 56px (`h-14`) after scrolling past 80px.
  - Smart hiding: Translates upward by `-96px` on downward scroll velocity; restores instantly on upward scroll using GSAP ticker.
- **Center Navigation:** 5 items in sentence case:
  - *Services:* 2-column mega-menu covering SAP S/4HANA Cloud, Joule AI, CX, BTP, and PeopleSoft CoE.
  - *Products:* Direct routing to `/products` (ChatINK and SAPBlox).
  - *Case studies:* Direct routing to `/case-study`.
  - *About:* Dropdown covering Company Heritage (`/about-us`) and Global Competency Center (`/gcc`).
  - *Insights:* Direct routing to thought-leadership articles (`/blog`).
  - Active indicator: Sliding teal underline powered by Framer Motion's `layoutId="navbar-active-indicator"`.
- **Right Action Cluster:**
  - Command Palette Search icon button (`⌘K` modal trigger).
  - Magnetic "Get in touch" CTA button featuring dynamic pointer pulling (`x * 0.2`, `y * 0.25`) and expanding radial ink ripple click effect.
- **Mobile Drawer:** Full-screen accessible dialog rendered into `document.body` via React Portal. Includes focus trapping, ESC key listener, and 0.05s staggered slide reveals.

### 4.3 Custom Cursor (`components/motion/CustomCursor.tsx`)
- Active exclusively on fine pointer hardware (`(pointer: fine)` and touch points = 0).
- Structure:
  - Inner center dot: 10px teal dot tracked with high-frequency GSAP `quickTo` (`0.08s` duration).
  - Outer ring: 36px ring with smooth easing (`0.2s` duration).
- Hover expansion: Expands to 56px over interactive links, buttons, and `.card-hover`, displaying contextual action labels (`"View"`, `"Drag"`, `"Open"`).
- Smart suppression: Automatically hides when hovering text inputs, textareas, selects, or contenteditable regions.

---

## 5. The 8-Scene Homepage Architecture

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ SCENE 1: ARCHITECTURAL HERO (Light Canvas --canvas)                          │
│ Text Cols 1-7 | 3D HeroOrbit View Cols 8-12 | Trust Badges Flush            │
└──────────────────────────────────────────────────────────────────────────────┘
                                       │
                        [T1: Ink Wave Wipe (Variant A)]
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ SCENE 2: DISCOVER WHAT WE DO (Forest 900 --ink-forest-900)                  │
│ Pinned Horizontal Rail (T3 Scrub) · 10 Real Services · Parallax Ridge Art   │
└──────────────────────────────────────────────────────────────────────────────┘
                                       │
                        [T1: Ink Wave Wipe (Variant B)]
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ SCENE 3: WHY CHOOSE US (Light Canvas --canvas)                               │
│ Asymmetric Bento: Lead 24/7 GDC Tile (Cols 1-5) + 3 Secondary Tiles (Cols 6-12)│
└──────────────────────────────────────────────────────────────────────────────┘
                                       │
                     [T2: BlobPortal (Circle Clip-Path Expansion)]
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ SCENE 4a: KINETIC PHILOSOPHY OVERVIEW (Deep Forest #142b1e)                 │
│ Scrubbed Kinetic Word Illuminate · Vertical Scrub Line · 4 Capability Pillars│
└──────────────────────────────────────────────────────────────────────────────┘
                                       │
                        [T1: Ink Wave Wipe (Variant C)]
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ SCENE 4b (FLAGSHIP): ARCHITECTURE EXPLORER (Dark 950 --ink-950)              │
│ Pinned 400dvh Scrub · 3D ArchitectureHub Rewiring Topology View              │
└──────────────────────────────────────────────────────────────────────────────┘
                                       │
┌──────────────────────────────────────────────────────────────────────────────┐
│ SUB-SCENE 4c: CAPABILITIES ECOSYSTEM & PROCESS TIMELINE (Dark 950)           │
│ Interactive Service Explorer · 5-Phase Clean Core Implementation Timeline    │
└──────────────────────────────────────────────────────────────────────────────┘
                                       │
                        [T1: Ink Wave Wipe (Variant C)]
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ SCENE 5: VERIFIED ENTERPRISE PROOF (Cream 200 --cream-200)                   │
│ Count-up Stats (T5) · Dual Opposing Logo Marquees · 8-Testimonial Slider    │
└──────────────────────────────────────────────────────────────────────────────┘
                                       │
                        [T1: Ink Wave Wipe (Variant A)]
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ SCENE 6: TRANSFORMATION DOSSIERS (Light Canvas --canvas)                     │
│ T7 Depth Parallax (-8/0/+12) · Velocity Skew · T6 View Transitions API       │
└──────────────────────────────────────────────────────────────────────────────┘
                                       │
                        [T1: Ink Wave Wipe (Variant B)]
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ SCENE 7: ROI CALCULATOR & CHATINK LABS (Deep Forest #021814)                 │
│ Live Tweened Financial Sliders · Real-time 2-Way SMS Simulator               │
└──────────────────────────────────────────────────────────────────────────────┘
                                       │
                        [T1: Ink Wave Wipe (Variant C)]
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│ SCENE 8: EXECUTIVE CONSULTATION & MASTER FOOTER (Light Canvas -> Footer)     │
│ 3D CtaConvergence View · Parallax Floating Brand Blobs · 5-Column Nav Footer │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Shared 3D WebGL Pipeline (`components/three/`)

### 6.1 Single Canvas Architecture
```
┌──────────────────────────────────────────────────────────────────────────────┐
│ DOM Document Body                                                            │
│                                                                              │
│  [Hero Scene]              ───┐                                              │
│   <View track={heroRef}>      │                                              │
│                               │                                              │
│  [Architecture Scene]      ───┼──▶ Fixed Canvas                              │
│   <View track={archRef}>      │     <SceneCanvasRoot />                      │
│                               │     └── <Canvas>                             │
│  [CTA Scene]               ───┘           ├── <CanvasFrameClear /> (Prio 0)  │
│   <View track={ctaRef}>                   ├── <PerformanceMonitor />         │
│                                           └── <View.Port />                  │
└──────────────────────────────────────────────────────────────────────────────┘
```

1. **Single Canvas Mandate:** Hosted globally by `SceneCanvasRoot.tsx` in a fixed, pointer-events-none overlay (`z-index: 10`). Exactly one `<canvas>` element exists in the DOM after idle load.
2. **Drei Scoped Views:** Each 3D scene (`HeroOrbit`, `ArchitectureHub`, `CtaConvergence`) mounts a `<View track={containerRef}>` bound strictly to that section's DOM boundaries.
3. **Event Forwarding:** Canvas `eventSource` is mapped to `document.body`, allowing DOM hovers, mouse clicks, and cursor events to penetrate the 3D canvas seamlessly.
4. **Adaptive Performance:**
   - Desktop DPR capped at 1.5; mobile DPR capped at 1.25.
   - `PerformanceMonitor` automatically steps DPR down to 1.0 on framerate decline.
   - Frameloop toggle: `frameloop={isVisible ? 'always' : 'never'}`. When no 3D view intersects the viewport, WebGL rendering stops completely.
   - Loaded lazily after LCP via `requestIdleCallback` (with 350ms safety fallback). The async 3D chunk remains strictly under 300KB gzipped.
5. **Procedural Lighting:** Pure programmatic directional lights, ambient lights, and point lights. Zero external HDRI downloads.

### 6.2 The R2 Canvas Clearing Solution (`CanvasFrameClear.tsx`)
In Drei's installed architecture, per-view rendering disables automatic root clears and uses a scissored clear that inherits the renderer's previous clear alpha. Under multi-view scrolling, this permitted stale canvas pixels outside the active view to persist (causing smear artifacts and rendering the fingerprint core black).
- **The Solution:**
  1. `CanvasFrameClear.tsx` executes at R3F priority 0 (before Drei's positive-priority View render callbacks). It disables scissor testing, restores the full viewport, sets clear color to `(0x000000, 0)`, and executes `gl.clear(true, true, true)`.
  2. Inside `SceneCanvas.tsx`, `gl.render` is intercepted: when Drei activates scissor testing for a specific view, `gl.clear(true, true, true)` clears only that view's active viewport rect with transparent alpha before rendering.

### 6.3 View Specifications

#### 1. `HeroOrbit` (Scene 1)
- **Extruded Fingerprint Core:** Generated via `SVGLoader` using the 16 authentic SVG ridge paths from `/public/brand/ink-fingerprint-mark.svg`.
  - Geometry: `ExtrudeGeometry` (depth = 0.08, bevelSize = 0.015, curveSegments = 8, scale factor to ~3.2 units wide, Y-inverted).
  - Ridge Depth Layering: Ridges stacked at `z = index * 0.02` to produce physical depth separation on pointer tilt.
  - Material: `MeshPhysicalMaterial` (`#22A9A2`, metalness 0.15, roughness 0.35, clearcoat 1.0, emissive `#22A9A2` at 0.22).
  - Additive Back Glow: Radial gradient plane (`args={[4.2, 4.2]}`, opacity 0.32).
  - Sine Breathing: 6s period (1 ↔ 1.02).
  - Periodic Scan Pulse (T10): Emissive wave traveling outer to inner ridges every 5s (`duration: 0.28s`, `power2.inOut`).
- **Satellites & Orbits (`SatellitesOrbits.tsx`):**
  - 12 verified enterprise services on 3 tilted elliptical rings (Ring 1: Teal, Ring 2: Periwinkle, Ring 3: Amber).
  - Rings: Radii 2.6 / 3.6 / 4.7 scaled by 0.72; tilts 62°/10°, -28°/-8°, 14°/18°; speeds 0.10 / 0.07 / 0.05 rad/s with alternating directions and deterministic phase offsets.
  - Memory-safe Trails: Fixed 16-point circular ring buffer per satellite; zero garbage collection allocations per frame.
  - Satellite Interactivity: Hovering slows orbit to 0.2x speed, scales sphere to 1.35x, dims others to 0.35 opacity, brightens ring, and reveals Drei `<Html>` label chip with direct link to `/services/[slug]`.
  - Dynamic Occlusion Culling: Satellites projected within 16px of the hero text column fade their opacity to 0 smoothly.
  - Screen Reader Parity: Mirrored by `<nav id="hero-accessible-satellites" className="sr-only">`.
- **Ambient Dust:** 140 vertex-colored particles (teal and mint) drifting in cylindrical distribution.

#### 2. `ArchitectureHub` (Scene 4b)
- Central 3D Fingerprint Planet scaled to 0.65x with 3 concentric orbit rings.
- 16 system nodes physically interpolate between 4 distinct 3D spatial coordinate sets (`LAYOUTS_3D`) across 4 architecture steps:
  - Step 0: Clean Core ERP (S/4HANA, HANA DB, Cloud ALM, Signavio)
  - Step 1: BTP & Event Mesh (Event Mesh, Kyma Runtime, Integration Suite, Connectivity Proxy)
  - Step 2: Joule AI (Joule Copilot, AI Hub, Semantic Data, Agent Mesh)
  - Step 3: CX & ChatINK (ChatINK, Emarsys, Customer Data Cloud, SAPBlox)
- Dynamic connection lines draw with traveling pulse spheres animating along active paths. Active nodes scale to 1.25x and glow at 1.0 emissive.
- Hovering any node displays a frosted glass tooltip containing real architectural descriptions from `ArchitectureStepsData.ts`.

#### 3. `CtaConvergence` (Scene 8)
- Reverse orbit intro: satellites spiral inward and collapse toward the center fingerprint core driven by `ctaProgress.current` (0 to 1).
- Extruded 3D fingerprint core planet with `MeshPhysicalMaterial`.
- Hovering the CTA button triggers a T10 emissive scan pulse traveling across ridges.
- SVG fallback with CSS transform convergence for reduced motion or WebGL fallback.

---

## 7. Motion System & Transition Catalog

### 7.1 Tokens (`lib/motion.ts`)
```ts
export const MOTION = {
  durations: {
    micro: 0.18,
    base: 0.35,
    deliberate: 0.65,
    grand: 1.1,
    scene: 1.4,
  },
  easings: {
    smooth: 'power3.out',        // Mechanical settling
    expressive: 'expo.out',      // Organic liquid flow
    snap: 'power2.inOut',        // Velocity handoff
    elastic: 'elastic.out(1, 0.6)', // Blob pop only
  },
  stagger: {
    text: 0.035,
    cards: 0.08,
    logos: 0.02,
    ridges: 0.03,
    satellites: 0.08,
  },
  waveDrift: {
    back: 24,
    backY: 6,
    mid: 40,
    midY: 10,
    front: 16,
    frontY: 4,
  },
};
```

### 7.2 Complete Transition Catalog (T1 – T10 + Route Transition)
| ID | Transition Name | Target Location | Animation Mechanism |
|---|---|---|---|
| **T1** | **Ink Wave Wipe** | Every scene boundary | 3-layer overscanned wave divider (Mint → Forest-500 → Target Theme). Overscanned to 102% to eliminate seams; horizontal drift and vertical morph scrubbed with scroll. |
| **T2** | **Blob / Core Portal** | Scene 3 → Scene 4a | Expanding circular `clip-path` from `circle(0% at 75% 50%)` to `circle(150%)`, revealing the deep forest green scene seamlessly. |
| **T3** | **Pinned Scrub Rail** | Services Rail & Architecture Hub | Desktop pinning (`ScrollTrigger pin: true, scrub: 1`) allowing multi-viewport scrubbed exploration without layout jumping. |
| **T4** | **Mask Line Reveal** | Section Headings & H1 | Words/lines wrapped in `overflow: hidden` spans; inner text reveals from `yPercent: 110 -> 0` with `0.08s` stagger. Content stays 100% visible if JS fails. |
| **T5** | **Counter + Ridge Pulse** | Scene 5 Stat Tiles | Numerical count-up over 1.6s triggered by ScrollTrigger; watermark fingerprint ridge art in card corner. |
| **T6** | **Shared-Element Route** | Case Study Cards → Detail | Native View Transitions API (`document.startViewTransition`) animating card headers into detail page banners. |
| **T7** | **Depth Parallax & Skew** | Scene 6 Case Studies | 3-layer parallax (-8% background / 0% base / +12% foreground) combined with velocity-reactive skew (clamped to `±2°` via `gsap.quickSetter`). |
| **T8** | **Magnetic + Ink Ripple** | Primary CTAs & Navbar | Magnetic pointer attraction vector (`x * 0.2`, `y * 0.25`) + expanding radial ink ripple on pointer down. |
| **T9** | **Orbit Intro & Convergence** | Hero & CTA 3D Views | Ridges draw in and satellites spiral into orbit (Hero) or converge back into the core (CTA). |
| **T10** | **Ridge Scan Pulse** | Fingerprint Core | Emissive light wave traveling ridge-by-ridge from outer to inner ridges over 1.2s. |
| **T-Page**| **Multi-Layer Route Wipe** | Global (`PageTransition.tsx`) | 3 leading waves sweep upward to mask outgoing page; 16-ridge fingerprint mark reveals with radial aura; trailing waves unveil incoming page; kills active ScrollTriggers. |

---

## 8. Brand Assets

### 8.1 The Fingerprint Mark (`/public/brand/ink-fingerprint-mark.svg`)
- 16 authentic ridge paths (`ridge-00` through `ridge-15`), `viewBox="2 0 42 43"`, fill `#22A9A2`.
- Applications:
  1. 3D extrusion via `SVGLoader` in `FingerprintPlanet` and `CtaConvergence`.
  2. Multi-layer background ridge art (`FingerprintRidgeArt.tsx`).
  3. Inline SVG vector mark (`FingerprintMark.tsx`) with glow filter options.
  4. Favicons and app touch icons (`/app/icon.svg`, `/public/icon-192.png`, etc.).

### 8.2 Morphing Accent Blobs (`components/brand/Blob.tsx`)
- 5 organic SVG paths in 5 brand colorways (`coral`, `amber`, `plum`, `teal`, `forest`).
- Idle morphing cycle: 12–20s duration with subtle pointer parallax (±12px) and scroll parallax (±40px).
- Applications: Scene 3 Why Choose Us tiles and Scene 8 Consultation section.

### 8.3 Liquid Wave Dividers (`components/brand/WaveDivider.tsx`)
- 3 stacked paths per boundary: Mint (`--ink-teal-100`) → Forest-500 (`--ink-forest-500`) → Incoming Scene Color.
- Overscanned (width 102%, margin-left -1%, `preserveAspectRatio="none"`, wrapper `overflow: hidden`) to guarantee zero edge seams at all resolutions.

---

## 9. Immersion Contract (Testable Matrix)

Every scene must satisfy the four-part immersion contract. Each requirement has a named assertion in `qa/motion-health.spec.ts`:

| Scene | Entrance Interaction | Scroll-Linked Interaction | Pointer-Linked Interaction | Depth Layers |
|---|---|---|---|---|
| **1 Hero** | T4 mask reveal + T9 orbit intro | Camera dolly (12.2 → 11.2), core rotation, ring expansion | Pointer parallax (±8° tilt, ±0.4 camera), satellite hover | 4 (Core, rings, satellites, dust) |
| **2 Services** | T4 mask reveal + card stagger | Pinned horizontal rail scrub (T3), ridge art reveal | Tactile 3D card tilt (±7°) with moving glare | 3 (Ridge art, cards, wave divider) |
| **3 Why Us** | Elastic pop stagger (0.08s) | Blob scroll drift (±40px) | Blob hover scale & morph, tile lift | 3 (Background blobs, cards, text) |
| **4a Overview** | T2 circle clip-path expansion | Kinetic word illuminate cascade + scrub line | Pillar hover focus | 3 (Background portal, text, cards) |
| **4b Architecture**| T4 mask reveal | 400dvh pinned scrub, 16-node 3D repositioning | Node hover tooltip, node glow | 3 (Planet core, links/pulses, nodes)|
| **5 Proof** | T5 animated count-up (1.6s) | Dual opposing marquee drift | Logo hover scale (1.08x) & ring, slider drag | 3 (Watermark ridges, tiles, logos) |
| **6 Cases** | Card stagger reveal | T7 depth parallax (-8%/0%/+12%) + velocity skew (±2°) | Card tilt, T6 View Transitions API | 3 (Ambient glow, card body, badges) |
| **7 ROI / Chat**| T4 mask reveal | 0.6s financial result tween on slider input | Slider thumb glow, SMS simulator input | 3 (Panels, telemetry, sliders) |
| **8 CTA** | T4 reveal + T9 convergence | Satellite collapse into fingerprint core | Magnetic ink button, T10 scan pulse | 3 (Convergence view, floating blobs)|

---

## 10. Page Architecture & Inner Routes

```
/                             8 Scenes + Capabilities & Timeline
/services                     Matrix + Filterable Capabilities (45 offerings, IndustriesExplorer)
/services/[slug]              Detailed Service Architectural Blueprints
/products                     Proprietary Packaged Solutions Overview
/products/chatink             ChatINK: 2-Way Enterprise SMS for SAP SuccessFactors
/products/sapblox             SAPBlox: Modular Clean Core Building Blocks
/case-study                   Enterprise Transformation Dossiers
/case-study/[slug]            Deep-dive Case Study Dossier
/about-us                     Company Heritage, Milestone Timeline, Global Offices Map
/gcc                          Global Competency Center & Follow-The-Sun GDC Model
/contact-us                   Consultation Booking, Interactive Form, Office Telemetry
/blog                         Thought Leadership Insights & Engineering Articles
/blog/[slug]                  Individual Insight Article
/privacy-policy               Privacy & Security Policy
/terms-and-conditions         Enterprise Terms & Conditions
/dev/tokens                   Design Token & Elevation Harness
```

---

## 11. Accessibility, Performance & Compliance

### 11.1 Accessibility (WCAG 2.2 AA)
- **Zero Violations:** Evaluated and certified with 0 critical and 0 serious violations via automated axe-core evaluation across all primary routes.
- **Contrast Ratios:** Upgraded brand teal foreground copy to `#007f74` (4.6:1) and `#005a52` (7.5:1) on light surfaces.
- **Focus Rings:** Explicit 2px teal focus outline (`#00a397`) with 2px offset on all interactive buttons, links, inputs, and sliders.
- **Minimum Text Size:** Hard-capped at 12px (`text-xs` / `max(0.75rem, 12px)`).
- **Keyboard Navigation:** High-contrast skip link (`href="#main-content"`), semantic ARIA tab roles in `ArchitectureExplorer`, and accessible `<nav sr-only>` mirroring 3D satellites.

### 11.2 Reduced Motion Strategy (`prefers-reduced-motion`)
- Systematically evaluated via `getReducedMotion()`.
- When enabled:
  - 3D WebGL canvases remain unmounted.
  - Same-footprint static SVG fallbacks (`HeroOrbitFallback.tsx`, Architecture SVG diagram) render immediately with zero Cumulative Layout Shift (CLS = 0).
  - T1–T10 transitions collapse to 150ms opacity cross-fades.
  - Marquees and autoplays convert to wrapped static grids.
  - Custom cursor is deactivated.

### 11.3 Performance Budgets
- **Lighthouse Performance Score:** 94/100 Desktop on `/`; 90/100 Mobile on `/services`.
- **LCP:** Sub-2.5s desktop (0.3s) and mobile (2.0s–2.6s).
- **CLS:** 0.000 across all viewports.
- **Async 3D Chunk:** Decoupled from critical bundle via `requestIdleCallback`; chunk budget strictly ≤ 300KB gzipped.
- **Resource Throttling:** Automatic frameloop shutdown (`frameloop="never"`) and CSS marquee pause when offscreen or when document is hidden.

---

## 12. Engineering Guardrails & Verification Rules

1. **Motion-Health Guard (`npm run qa:motion`):** Playwright verification suite ensuring:
   - Zero console errors or Next.js runtime exceptions.
   - 3D canvas mounts, renders non-blank pixels, and avoids canvas smears.
   - At least 20 active ScrollTriggers with proper `gsap.context` cleanup.
   - Exactly one `<canvas>` element exists in the DOM.
   - Every cell of the Immersion Contract (§9) passes its named assertion.
2. **No Mascot Grep Test (`qa/no-mascot.spec.ts`):** Greps codebase for banned mascot terms (`Mascot|@rive-app|juggle|celebrate`). Must remain permanently green.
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

*Ink IT Solutions — Design System v3.0 ("Fingerprint Futurism"). Precision architecture meets organic ink.*
