# Ink IT Solutions — Comprehensive Implemented Design Architecture

> **Document Type:** Production Design System & Architectural Implementation Dossier  
> **Design Codename:** "Fingerprint Futurism" (v3.0)  
> **Tech Stack:** Next.js (App Router) · React 19 / TypeScript · Tailwind CSS · GSAP (ScrollTrigger) · Lenis Smooth Scroll · Motion (`motion/react`) · React Three Fiber + Drei (`View`) · Three.js `SVGLoader`  
> **Brand Mark:** 16-Ridge Fingerprint Vector (`#22A9A2`, `/public/brand/ink-fingerprint-mark.svg`)  
> **Compliance & Guardrails:** WCAG 2.2 AA · ISO/IEC 27001:2022 ISMS · No Mascot / No Character Art Policy  

---

## 1. Executive Summary & Core Design Philosophy

The Ink IT Solutions website redesign embodies **"Fingerprint Futurism"** — a synthesis of enterprise cloud precision and organic brand warmth under the organizing concept of **"Ink meets Architecture"**:

- **"Ink" (Organic Warmth):** Organic morphing shapes, multi-layered liquid wave dividers, circular ink-bleed portals, and the signature 16-ridge biological fingerprint mark.
- **"Architecture" (Enterprise Rigor):** Strict 12-column structural grid, hairline borders (`1px solid rgba(24, 24, 27, 0.08)`), constrained typography, orbital paths, and monospace notation reserved exclusively for verified metrics.
- **The Fingerprint as Protagonist:** The 16-ridge Ink IT fingerprint mark is the hero celestial body. In 3D space, it serves as the central "planet core", with enterprise capabilities (SAP S/4HANA, Joule AI, BTP Integration, CX) orbiting as physical satellites. In 2D space, it appears as watermarks, corner aura badges, and section anchors.
- **Anti-Gimmick Guarantee:** Cartoon characters, mascots, floating disembodied limbs, and playful animation presets (`juggle`, `celebrate`) are permanently banned across all components, lint rules, and test suites.

```
       ORGANIC ("Ink")                  PRECISE ("Architecture")
 ┌───────────────────────────┐      ┌─────────────────────────────┐
 │ • Morphing Blobs          │  +   │ • Strict 12-Column Grid     │
 │ • Multi-layer Wave Wipes  │      │ • Single WebGL Canvas       │
 │ • 16-Ridge Fingerprint    │      │ • Pinned ScrollTriggers     │
 │ • Radial Ink-Bleed Portals│      │ • Restricted Monospace Data │
 └───────────────────────────┘      └─────────────────────────────┘
                │                                  │
                └─────────────────┬────────────────┘
                                  ▼
                     "FINGERPRINT FUTURISM"
        Enterprise Trust · Technical Pedigree · High Immersion
```

---

## 2. Color System & Design Tokens

Tokens are declared in `app/globals.css` and mapped to Tailwind CSS utilities via the `@theme inline` block.

### 2.1 Brand Core Palette
| Token Variable | Hex Code | Purpose & Application |
|---|---|---|
| `--ink-logo-teal` | `#22A9A2` | Exact fingerprint brand mark color, 3D extruded core, emissive glows |
| `--ink-teal-500` | `#00a397` | Primary buttons, interactive links, custom cursor ring |
| `--ink-teal-600` | `#00857b` / `#007f74` | Hover/active interactive states, dark-on-light contrast text |
| `--ink-teal-100` | `#e6f6f4` | Subtle badge backgrounds, wave back layer |
| `--ink-forest-900` | `#1f3d2b` & `#142b1e` | Deepest scene background for Scenes 2, 4, 7 |
| `--ink-forest-700` | `#3f7a55` | Hero accent band and mid-tone container fills |
| `--ink-forest-500` | `#5b9a6f` | Middle layer of liquid wave boundary dividers |
| `--ink-mint-200` | `#cfe6d3` | Soft ambient radial glow behind hero 3D and back wave tint |

### 2.2 Accents (Controlled Dosage — Max 3 per Viewport)
| Token Variable | Hex Code | Semantic Role |
|---|---|---|
| `--ink-coral-500` | `#ee6f6c` / `#ff6f59` | Around-the-clock support badge, urgent alerts, outer satellite ring |
| `--ink-amber-400` | `#f7bf6c` / `#f59e0b` | Swift implementation badge, CX & Commerce architecture nodes |
| `--ink-periwinkle-400` | `#7f95d8` / `#38bdf8` | Middle satellite ring, SAP BTP Integration Suite nodes |
| `--ink-plum-700` | `#4b3f8f` / `#a78bfa` | ROI-driven strategy badge, SAP Joule Generative AI nodes |

### 2.3 Neutrals & Theme Surfaces
| Token Variable | Hex Code | Surface Context |
|---|---|---|
| `--canvas` | `#fcfbf9` | Primary light scene background (warm off-white) |
| `--cream-100` | `#f5f4f0` | Footer background, subtle panel fills |
| `--cream-200` | `#ebe8df` / `#f7f5f0` | Scene 5 (Verified Proof & Testimonials) surface |
| `--ink-950` | `#111513` / `#020d0b` | Scene 4 (Zero-Debt Architecture Explorer) surface |
| `--text-strong` | `#18181b` | Primary high-contrast body & heading text on light |
| `--text-body` | `#3f4a44` | Secondary explanatory paragraph copy |
| `--text-muted` | `#6b7770` | Supporting metadata, timestamps, disabled indicators |

### 2.4 Elevation & Light Model
- **L1 (Base Cards):** `border: 1px solid rgba(24, 24, 27, 0.08); box-shadow: 0 1px 3px rgba(0,0,0,0.02), 0 4px 12px rgba(0,0,0,0.03);`
- **L2 (Interactive Lift):** `transform: translateY(-4px); box-shadow: 0 8px 24px -6px rgba(0, 163, 151, 0.16); border-color: rgba(0, 163, 151, 0.35);`
- **L3 (Floating Surfaces):** `backdrop-filter: blur(16px); background: rgba(255, 255, 255, 0.80); box-shadow: 0 20px 48px -12px rgba(0, 0, 0, 0.12);`
- **Rule:** Strict prohibition of nested cards (no card placed inside another card).

---

## 3. Typography & Hierarchy

Implemented using Next.js Google Fonts in `app/layout.tsx`:
1. **Display Headings:** `Bricolage_Grotesque` (`--font-display`, weights 700–800)
   - Sharp, bold, modern geometric typography designed for high-impact readability.
   - Text balancing applied via `text-wrap: balance` to prevent awkward line breaks and orphan words.
2. **Body & Interface:** `Geist Sans` (`--font-sans`, weights 400, 500, 600)
   - Neutral, readable sans-serif for UI controls, navigation labels, and descriptions.
   - Paragraph width constrained to `max-w-[62ch]` for optimal reading fatigue management.
3. **Restricted Data Monospace:** `Geist Mono` (`--font-mono`, weight 600)
   - **The Mono Diet:** Strictly barred from eyebrows, headings, buttons, or navigation.
   - Allowed only for real metrics: latency, step codes (`STEP 01`), percentages (`45%`), user counts, and coordinates.
   - Minimum font size hard-capped at 12px (`max(0.75rem, 12px)`).
4. **Eyebrows:** Geist Sans 600, 13px, sentence case, styled with a small teal dot or brand icon.

---

## 4. Layout, Framework & Global Shell

### 4.1 Grid & Shared Alignment
- `.container-ink`: Applied to both the floating navbar and hero section container (`max-width: 1200px` / `1280px`, fluid padding `clamp(16px, 4vw, 24px)`).
- Guarantees exact 1px left-alignment between the navbar logo and the hero H1 heading across all viewport widths.

### 4.2 Floating Navbar (`components/Navbar.tsx`)
- Floating pill header with `elevation-l3` glassmorphism (`backdrop-blur-xl`, `bg-white/80`).
- **Scroll Behavior:**
  - Compacts from height `64px` (`h-16`) to `56px` (`h-14`) once scrolled past 80px.
  - Automatically translates upward (`-96px`) on downward scroll; restores smoothly on upward scroll using GSAP ticker.
- **Center Navigation:** 5 items in sentence case:
  - *Services:* 2-column mega-menu featuring SAP S/4HANA Cloud, Joule AI, CX, BTP, and PeopleSoft.
  - *Products:* Direct routing to ChatINK and SAPBlox.
  - *Case studies:* Direct routing to enterprise dossiers.
  - *About:* Dropdown covering Company Heritage and Global Competency Center (GCC Hub).
  - *Insights:* Direct routing to the thought-leadership editorial blog.
  - Active links feature a sliding teal underline powered by Framer Motion's `layoutId="navbar-active-indicator"`.
- **Right Utilities:**
  - Command Palette Search icon (`⌘K` modal trigger).
  - Primary Magnetic "Get in touch" CTA button featuring dynamic pointer pulling (`x * 0.2`, `y * 0.25`) and expanding radial ink-fill click ripple.
- **Mobile Experience:** Full-screen dialog overlay rendered into `document.body` via React Portal. Includes focus trapping, ESC key listener, and 0.05s staggered slide reveals.

### 4.3 Custom Cursor (`components/motion/CustomCursor.tsx`)
- Only mounts when fine pointer hardware is detected (`(pointer: fine)` and touch points = 0).
- Structure:
  - Center: 10px teal dot tracked with high-frequency GSAP `quickTo` (`0.08s` duration).
  - Outer: 36px ring with smooth easing (`0.2s` duration).
- **Interactive State:** Over links, buttons, and `.card-hover`, the ring expands to 56px with a semi-transparent teal wash and displays contextual action labels (`"View"`, `"Drag"`, `"Open"`).
- **Smart Suppression:** Instantly hides when hovering text inputs, textareas, selects, or contenteditable regions.

---

## 5. The 8-Scene Homepage Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│ SCENE 1: ARCHITECTURAL HERO (Light Canvas --canvas)                     │
│ Text Cols 1-7 | 3D HeroOrbit View Cols 8-12                            │
└─────────────────────────────────────────────────────────────────────────┘
                                   │
                    [T1: Ink Wave Wipe (Variant A)]
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ SCENE 2: DISCOVER WHAT WE DO (Forest 900 --ink-forest-900)             │
│ Pinned Horizontal Services Rail (T3 Scrub) · 10 Real Services           │
└─────────────────────────────────────────────────────────────────────────┘
                                   │
                    [T1: Ink Wave Wipe (Variant B)]
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ SCENE 3: WHY CHOOSE US (Light Canvas --canvas)                          │
│ 4-Up Blob Feature Tiles (Coral, Amber, Plum, Teal)                      │
└─────────────────────────────────────────────────────────────────────────┘
                                   │
                 [T2: BlobPortal (Circle Clip-Path Expansion)]
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ SCENE 4a: KINETIC ABOUT & PHILOSOPHY (Forest 900)                       │
│ Scroll-scrubbed Kinetic Word Illuminate · 4 Capability Pillars          │
└─────────────────────────────────────────────────────────────────────────┘
                                   │
                    [T1: Ink Wave Wipe (Variant C)]
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ SCENE 4b (FLAGSHIP): ARCHITECTURE EXPLORER (Dark 950 --ink-950)         │
│ Pinned 400dvh Scrub · 3D ArchitectureHub Rewiring Topology View         │
└─────────────────────────────────────────────────────────────────────────┘
                                   │
                    [T1: Ink Wave Wipe (Variant C)]
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ SCENE 5: VERIFIED ENTERPRISE PROOF (Cream 200 --cream-200)              │
│ Count-up Stats (T5) · Dual Opposing Logo Marquees · Testimonial Slider  │
└─────────────────────────────────────────────────────────────────────────┘
                                   │
                    [T1: Ink Wave Wipe (Variant A)]
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ SCENE 6: TRANSFORMATION DOSSIERS (Light Canvas --canvas)                │
│ T7 Depth Parallax (-8/0/+12) · Velocity Skew · T6 View Transitions API  │
└─────────────────────────────────────────────────────────────────────────┘
                                   │
                    [T1: Ink Wave Wipe (Variant B)]
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ SCENE 7: ROI CALCULATOR & CHATINK LABS (Deep Forest --ink-forest-900)   │
│ Live Tweened Financial Sliders · Real-time 2-Way SMS Simulator          │
└─────────────────────────────────────────────────────────────────────────┘
                                   │
                    [T1: Ink Wave Wipe (Variant C)]
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ SCENE 8: CONSULTATION & CTA (Light Canvas --canvas -> Footer)           │
│ 3D CtaConvergence View · Parallax Floating Brand Blobs · Master Footer  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

### Detailed Scene Breakdown

#### Scene 1: Architectural Hero (`ArchitecturalHero.tsx`)
- **Theme:** Light Canvas (`--canvas`) with soft mint radial aura behind the 3D visual.
- **Left Column (Cols 1–7):**
  - Eyebrow: *"Precision enterprise architecture"*.
  - H1: Balanced 3-line heading (*"Your customers and employees deserve better. Let’s do it together."*). Revealed via T4 MaskLines (`yPercent: 110 -> 0`, stagger `0.08s`).
  - Subcopy: Clean Core, Joule AI, and SAP BTP mentions (max `52ch`).
  - Action Row: Primary InkButton (*"Explore our offerings"*) + Secondary Outline Button (*"Book a consultation"*).
  - Trust Row: Aligned SAP Gold Partner emblem and official ISO/IEC 27001:2022 certified badge (flush 40px height with 1px divider).
- **Right Column (Cols 8–12):**
  - Hosts the 3D `HeroOrbit` canvas view. No card borders, no backgrounds — pure WebGL blending.
  - CSS mask gradient (`transparent` until 38% width, solid by 58%) prevents 3D satellites from occluding headline text.
- **Scroll Tracking:** Camera dollies from z=12.2 to z=8.5, core rotates to 28°, and satellites scale up by 25%.

#### Scene 2: Discover What We Do (`WhatWeDoRail.tsx`)
- **Theme:** Forest Green (`--ink-forest-900`).
- **Header:** Accompanied by large glowing 64px FingerprintMark and *"Full-stack enterprise modernization"* eyebrow.
- **Interaction (T3 Pinned Horizontal Rail):**
  - On desktop (≥1024px), the section pins to the viewport and translates horizontally based on scroll depth (`ScrollTrigger pin: true, scrub: 1`).
  - 10 verified services: SAP Cloud ALM, Signavio, Ariba & Fieldglass, Integration Suite (BTP), S/4HANA Cloud, Joule AI, Sales & Service Cloud, Field Service (FSM), IBP, and SuccessFactors HXM.
  - Individual cards feature 3D hover elevation, icon stroke animation, and route directly to `/services/[slug]`.
  - Arrow buttons allow incremental smooth scrolling; mobile devices switch automatically to native CSS snap-scrolling.

#### Scene 3: Why Choose Us (`WhyChooseUs.tsx`)
- **Theme:** Light Canvas (`--canvas`).
- **4-Up Feature Grid:**
  1. *Around the clock support* (Coral accent `#ff6f59`, Clock icon).
  2. *Swift implementation* (Amber accent `#f59e0b`, Zap icon).
  3. *ROI-driven strategy* (Plum accent `#544d80`, TrendingUp icon).
  4. *Customer-driven focus* (Teal accent `#007f74`, Users icon).
- Each card incorporates an organic morphing SVG background blob (`components/brand/Blob.tsx`) that shifts subtly on hover.
- Cards animate into view with an elastic pop stagger (`stagger: 0.08s`).

#### Scene 4a: Kinetic Overview & Philosophy (`KineticAboutOverview.tsx`)
- **Theme:** Forest Green (`--ink-forest-900`), entered via `BlobPortal` (T2 circle clip-path expansion).
- **Kinetic Word Cascade:** Scrubbed typography timeline where each word of the founding statement (*"Established in Melbourne, INK IT Solutions replaces corporate stiffness with authentic engineering..."*) lifts physically (`y: 12 -> 0`) and illuminates from 28% opacity to pure white and luminous mint-teal (`#2dd4bf`).
- Accompanied by a vertical gradient scrub line tracking scroll depth.
- 4 interactive capability pillars: Clean Core Methodology, SAP Joule & Enterprise AI, ISO/IEC 27001 Certified, and Follow-The-Sun GDC.

#### Scene 4b: Flagship Architecture Explorer (`ArchitectureExplorer.tsx`)
- **Theme:** Dark 950 (`--ink-950`).
- **Pinned Desktop Experience:** Pinned for 4 full viewport heights (`400dvh`).
- **Left Column:** Sticky interactive stepper:
  - *Step 1:* Clean Core ERP (S/4HANA, HANA DB, Cloud ALM, Signavio).
  - *Step 2:* BTP & Event Mesh (Event Mesh, Kyma Runtime, Integration Suite, Connectivity Proxy).
  - *Step 3:* Joule AI (Joule Copilot, Generative AI Hub, Semantic Data, Agent Mesh).
  - *Step 4:* CX & ChatINK (ChatINK, Emarsys, Customer Data Cloud, SAPBlox).
- **Right Column:** Houses the 3D `ArchitectureHub` view:
  - Central 3D Fingerprint Planet surrounded by concentric orbit rings.
  - 16 system nodes physically reposition and interpolate in 3D space between 4 distinct layouts.
  - Dynamic connection lines brighten, and real-time traveling light pulses route data between active nodes.
  - Hovering any node displays a frosted glass tooltip containing real architectural descriptions from `ArchitectureStepsData.ts`.

#### Scene 5: Verified Enterprise Proof (`StatsTiles.tsx`, `ClientLogoWall.tsx`, `TestimonialSlider.tsx`)
- **Theme:** Cream (`--cream-200`).
- **1. Stat Tiles:**
  - 4 large cream tiles displaying verified metrics: 300 Consultants, 30+ Packaged Solutions, 45 POCs Delivered, 50+ Enterprise Clients.
  - T5 animated count-up over 1.6s on viewport entry with faint watermark fingerprint ridge art in the corner.
- **2. Client Logo Wall:**
  - Two opposing infinite marquees running strictly on GPU-accelerated `translate3d(0,0,0)`.
  - 22 verified client badges (Deakin University, Fujitsu, NTT DATA, McCormick, Electrolux, Titan ICT, VPS Healthcare, Dulux, Deloitte, Sun Pharma, Timberlink, Adelaide City Council, Australian Government, etc.).
  - Hovering a logo scales it to 1.08x with an active teal border while dimming non-hovered logos to 0.55 opacity.
  - Automatically pauses when out of view (`IntersectionObserver`) or when the browser tab is hidden.
- **3. Testimonial Slider:**
  - 8 real client endorsements (Bapcor, Renaissance Services, Titan ICT, Deakin, Electrolux, Mitre10, Essity, Zespri).
  - Large display quotation, client role, and company logo.
  - 6-second auto-rotation (pauses on hover/focus), touch swipe handlers, and keyboard arrow controls.

#### Scene 6: Transformation Dossiers (`CaseStudiesShowcase.tsx`)
- **Theme:** Light Canvas (`--canvas`).
- **3 Featured Large Editorial Cards:**
  - Case 01: Higher Education (Deakin University) PeopleSoft & STP2 transformation.
  - Case 02: Healthcare & Life Sciences S/4HANA Clean Core migration.
  - Case 03: Industrial Manufacturing Omnichannel CX architecture.
- **T7 Depth Parallax:** Three distinct visual planes:
  - Layer 1 (Background ambient glow): `yPercent: -8`.
  - Layer 2 (Base card & copy): `yPercent: 0`.
  - Layer 3 (Quantified metric badges): `yPercent: +12`.
- **Velocity Skew:** Dynamically skews cards up to `±2°` based on scroll velocity using GSAP `quickSetter`.
- **T6 Route Transition:** Clicking a card triggers the browser's native View Transitions API (`document.startViewTransition`) for seamless page handoff.

#### Scene 7: ROI Calculator & ChatINK Labs (`RoiCalculator.tsx`, `ChatInkSimulator.tsx`)
- **Theme:** Deep Forest (`#021814`).
- **1. ROI Calculator:**
  - 3 range sliders: ERP Seats (25–2500), Annual Support Tickets (5k–250k), Field Technicians (5–200).
  - Smooth 0.6s GSAP tween updates projected annual net savings in AUD, breakeven horizon in months, and productive hours saved.
  - Direct CTA to request a formal enterprise assessment.
- **2. ChatINK Simulator:**
  - Interactive demonstration of INK IT's SAP Store-certified recruitment messaging software.
  - Realistic candidate/system SMS bubble interface with interactive text input form, demonstrating auto-syncing with SAP SuccessFactors via SAP BTP.

#### Scene 8: Executive Consultation & Master Footer (`ConsultationSection.tsx`, `Footer.tsx`)
- **Theme:** Light Canvas transitioning into Cream/Forest footer.
- **Consultation Card:**
  - Center: `CtaConvergence` 3D view where service satellites spiral back into the fingerprint core.
  - Mouse pointer parallax: 6 floating brand accent blobs drift at varying depths (8px to 24px).
  - Primary button triggers a T10 scan pulse across the 3D fingerprint core.
- **Master Footer:**
  - Top value credentials bar: SAP Gold Partner, ISO 27001, Oracle Partner CoE, 300+ Enterprise Projects.
  - Detailed 5-column navigation: Verified Australian headquarters address, telephone, email, newsletter signup with API feedback, categorized services, and product links.
  - Bottom: Faint 96px kinetic brand wordmark `INK IT SOLUTIONS` at 6% opacity.

---

## 6. Shared 3D WebGL Pipeline (`components/three/`)

### 6.1 Single Canvas Architecture
```
┌───────────────────────────────────────────────────────────┐
│ DOM Document Body                                         │
│                                                           │
│  [Hero Scene]              ───┐                           │
│   <View track={heroRef}>      │                           │
│                               │                           │
│  [Architecture Scene]      ───┼──▶ Fixed Canvas           │
│   <View track={archRef}>      │     <SceneCanvasRoot />   │
│                               │     └── <Canvas>          │
│  [CTA Scene]               ───┘           └── <View.Port> │
│   <View track={ctaRef}>                                   │
└───────────────────────────────────────────────────────────┘
```

1. **Exactly One Canvas:** Hosted globally by `SceneCanvasRoot.tsx` in a fixed, pointer-events-none overlay (`z-index: 10`).
2. **Drei Scoped Views:** Each 3D moment (`HeroOrbit`, `ArchitectureHub`, `CtaConvergence`) renders via a lightweight `<View track={containerRef}>` bound to that section's DOM boundaries.
3. **Event Propagation:** Canvas `eventSource` is mapped to `document.body`, allowing DOM hovers, mouse clicks, and cursor events to penetrate the 3D canvas seamlessly.
4. **Adaptive Performance:**
   - DPR capped at 1.5 on desktop, 1.25 on mobile.
   - `PerformanceMonitor` automatically drops DPR to 1.0 if framerate degradation occurs.
   - Frameloop is dynamically toggled: `frameloop={isVisible ? 'always' : 'never'}`. When no 3D view intersects the viewport, WebGL rendering stops completely.
   - Loaded lazily after LCP via `requestIdleCallback` (with 350ms safety fallback). The async 3D chunk remains strictly under 300KB gzipped.
5. **Procedural Lighting:** Pure programmatic directional lights, ambient lights, and point lights. Zero external HDRI downloads.

### 6.2 View Specifications

#### 1. `HeroOrbit` (Scene 1)
- **Fingerprint Core:** Extruded via `SVGLoader` using the 16 authentic SVG ridge paths. Depth = 0.01 with small bevel, width ≈ 3.2 units, Y-inverted.
- **Ridge Depth Layering:** Ridges stacked at `z = index * 0.02` to produce depth on pointer tilt.
- **Material:** `MeshPhysicalMaterial` (`#22A9A2`, metalness 0.15, roughness 0.35, clearcoat 1.0, emissiveIntensity 0.22).
- **Satellites:** Glass-like spheres grouped on 3 tilted rings:
  - Ring 1 (Teal): S/4HANA, Joule AI, Cloud ALM, Signavio.
  - Ring 2 (Periwinkle): BTP Integration, Sales & Service Cloud, FSM, IBP.
  - Ring 3 (Amber): SuccessFactors, Emarsys, Customer Data Cloud, PeopleSoft.
- **Interactivity:** Hovering a satellite slows orbit speed to 0.2×, scales the sphere to 1.35×, dims non-hovered satellites to 0.35 opacity, and pops an interactive HTML label chip with direct link.
- **Accessibility:** Accompanied by a visually hidden, keyboard-focusable `<nav>` (`sr-only`) containing HTML links mirroring all satellites.

#### 2. `ArchitectureHub` (Scene 4)
- Central 3D Fingerprint Planet surrounded by concentric orbit boundary rings.
- 16 service nodes interpolate between 4 distinct spatial coordinate sets as user scrolls through the 4 architecture steps.
- Connection lines draw between nodes with traveling pulse spheres animating along active paths.

#### 3. `CtaConvergence` (Scene 8)
- Reverse orbit animation: satellites spiral inward and collapse into the center fingerprint core as the CTA section scrolls into view.
- Hovering the CTA button triggers a T10 emissive scan pulse traveling across the ridges.

---

## 7. Motion System & Transition Catalog

Declared centrally in `lib/motion.ts` and managed via GSAP timelines, Lenis, and Framer Motion.

```ts
durations = { micro: 0.18, base: 0.35, deliberate: 0.65, grand: 1.1, scene: 1.4 }
easings = {
  smooth:     "power3.out",       // Mechanical settling (cubic-bezier(.16, 1, .3, 1))
  expressive: "expo.out",         // Organic liquid flow
  snap:       "power2.inOut",     // Fast velocity handoff
  elastic:    "elastic.out(1, .6)"// Blob pop only
}
stagger = { text: 0.035, cards: 0.08, logos: 0.02, ridges: 0.03, satellites: 0.08 }
```

### Transition Catalog (T1 – T10)

| ID | Name | Target Location | Animation Mechanism |
|---|---|---|---|
| **T1** | **Ink Wave Wipe** | Every scene boundary | 3-layer wave divider (Mint → Forest-500 → Target Theme). Paths overscan 102% to eliminate seams; vertical morph and horizontal drift scrubbed with scroll. |
| **T2** | **Blob / Core Portal** | Scene 3 → Scene 4 | Expanding circular `clip-path` from `circle(0% at 75% 50%)` to `circle(150%)`, revealing the forest overview scene seamlessly. |
| **T3** | **Pinned Scrub Scene** | Services Rail & Architecture Hub | Desktop pinning (`ScrollTrigger pin: true, scrub: 1`) allowing multi-viewport scrubbed exploration without layout jumping. |
| **T4** | **Mask Line Reveal** | Section Headings & H1 | Words/lines wrapped in `overflow: hidden` spans; inner text reveals from `yPercent: 110 -> 0` with `0.08s` stagger. |
| **T5** | **Counter + Ridge Pulse** | Scene 5 Stat Tiles | Numerical count-up over 1.6s triggered by ScrollTrigger. |
| **T6** | **Shared-Element Route** | Case Study Cards → Detail | Native View Transitions API (`document.startViewTransition`) animating card headers into detail page banners. |
| **T7** | **Depth Parallax & Skew** | Scene 6 Case Studies | 3-layer parallax (-8% background / 0% base / +12% foreground) combined with velocity-reactive skew (clamped to `±2°`). |
| **T8** | **Magnetic + Ink Ripple** | Primary CTAs & Navbar | Magnetic pointer attraction vector + expanding radial ink ripple on pointer down. |
| **T9** | **Orbit Intro & Convergence** | Hero & CTA 3D Views | Ridges draw in and satellites spiral into orbit (Hero) or converge back into the core (CTA). |
| **T10** | **Ridge Scan Pulse** | Fingerprint Core | Emissive light wave traveling ridge-by-ridge from outer to inner ridges over 1.2s. |

---

## 8. Accessibility, Performance & Compliance

### 8.1 Accessibility (WCAG 2.2 AA)
- **Skip Link:** Direct skip-to-content mechanism (`#main-content`) with high-visibility teal focus styling.
- **Focus Indicators:** Explicit 2px teal focus rings (`#00a397`) with 2px offset on all interactive buttons, links, inputs, and sliders.
- **Touch Targets:** All mobile controls, pagination dots, and buttons maintain minimum 44×44px hit areas.
- **Screen Reader Parity:** 3D WebGL canvases are marked `aria-hidden="true"`; interactive 3D nodes are mirrored by accessible semantic HTML elements (`<ul>`, `<button>`, `role="tab"`).

### 8.2 Reduced Motion Strategy (`prefers-reduced-motion`)
- Systematically detected via `getReducedMotion()`.
- When enabled:
  - 3D WebGL canvases remain unmounted.
  - Same-footprint inline SVGs (`HeroOrbitFallback.tsx`, Architecture SVG diagram) render immediately with zero Cumulative Layout Shift (CLS = 0).
  - T1–T10 transitions collapse to 150ms opacity cross-fades.
  - Marquees switch to clean wrapped static grids.
  - Custom cursor is deactivated.

### 8.3 Performance Budgets & Optimization
- **LCP (Largest Contentful Paint):** Sub-2.5s. Hero text and trust logos load immediately; 3D canvas is deferred via `requestIdleCallback`.
- **CLS (Cumulative Layout Shift):** `< 0.05`. Fixed aspect ratios and identical-footprint fallback containers prevent layout jumps.
- **Bundle Architecture:** Zero Three.js or WebGL dependencies in the main entry bundle; all 3D assets reside in an isolated dynamic chunk.
- **GPU Conservation:** Off-screen animations, marquees, and 3D render loops pause automatically when scrolled out of view or when the document is hidden.

---

## 9. Implemented Component Inventory

| File Path | Component Name | Description & Role |
|---|---|---|
| `components/ArchitecturalHero.tsx` | `ArchitecturalHero` | Hero split composition with H1 mask reveals, CTAs, trust logos, and 3D host |
| `components/WhatWeDoRail.tsx` | `WhatWeDoRail` | Pinned horizontal rail with 10 service cards and mobile scroll-snap |
| `components/WhyChooseUs.tsx` | `WhyChooseUs` | 4-up feature tiles with morphing background SVG blobs |
| `components/KineticAboutOverview.tsx` | `KineticAboutOverview` | Scrubbed kinetic word lighting cascade and 4 capability pillars |
| `components/ArchitectureExplorer.tsx` | `ArchitectureExplorer` | Pinned 400dvh stepper host for interactive topology exploration |
| `components/StatsTiles.tsx` | `StatsTiles` | Count-up metrics with corner fingerprint watermarks |
| `components/ClientLogoWall.tsx` | `ClientLogoWall` | Dual opposing infinite marquees holding 22 client badges |
| `components/TestimonialSlider.tsx` | `TestimonialSlider` | 8-client testimonial carousel with touch swipe and auto-rotation |
| `components/CaseStudiesShowcase.tsx` | `CaseStudiesShowcase` | 3 editorial cards with T7 depth parallax and velocity skew |
| `components/RoiCalculator.tsx` | `RoiCalculator` | 3-slider financial savings and labor reallocation simulator |
| `components/ChatInkSimulator.tsx` | `ChatInkSimulator` | Interactive mobile SMS talent communication simulator |
| `components/ConsultationSection.tsx` | `ConsultationSection` | CTA section with converging satellites and floating parallax blobs |
| `components/Navbar.tsx` | `Navbar` | Floating glass pill with mega-menu, search trigger, and mobile drawer |
| `components/Footer.tsx` | `Footer` | Comprehensive 5-column architecture footer with partner certifications |
| `components/three/SceneCanvas.tsx` | `SceneCanvas` | Single shared WebGL canvas with dynamic frameloop and DPR throttling |
| `components/three/HeroOrbit.tsx` | `HeroOrbit` | Scoped View hosting extruded 3D fingerprint planet and orbiting satellites |
| `components/three/ArchitectureHub.tsx` | `ArchitectureHub` | Scoped View hosting rewiring 16-node 3D architecture topology |
| `components/three/CtaConvergence.tsx` | `CtaConvergence` | Scoped View hosting reverse satellite convergence into the core |
| `components/brand/FingerprintMark.tsx` | `FingerprintMark` | Pure 16-ridge SVG vector component with glow options |
| `components/brand/WaveDivider.tsx` | `WaveDivider` | 3-layer overscanned liquid wave divider |
| `components/brand/Blob.tsx` | `Blob` | Organic morphing accent blob in 5 colorways |
| `components/motion/CustomCursor.tsx` | `CustomCursor` | 60fps tracking dot + ring with contextual cursor labels |
| `components/motion/InkWipe.tsx` | `InkWipe` | T1 boundary transition wrapper for wave dividers |
| `components/motion/BlobPortal.tsx` | `BlobPortal` | T2 circular clip-path transition wrapper |

---

*Verified against codebase implementation: Next.js App Router, GSAP ScrollTrigger, React Three Fiber, and WCAG AA standards.*

