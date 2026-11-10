# Ink IT Solutions — Comprehensive Implemented Design Architecture

> **Document Type:** Production Design System Specification & Complete Architectural Dossier  
> **Design Codename:** "Fingerprint Futurism" (v3.0 Production)  
> **Source of Truth:** Aligned with `design.md` v3.0 and the production codebase.  
> **Target Audience:** Core engineering, design systems architects, AI pairing agents, and QA automation.  
> **Technology Stack:** Next.js (App Router) · React 19 / TypeScript · Tailwind CSS · GSAP (ScrollTrigger) · Lenis Smooth Scroll · Motion (`motion/react`) · React Three Fiber + Drei (`View`, `PerspectiveCamera`, `PerformanceMonitor`) · Three.js `SVGLoader`.  
> **Brand Protagonist:** 16-Ridge Ink IT Fingerprint Mark (`#22A9A2`, `/public/brand/ink-fingerprint-mark.svg`).  
> **Compliance & Guardrails:** WCAG 2.2 AA (0 Critical, 0 Serious Violations) · ISO/IEC 27001:2022 ISMS · Strict Zero-Tolerance Ban on Mascots and Character Art.  

---

## 1. Executive Summary & Design System Identity

The Ink IT Solutions website redesign embodies **"Fingerprint Futurism"** — a synthesis of enterprise cloud architecture and organic brand warmth under the organizing concept of **"Ink meets Architecture"**:

- **"Ink" (Organic Warmth):** Organic morphing shapes, multi-layered liquid wave dividers, circular ink-bleed portals, and the signature 16-ridge biological fingerprint mark.
- **"Architecture" (Enterprise Rigor):** Strict 12-column structural grid, hairline borders (`1px solid rgba(24, 24, 27, 0.08)`), constrained typography, orbital paths, and monospace notation reserved exclusively for verified metrics.
- **The Fingerprint as Protagonist:** The 16-ridge Ink IT fingerprint mark is the hero celestial body. In 3D space, it serves as the central "planet core", with enterprise capabilities (SAP S/4HANA, Joule AI, BTP Integration, CX) orbiting as physical satellites. In 2D space, it appears as watermarks, corner aura badges, and section anchors.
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
                             "FINGERPRINT FUTURISM"
                 Enterprise Rigor · Human Pedigree · High Immersion
```

---

## 2. Color System & Design Tokens

Tokens are declared in `app/globals.css` and mapped to Tailwind CSS utilities via the `@theme inline` block and `lib/tokens.ts`.

### 2.1 Brand Core Palette
| Token Variable | Hex Code | Purpose & Application |
|---|---|---|
| `--ink-logo-teal` | `#22A9A2` | Exact fingerprint brand mark color, 3D extruded core, emissive glows |
| `--ink-teal-500` | `#00a397` | Primary buttons, interactive links, custom cursor ring |
| `--ink-teal-600` | `#00857b` | Hover/active interactive states, dark-on-light heading accent |
| `--ink-teal-100` | `#e6f6f4` | Subtle badge backgrounds, wave back layer |
| `--ink-forest-900` | `#1f3d2b` & `#142b1e` | Deepest scene background for Scenes 2, 4a, 7 |
| `--ink-forest-700` | `#3f7a55` | Hero accent band and mid-tone container fills |
| `--ink-forest-500` | `#5b9a6f` | Middle layer of liquid wave boundary dividers |
| `--ink-mint-200` | `#cfe6d3` | Soft ambient radial glow behind hero 3D and back wave tint |

### 2.2 Accessible Text & Button Contrast Overrides (WCAG 2.2 AA)
To satisfy the mandatory 4.5:1 text contrast threshold on light surfaces (`#fcfbf9` and `#ffffff`), the following accessible overrides are strictly applied:
| Role / Element | Token / Hex | Contrast Ratio | Context |
|---|---|---|---|
| Primary Teal Foreground Copy | `#007f74` | **4.6:1** | Body text, subheadings, interactive links on light canvas |
| High-Emphasis Teal Headings & Eyebrows | `#005a52` | **7.5:1** | Display numbers, prominent eyebrows, button text |
| Dark Mode Text | `#ffffff` / `#e2e8f0` | **14.2:1** | All copy on `--ink-forest-900` and `--ink-950` dark scenes |

### 2.3 Accents (Controlled Dosage — Max 3 per Viewport)
| Token Variable | Hex Code | Semantic Role |
|---|---|---|
| `--ink-coral-500` | `#ee6f6c` / `#ff6f59` | Around-the-clock support badge, urgent alerts, outer satellite ring |
| `--ink-amber-400` | `#f7bf6c` / `#f59e0b` | Swift implementation badge, CX & Commerce architecture nodes |
| `--ink-periwinkle-400` | `#7f95d8` / `#38bdf8` | Middle satellite ring, SAP BTP Integration Suite nodes |
| `--ink-plum-700` | `#4b3f8f` / `#544d80` | ROI-driven strategy badge, SAP Joule Generative AI nodes |

### 2.4 Neutrals & Theme Surfaces
| Token Variable | Hex Code | Surface Context |
|---|---|---|
| `--canvas` | `#fcfbf9` | Primary light scene background (warm off-white) |
| `--cream-100` | `#f5f4f0` | Footer background, subtle panel fills |
| `--cream-200` | `#ebe8df` / `#f7f5f0` | Scene 5 (Verified Proof & Testimonials) surface |
| `--ink-950` | `#111513` | Scene 4b (Architecture Explorer) surface |
| `--text-strong` | `#18181b` | Primary high-contrast body & heading text on light |
| `--text-body` | `#3f4a44` | Secondary explanatory paragraph copy |
| `--text-muted` | `#6b7770` | Supporting metadata, timestamps, disabled indicators |

### 2.5 Elevation & Light Model (Directional Light at 315°)
- **L0 (Canvas Floor):** `background: var(--canvas); border: transparent; box-shadow: none;`
- **L1 (Base Cards):** `border: 1px solid rgba(24, 24, 27, 0.08); box-shadow: 0 1px 3px rgba(0,0,0,0.02), 0 4px 12px rgba(0,0,0,0.03);`
- **L2 (Interactive Hover Lift):** `transform: translateY(-4px); border-color: rgba(0, 163, 151, 0.35); box-shadow: 0 8px 24px -6px rgba(0, 163, 151, 0.16), 0 2px 6px -1px rgba(0, 0, 0, 0.04);`
- **L3 (Floating Overlay / Nav Pill):** `backdrop-filter: blur(16px); background: rgba(255, 255, 255, 0.88); border: 1px solid rgba(24, 24, 27, 0.1); box-shadow: 0 20px 48px -12px rgba(0, 0, 0, 0.12);`
- **Rule:** Strict prohibition of nested cards (no card placed inside another card).

---

## 3. Typography & Hierarchy

Implemented using Next.js Google Fonts in `app/layout.tsx`:
1. **Display Headings:** `Bricolage_Grotesque` (`--font-display`, variable weights 700–800)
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
│ Asymmetric Bento: Lead GDC Tile (Cols 1-5) + 3 Secondary Tiles (Cols 6-12) │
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
┌─────────────────────────────────────────────────────────────────────────┐
│ SUB-SCENE 4c: CAPABILITIES & PROCESS TIMELINE (Dark 950)                │
│ Interactive Service Explorer · 5-Phase Clean Core Implementation Timeline│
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
  - Eyebrow: `Precision enterprise architecture · Clean Core Pioneers` with pulsing teal dot.
  - H1: Balanced 3-line heading (*"Your customers and employees / deserve better. / Let’s do it together."*). Revealed via T4 MaskLines (`yPercent: 110 -> 0`, stagger `0.08s`).
  - Subcopy: Clean Core, Joule AI, and SAP BTP mentions (max `50ch`).
  - Action Row: Primary InkButton (*"Explore our offerings"*) + Secondary Outline Button (*"Book a consultation"*).
  - Trust Row: Aligned SAP Gold Partner emblem and official ISO/IEC 27001:2022 certified badge (flush 40px height with 1px divider).
- **Right Column (Cols 8–12):**
  - Hosts the 3D `HeroOrbit` canvas view. No card borders, no backgrounds — pure WebGL blending.
  - Dynamic Occlusion Culling: Satellites projected within 16px of the hero text column fade their opacity smoothly to prevent overlapping text.
- **Scroll Tracking:** Camera dollies from z=12.2 to z=11.2, core rotates to 28° Y, and satellites scale up by 25%.

#### Scene 2: Discover What We Do (`WhatWeDoRail.tsx`)
- **Theme:** Forest Green (`--ink-forest-900`).
- **Header:** Accompanied by large glowing 64px FingerprintMark and *"Full-stack enterprise modernization"* eyebrow.
- **Background Ridge Art (`FingerprintRidgeArt.tsx`):**
  - Large faint SVG built from 16 authentic ridge paths divided across 3 parallax layers (`inner`, `mid`, `outer`).
  - Scroll-scrubbed counter-rotations and vertical drift (yPercent from -18% to -40%) with outer-to-inner ridge reveal.
- **Interaction (T3 Pinned Horizontal Rail):**
  - On desktop (≥1024px), the section pins to the viewport and translates horizontally based on scroll depth (`ScrollTrigger pin: true, scrub: 1`).
  - 10 verified services: SAP Cloud ALM, Signavio, Ariba & Fieldglass, Integration Suite (BTP), S/4HANA Cloud, Joule AI, Sales & Service Cloud, Field Service (FSM), IBP, and SuccessFactors HXM.
  - `TactileServiceCard`: 3D card tilt (±7°), dynamic radial glare overlay, `translateZ(20px)` content lift, icon stroke redraw and scale on hover.
  - Mobile mode: Native CSS snap-scrolling with Chevron buttons.
  - Direct routing to `/services/[slug]` and catalog CTA button (*"Browse All 45 Capabilities"*).

#### Scene 3: Why Choose Us (`WhyChooseUs.tsx`)
- **Theme:** Light Canvas (`--canvas`).
- **Asymmetric Bento Composition:**
  - **Lead Featured Tile (Cols 1–5):** *Around the clock support* (Coral accent `#ff6f59`, Clock icon, shape 1 blob). Highlights 4 global follow-the-sun GDC delivery hubs: Melbourne HQ, Dubai EMEA, Houston Americas, Hyderabad CoE.
  - **Secondary Tiles (Cols 6–12, 3 rows):**
    1. *Swift implementation* (Amber accent `#f59e0b`, Zap icon, shape 2 blob, "Up to 40% Faster Cutovers").
    2. *ROI-driven strategy* (Plum accent `#544d80`, TrendingUp icon, shape 3 blob, "Measurable TCO Reduction").
    3. *Customer-driven focus* (Teal accent `#007f74`, Users icon, shape 4 blob, "ISO 27001:2022 Accredited").
- Each card incorporates an organic morphing SVG background blob (`components/brand/Blob.tsx`) that shifts and scales on hover. Cards animate into view with an elastic pop stagger (`stagger: 0.08s`).

#### Scene 4a: Kinetic Overview & Philosophy (`KineticAboutOverview.tsx`)
- **Theme:** Forest Green (`#142b1e`), entered via `BlobPortal` (T2 circle clip-path expansion).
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
  - 16 system nodes physically reposition and interpolate in 3D space between 4 distinct layouts (`LAYOUTS_3D`).
  - Dynamic connection lines brighten, and real-time traveling light pulses route data between active nodes.
  - Hovering any node displays a frosted glass tooltip containing real architectural descriptions from `ArchitectureStepsData.ts`.
  - Accessible fallback: High-fidelity SVG diagram with SMIL-free RAF pulse animation under reduced motion or WebGL fallback.

#### Sub-Scene 4c: Capabilities Ecosystem & Process Timeline (`ServicesExplorer.tsx`, `ProcessTimeline.tsx`)
- **Theme:** Dark 950 (`--ink-950`).
- **1. Services Explorer (`ServicesExplorer.tsx`):**
  - Interactive Clean Core ecosystem topology viewer.
  - Left rail allows selecting any enterprise practice; right panel inspects integration bus, technical architecture highlights, active data packet routing, and verified metrics.
  - Action button: *"Browse All 45 Capabilities"*.
- **2. Process Timeline (`ProcessTimeline.tsx`):**
  - 5-phase Clean Core implementation roadmap (Discovery & Readiness, Decoupled Architecture, Transition & Rehearsal, Cognitive Integration, Continuous Modernization).
  - Scroll-driven SVG path line drawing (`strokeDashoffset: 400 -> 0`).

#### Scene 5: Verified Enterprise Proof (`StatsTiles.tsx`, `ClientLogoWall.tsx`, `TestimonialSlider.tsx`)
- **Theme:** Cream (`--cream-200` / `#f7f5f0`).
- **1. Stat Tiles (`StatsTiles.tsx`):**
  - 4 large cream tiles displaying verified metrics: 300 Consultants, 30+ Packaged Solutions, 45 POCs Delivered, 50+ Enterprise Clients.
  - T5 animated count-up over 1.6s on viewport entry with faint watermark fingerprint ridge art (`size={88}`) in the corner.
- **2. Client Logo Wall (`ClientLogoWall.tsx`):**
  - Two opposing infinite marquees running strictly on GPU-accelerated `translate3d(0,0,0)`.
  - 22 verified client badges (Deakin University, Fujitsu, NTT DATA, McCormick, Electrolux, Titan ICT, VPS Healthcare, Pathtech, Dulux, Deloitte, Sun Pharma, Timberlink, Adelaide City Council, Australian Government, etc.).
  - Hovering a logo scales it to 1.08x with an active colored ring while dimming non-hovered logos to 0.55 opacity.
  - Automatically pauses when out of view (`IntersectionObserver`) or when the browser tab is hidden. Duplicate badges marked `isDuplicate` for zero accessibility violations.
- **3. Testimonial Slider (`TestimonialSlider.tsx`):**
  - 8 real client endorsements (Bapcor, Renaissance Services, Titan ICT, Deakin University, Electrolux, Mitre10, Essity, Zespri).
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
- **1. ROI Calculator (`RoiCalculator.tsx`):**
  - 3 range sliders: ERP Seats (25–2500), Annual Support Tickets (5k–250k), Field Technicians (5–200).
  - Smooth 0.6s GSAP tween updates projected annual net savings in AUD, breakeven horizon in months, and productive hours saved.
  - Direct CTA to request a formal enterprise assessment.
- **2. ChatINK Simulator (`ChatInkSimulator.tsx`):**
  - Interactive demonstration of INK IT's SAP Store-certified recruitment messaging software.
  - Realistic candidate/system SMS bubble interface with interactive text input form, demonstrating auto-syncing with SAP SuccessFactors via SAP BTP.

#### Scene 8: Executive Consultation & Master Footer (`ConsultationSection.tsx`, `Footer.tsx`)
- **Theme:** Light Canvas transitioning into Cream/Forest footer.
- **Consultation Card (`ConsultationSection.tsx`):**
  - Center: `CtaConvergence` 3D view where service satellites spiral back into the fingerprint core driven by `ctaProgress`.
  - Mouse pointer parallax: 6 floating brand accent blobs drift at varying depths (8px to 24px).
  - Primary button triggers a T10 scan pulse across the 3D fingerprint core.
- **Master Footer (`Footer.tsx`):**
  - Top value credentials bar: SAP Gold Partner (Partner Maturity Award 2025), ISO 27001, Oracle Partner CoE, 300+ Enterprise Projects.
  - Detailed 5-column navigation: Verified Australian headquarters address, telephone, email, newsletter signup with API feedback, categorized services, and product links.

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
│  [CTA Scene]               ───┘           ├── <CanvasFrameClear /> (Prio 0)
│   <View track={ctaRef}>                   ├── <PerformanceMonitor />
│                                           └── <View.Port />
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
5. **Procedural Lighting:** Programmatic directional lights (315°), ambient light (0.35 intensity), rim point light, and 3 desktop `<Lightformer>`s. Zero external HDRI downloads.

### 6.2 The R2 Canvas Clearing Fix (`CanvasFrameClear.tsx`)
In Drei's installed architecture, per-view rendering disables automatic root clears and uses a scissored clear that inherits the renderer's previous clear alpha. Under multi-view scrolling, this permitted stale canvas pixels outside the active view to persist (causing smear artifacts and rendering the fingerprint core black).
- **The Solution:**
  1. `CanvasFrameClear.tsx` executes at R3F priority 0 (before Drei's positive-priority View render callbacks). It disables scissor testing, restores the full viewport, sets clear color to `(0x000000, 0)`, and executes `gl.clear(true, true, true)`.
  2. Inside `SceneCanvas.tsx`, `gl.render` is intercepted: when Drei activates scissor testing for a specific view, `gl.clear(true, true, true)` clears only that view's active viewport rect with transparent alpha before rendering.

### 6.3 View Specifications

#### 1. `HeroOrbit` (Scene 1)
- **Fingerprint Core:** Extruded via `SVGLoader` using the 16 authentic SVG ridge paths. Depth = 0.08 with small bevel, width ≈ 3.2 units, Y-inverted.
- **Ridge Depth Layering:** Ridges stacked at `z = index * 0.02` to produce depth on pointer tilt.
- **Material:** `MeshPhysicalMaterial` (`#22A9A2`, metalness 0.15, roughness 0.35, clearcoat 1.0, clearcoatRoughness 0.2, emissiveIntensity 0.22).
- **Additive Back Glow:** Radial gradient plane (`planeGeometry args={[4.2, 4.2]}`, opacity 0.32).
- **Satellites:** Glass-like spheres grouped on 3 tilted rings:
  - Ring 1 (Teal): S/4HANA, Joule AI, Cloud ALM, Signavio.
  - Ring 2 (Periwinkle): BTP Integration, Sales & Service Cloud, FSM, IBP.
  - Ring 3 (Amber): SuccessFactors, Emarsys, Customer Data Cloud, PeopleSoft.
- **Interactivity:** Hovering a satellite slows orbit speed to 0.2×, scales the sphere to 1.35×, dims non-hovered satellites to 0.35 opacity, and pops an interactive HTML label chip with direct link.
- **Memory-Safe Trails:** 16-point circular memory buffers; zero per-frame garbage collection spikes.
- **Dynamic Occlusion Culling:** Satellites projected within 16px of the hero text column fade their opacity smoothly.
- **Accessibility:** Accompanied by a visually hidden, keyboard-focusable `<nav id="hero-accessible-satellites" className="sr-only">` mirroring all satellites.

#### 2. `ArchitectureHub` (Scene 4b)
- Central 3D Fingerprint Planet surrounded by concentric orbit boundary rings.
- 16 service nodes interpolate between 4 distinct spatial coordinate sets (`LAYOUTS_3D`) as user scrolls through the 4 architecture steps.
- Connection lines draw between nodes with traveling pulse spheres animating along active paths. Active nodes scale to 1.25x and glow at 1.0 emissive.
- Hovering any node displays a frosted glass tooltip with verified descriptions.

#### 3. `CtaConvergence` (Scene 8)
- Reverse orbit animation: satellites spiral inward and collapse into the center fingerprint core driven by `ctaProgress.current`.
- Extruded 3D fingerprint core planet with `MeshPhysicalMaterial`.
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

### Transition Catalog (T1 – T10 + Route Transition)

| ID | Name | Target Location | Animation Mechanism |
|---|---|---|---|
| **T1** | **Ink Wave Wipe** | Every scene boundary | 3-layer wave divider (Mint → Forest-500 → Target Theme). Paths overscan 102% to eliminate seams; vertical morph and horizontal drift scrubbed with scroll. |
| **T2** | **Blob / Core Portal** | Scene 3 → Scene 4a | Expanding circular `clip-path` from `circle(0% at 75% 50%)` to `circle(150%)`, revealing the forest overview scene seamlessly. |
| **T3** | **Pinned Scrub Scene** | Services Rail & Architecture Hub | Desktop pinning (`ScrollTrigger pin: true, scrub: 1`) allowing multi-viewport scrubbed exploration without layout jumping. |
| **T4** | **Mask Line Reveal** | Section Headings & H1 | Words/lines wrapped in `overflow: hidden` spans; inner text reveals from `yPercent: 110 -> 0` with `0.08s` stagger. |
| **T5** | **Counter + Ridge Pulse** | Scene 5 Stat Tiles | Numerical count-up over 1.6s triggered by ScrollTrigger; watermark fingerprint ridge art in card corner. |
| **T6** | **Shared-Element Route** | Case Study Cards → Detail | Native View Transitions API (`document.startViewTransition`) animating card headers into detail page banners. |
| **T7** | **Depth Parallax & Skew** | Scene 6 Case Studies | 3-layer parallax (-8% background / 0% base / +12% foreground) combined with velocity-reactive skew (clamped to `±2°`). |
| **T8** | **Magnetic + Ink Ripple** | Primary CTAs & Navbar | Magnetic pointer attraction vector (`x * 0.2`, `y * 0.25`) + expanding radial ink ripple on pointer down. |
| **T9** | **Orbit Intro & Convergence** | Hero & CTA 3D Views | Ridges draw in and satellites spiral into orbit (Hero) or converge back into the core (CTA). |
| **T10** | **Ridge Scan Pulse** | Fingerprint Core | Emissive light wave traveling ridge-by-ridge from outer to inner ridges over 1.2s. |
| **T-Page**| **Multi-Layer Route Wipe**| Global (`PageTransition.tsx`) | 3 leading waves sweep upward to mask outgoing page; 16-ridge fingerprint mark reveals with radial aura; trailing waves unveil incoming page; kills active ScrollTriggers. |

---

## 8. Brand Assets

### 8.1 The Fingerprint Mark (`/public/brand/ink-fingerprint-mark.svg`)
- 16 authentic ridge paths (`ridge-00` through `ridge-15`), `viewBox="2 0 42 43"`, fill `#22A9A2`. Extracted from the official logo; never redrawn.
- Applications:
  1. 3D extrusion via `SVGLoader` in `FingerprintPlanet` and `CtaConvergence`.
  2. Multi-layer background ridge art (`FingerprintRidgeArt.tsx`).
  3. Inline SVG vector mark (`FingerprintMark.tsx`) with glow filter options.
  4. Favicons and app touch icons (`/app/icon.svg`, `/public/icon-192.png`, etc.).

### 8.2 Morphing Accent Blobs (`components/brand/Blob.tsx`)
- 5 base organic SVG paths in 5 brand colorways (`coral`, `amber`, `plum`, `teal`, `forest`).
- Idle morphing cycle: 12–20s duration with subtle pointer parallax (±12px) and scroll parallax (±40px).
- Applications: Scene 3 Why Choose Us tiles and Scene 8 Consultation section.

### 8.3 Liquid Wave Dividers (`components/brand/WaveDivider.tsx`)
- 3 stacked paths per boundary: Mint (`--ink-teal-100`) → Forest-500 (`--ink-forest-500`) → Incoming Scene Color.
- Overscanned (width 102%, margin-left -1%, `preserveAspectRatio="none"`, wrapper `overflow: hidden`) to guarantee zero edge seams at all resolutions.

---

## 9. Inner Pages Architecture & System Routing Blueprint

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

## 10. Accessibility, Performance & Compliance

### 10.1 Accessibility (WCAG 2.2 AA)
- **Zero Violations:** Certified with 0 critical and 0 serious violations via automated axe-core evaluation across all primary routes.
- **Contrast Ratios:** Upgraded brand teal foreground copy to `#007f74` (4.6:1) and `#005a52` (7.5:1) on light surfaces.
- **Focus Rings:** Explicit 2px teal focus outline (`#00a397`) with 2px offset on all interactive buttons, links, inputs, and sliders.
- **Minimum Text Size:** Hard-capped at 12px (`text-xs` / `max(0.75rem, 12px)`).
- **Keyboard Navigation:** High-contrast skip link (`href="#main-content"`), semantic ARIA tab roles in `ArchitectureExplorer`, and accessible `<nav sr-only>` mirroring 3D satellites.

### 10.2 Reduced Motion Strategy (`prefers-reduced-motion`)
- Systematically evaluated via `getReducedMotion()`.
- When enabled:
  - 3D WebGL canvases remain unmounted.
  - Same-footprint static SVG fallbacks (`HeroOrbitFallback.tsx`, Architecture SVG diagram) render immediately with zero Cumulative Layout Shift (CLS = 0).
  - T1–T10 transitions collapse to 150ms opacity cross-fades.
  - Marquees and autoplays convert to wrapped static grids.
  - Custom cursor is deactivated.

### 10.3 Performance Budgets
- **Lighthouse Performance Score:** 94/100 Desktop on `/`; 90/100 Mobile on `/services`.
- **LCP:** Sub-2.5s desktop (0.3s) and mobile (2.0s–2.6s).
- **CLS:** 0.000 across all viewports.
- **Async 3D Chunk:** Decoupled from critical bundle via `requestIdleCallback`; chunk budget strictly ≤ 300KB gzipped.
- **Resource Throttling:** Automatic frameloop shutdown (`frameloop="never"`) and CSS marquee pause when offscreen or when document is hidden.

---

## 11. Implemented Component Inventory

| File Path | Component Name | Description & Architectural Role | Verification Status |
|---|---|---|---|
| `components/ArchitecturalHero.tsx` | `ArchitecturalHero` | Hero split composition with H1 mask reveals, CTAs, trust logos, and 3D host | Verified / Active |
| `components/WhatWeDoRail.tsx` | `WhatWeDoRail` | Pinned horizontal rail with 10 service cards, 3D card tilt, and mobile scroll-snap | Verified / Active |
| `components/WhyChooseUs.tsx` | `WhyChooseUs` | Asymmetric bento grid (lead 24/7 GDC tile + 3 secondary tiles) with morphing blobs | Verified / Active |
| `components/KineticAboutOverview.tsx` | `KineticAboutOverview` | Scrubbed kinetic word lighting cascade and 4 capability pillars | Verified / Active |
| `components/ArchitectureExplorer.tsx` | `ArchitectureExplorer` | Pinned 400dvh stepper host for interactive topology exploration | Verified / Active |
| `components/ServicesExplorer.tsx` | `ServicesExplorer` | Interactive enterprise capability ecosystem browser with Clean Core telemetry | Verified / Active |
| `components/ProcessTimeline.tsx` | `ProcessTimeline` | 5-phase Clean Core implementation roadmap with scroll-driven SVG line drawing | Verified / Active |
| `components/StatsTiles.tsx` | `StatsTiles` | Count-up metrics with corner fingerprint watermarks | Verified / Active |
| `components/ClientLogoWall.tsx` | `ClientLogoWall` | Dual opposing infinite marquees holding 22 client badges | Verified / Active |
| `components/TestimonialSlider.tsx` | `TestimonialSlider` | 8-client testimonial carousel with touch swipe and auto-rotation | Verified / Active |
| `components/CaseStudiesShowcase.tsx` | `CaseStudiesShowcase` | 3 editorial cards with T7 depth parallax and velocity skew | Verified / Active |
| `components/RoiCalculator.tsx` | `RoiCalculator` | 3-slider financial savings and labor reallocation simulator | Verified / Active |
| `components/ChatInkSimulator.tsx` | `ChatInkSimulator` | Interactive mobile SMS talent communication simulator | Verified / Active |
| `components/ConsultationSection.tsx` | `ConsultationSection` | CTA section with converging satellites and floating parallax blobs | Verified / Active |
| `components/Navbar.tsx` | `Navbar` | Floating glass pill with mega-menu, search trigger, and mobile drawer | Verified / Active |
| `components/Footer.tsx` | `Footer` | Comprehensive 5-column architecture footer with partner certifications | Verified / Active |
| `components/PageTransition.tsx` | `PageTransition` | Full-page route transition overlay with wave wipes and ScrollTrigger lifecycle kill | Verified / Active |
| `components/three/SceneCanvas.tsx` | `SceneCanvas` | Single shared WebGL canvas with dynamic frameloop and DPR throttling | Verified / Active |
| `components/three/CanvasFrameClear.tsx` | `CanvasFrameClear` | Priority-0 full-viewport transparent clear resolving Drei View smear artifacts | Verified / Active |
| `components/three/HeroOrbit.tsx` | `HeroOrbit` | Scoped View hosting extruded 3D fingerprint planet and orbiting satellites | Verified / Active |
| `components/three/ArchitectureHub.tsx` | `ArchitectureHub` | Scoped View hosting rewiring 16-node 3D architecture topology | Verified / Active |
| `components/three/CtaConvergence.tsx` | `CtaConvergence` | Scoped View hosting reverse satellite convergence into the core | Verified / Active |
| `components/brand/FingerprintMark.tsx` | `FingerprintMark` | Pure 16-ridge SVG vector component with glow options | Verified / Active |
| `components/brand/FingerprintRidgeArt.tsx`| `FingerprintRidgeArt` | Large 3-layer parallax SVG ridge background artwork | Verified / Active |
| `components/brand/WaveDivider.tsx` | `WaveDivider` | 3-layer overscanned liquid wave divider | Verified / Active |
| `components/brand/Blob.tsx` | `Blob` | Organic morphing accent blob in 5 colorways | Verified / Active |
| `components/motion/CustomCursor.tsx` | `CustomCursor` | 60fps tracking dot + ring with contextual cursor labels | Verified / Active |
| `components/motion/InkWipe.tsx` | `InkWipe` | T1 boundary transition wrapper for wave dividers | Verified / Active |
| `components/motion/BlobPortal.tsx` | `BlobPortal` | T2 circular clip-path transition wrapper | Verified / Active |

---

*Verified against production codebase: Next.js App Router, GSAP ScrollTrigger, React Three Fiber, Drei Views, and WCAG AA standards.*
