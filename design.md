# Ink IT Solutions — Comprehensive Design System & Implementation Architecture ("DESIGN.md")

> **Document Status:** Authoritative Design System Specification & Complete Implementation Dossier (v5.0 "Imprint" Production)  
> **Design Codename:** "Fingerprint Futurism: Imprint" (Scroll-Directed Planetary Architecture)  
> **Source of Truth:** Production codebase (`app/`, `components/experience/`, `components/brand/`, `data/`, `public/brand/`)  
> **Core Concept:** "Ink meets Architecture" — One cinematic, scroll-directed 3D experience with the 16-ridge Ink IT fingerprint planet at its core, orbiting capability satellites, and dark, enterprise-trustworthy luxury.  
> **Tech Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Three.js (r187) · React Three Fiber (`@react-three/fiber`) · `@react-three/drei` · Motion (`motion/react`) · GSAP.  
> **Brand Protagonist:** 16-Ridge Ink IT Fingerprint Mark (`#22A9A2`, `/public/brand/ink-fingerprint-mark.svg`, `ridge-00` through `ridge-15`).  
> **Compliance & Guardrails:** WCAG 2.2 AA (0 Critical, 0 Serious Violations) · ISO/IEC 27001:2022 ISMS · Absolute Mascot & Character Ban.  

---

## 1. Executive Summary & Design System Identity

The Ink IT Solutions platform represents **"Fingerprint Futurism"** elevated to **"Imprint"** — a single unified cinematic stage where enterprise cloud precision converges with organic biometric warmth.

- **"Ink" (Organic Warmth):** Fluid liquid-ridge wave backdrop shader, organic wave section transitions, and the signature 16-ridge biometric fingerprint planet mark.
- **"Architecture" (Enterprise Rigor):** 5-line vertical hairline grid with scroll-drifting nodes, stories progress bar, razor borders (`1px solid rgba(255, 255, 255, 0.12)`), Keplerian orbital planes, and monospace telemetry strictly isolated to verified metrics.
- **The Fingerprint as Celestial Planet:** The authentic 16-ridge Ink IT mark is rendered in 3D WebGL as an illuminated planet core with extruded spherical relief ridges, rotating smoothly with mouse tilt and scroll inertia. Ink IT's 4 capability families orbit as physical satellites with real-time colored point-light spill.
- **Single Canvas, Single Scene:** Exactly one `<canvas id="webgl">` in the DOM (`position: fixed; z-index: 1`). No multi-scene clipping or Drei `<View>` scissor hacks on the homepage. All visual shifts are camera, lighting, and scene states directed by one master scalar scroll coordinate.
- **Anti-Gimmick Guarantee:** Cartoon characters, mascots, floating disembodied limbs, and playful animation states (`juggle`, `celebrate`, `present`, `think`) are permanently banned across all files, enforced by ESLint and Playwright (`qa/no-mascot.spec.ts`).

```
       ORGANIC ("Ink")                          ARCHITECTURAL ("Structure")
 ┌───────────────────────────────┐          ┌──────────────────────────────────┐
 │ • Liquid-Ridge Wave Shader    │    +     │ • 5-Line Hairline Grid + Motes   │
 │ • 16-Ridge Biometric Relief   │          │ • Single Fixed WebGL Canvas      │
 │ • Organic Wave Transitions    │          │ • 900vh Inertial Scroll Model    │
 │ • Chiaroscuro Atmospheric Rim │          │ • Strict Monospace Data Diet     │
 └───────────────────────────────┘          └──────────────────────────────────┘
                 │                                            │
                 └───────────────────────┬────────────────────┘
                                         ▼
                   "FINGERPRINT FUTURISM: IMPRINT" (v5.0)
             Spatial Midnight · Planetary Core · Inertial Scroll Sweep
```

### 1.1 Architecture Evolution Log
| Version | Milestone | Architectural Shift & Remediation |
|---|---|---|
| **v1.0** | Sterile SaaS | Generic white cards and blue buttons. Felt like an unbranded template. Established the 16-ridge mark. |
| **v2.0** | Playful Futurism | Over-corrected with cartoon characters and floating limbs. Permanently banned mascots via `qa/no-mascot.spec.ts`. |
| **v3.0** | Fingerprint Futurism Baseline | Introduced 3D fingerprint core, but mixed light cream surfaces with dark canvases, causing visual jarring. |
| **v4.3** | Spatial Midnight Elevation | Elevated the entire platform to Spatial Midnight (`#050B17`). Implemented content protection zones and Drei `<View>` ports. |
| **v5.0** | **"Imprint" (Scroll-Directed Planet)** | Unified the homepage into **one cinematic 3D experience**: single fixed WebGL canvas, 900vh inertial scroll engine (`0.025` lerp), 324° camera sweep, extruded spherical ridges, 4 capability satellites, liquid GLSL backdrop, 7 editorial chapter slides, and accessible fallback. |

---

## 2. Page Shell, Scroll Engine & Layer Stack

### 2.1 900vh Inertial Scroll Architecture
The homepage operates on a **900vh physical scroll container** where scroll position drives all 3D camera sweeps, satellite orbits, light mote turbulence, and slide activations:
- **Container Structure:** `<div id="imprint-experience" style="height: 900vh; min-height: 900vh; background: #000; overflow-x: hidden;">` followed by the native crawlable enterprise `<footer>` in normal document flow.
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
Every UI element on the homepage conforms to the strict z-index hierarchy:

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ z = 9998 / 9999 : Dual-Ring Custom Cursor (Outer 40px lerp / Inner 6px snap) │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 20          : Header (.main-header) with Logo, Nav, SAP Badge, CTA Pill  │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 10          : Cinematic Container (.slide chapters 1–7 + blur-up titles) │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 5           : Fixed Grid Overlay (70px rule, 5 hairlines, dots, stories) │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 1           : Fixed WebGL Canvas (#webgl: Shader plane + Planet + Motes) │
├──────────────────────────────────────────────────────────────────────────────┤
│ Normal Flow     : Enterprise Footer (Selectable, Crawlable, ISO 27001 links) │
└──────────────────────────────────────────────────────────────────────────────┘
```

| Z-Index | Layer Name | Selector / Component | Description & Pointer Events |
|:---:|---|---|---|
| **`1`** | Fixed WebGL Canvas | `#webgl`, `<ExperienceCanvas />` | Single R3F scene. Fixed inset-0. `pointer-events: none` on canvas, satellite raycasting enabled. |
| **`5`** | Grid Overlay | `<GridOverlay />` | 70px horizontal rule, 5 vertical hairlines with drifting dots, and 7-dash stories progress. `pointer-events: none`. |
| **`10`** | Cinematic Slides | `<CinematicContainer />`, `<Slides />` | Fixed container hosting 7 chapter slides. Inactive slides `pointer-events: none`, active slide `pointer-events: auto`. |
| **`20`** | Fixed Header | `<Header />` | Logo, 4 center nav links, SAP Gold Partner badge, LinkedIn link, magnetic Contact pill button. `pointer-events: auto`. |
| **`9998/9999`** | Dual-Ring Cursor | `<Cursor />` | Inner 6px point (`z: 9999`), Outer 40px/64px ring (`z: 9998`). Hidden on touch / reduced motion. |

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
      toneMappingExposure: 2.0,
    }}
    dpr={dpr} // Capped at 1.5 desktop, 1.25 mobile
    camera={{ fov: 50, near: 0.1, far: 100, position: [0, 0.2, 3.0] }}
    onCreated={({ gl, scene }) => {
      scene.background = new THREE.Color('#000000');
      scene.fog = new THREE.FogExp2('#000000', 0.012);
      gl.domElement.id = 'webgl';
      gl.domElement.style.position = 'fixed';
      gl.domElement.style.inset = '0';
      gl.domElement.style.zIndex = '1';
    }}
  />
  ```
- **Lifecycle Optimization:** Frameloop switches dynamically between `"always"` and `"never"` based on document visibility state (`document.visibilityState === 'visible'`).
- **Gzipped Chunk Budget:** 3D dependencies are loaded dynamically via `next/dynamic` (`ssr: false`). Production bundle analyzer verifies total gzipped size of the 3D chunk is **234.9 KB** (strictly below the 300 KB ceiling).

### 3.2 Fingerprint Planet Core (`Planet.tsx`)
The central celestial hero is a ceramic-glass sphere embossed with the 16 extruded ridges of the Ink IT logo:
1. **Sphere Body ($R = 1.25$):**
   - High-refraction ceramic-glass physical material (`MeshPhysicalMaterial`).
   - Color: `#07161d`, Roughness: `0.28`, Metalness: `0.10`, Clearcoat: `0.65`, Clearcoat Roughness: `0.15`, Transmission: `0.15`.
   - Procedural latitude/longitude hairlines generated via an offscreen 1024×512 canvas texture mapped to the sphere.
2. **16 Extruded Biometric Ridges:**
   - 16 authentic vector paths (`ridge-00` through `ridge-15`) parsed from `/public/brand/ink-fingerprint-mark.svg` via Three.js `SVGLoader`.
   - Extruded with `depth: 0.36` and `bevelSegments: 3`.
   - Vertices spherically projected over the sphere surface:
     $$\mathbf{P}_{\text{sphere}} = \frac{\mathbf{P}}{\|\mathbf{P}\|} \cdot (R + z_{\text{extrude}})$$
   - Ridges merged into a single draw-call geometry via `BufferGeometryUtils.mergeGeometries`, embedding an attribute `aRidgeIndex` (0–15).
3. **GPU Emissive Core Pulse Wave:**
   - Custom GLSL injection in `MeshStandardMaterial.onBeforeCompile`:
     ```glsl
     // Vertex Shader
     uniform float uTime;
     attribute float aRidgeIndex;
     varying float vRidgePulse;
     
     #include <begin_vertex>
     float ridgePhase = aRidgeIndex * (6.2831853 / 16.0);
     vRidgePulse = 0.5 + 0.5 * sin(uTime * (6.2831853 / 6.0) - ridgePhase);
     
     // Fragment Shader
     varying float vRidgePulse;
     uniform float uPulseAmp;
     
     #include <emissivemap_fragment>
     totalEmissiveRadiance += emissive * (vRidgePulse * uPulseAmp);
     ```
4. **Interactive Mouse Tilt & Idle Spin:**
   - Idle continuous rotation: $0.05 \text{ rad/s}$ around the Y-axis.
   - Mouse parallax lerp: Yaw $[-0.20, 0.20] \text{ rad}$, Pitch $[-0.15, 0.15] \text{ rad}$ with damping $0.05$.
   - Global scale: Normalized to max dimension $3.5$ units, pivot shifted to $y = -0.40$ to ground the sphere visually.

### 3.3 Keplerian Capability Satellites (`Satellites.tsx`)
Four physical capability satellites orbit the fingerprint planet on inclined Keplerian rings, representing Ink IT's 4 capability families:

```
                          ┌───────────────────────────┐
                          │   Data, AI & Supply Chain │ (Violet #9B6BFF, r=3.35, -22°)
                          └─────────────┬─────────────┘
                                        │
             ┌────────────────────────┐ │ ┌────────────────────────┐
             │ People & Workforce     │─┼─│ Core ERP & Platform    │
             │ (Cyan #38BDF8, r=2.95) │ │ │ (Amber #FFB547, r=2.55)│
             └────────────────────────┘ │ └────────────────────────┘
                                        │
                          ┌─────────────┴─────────────┐
                          │   Customer Experience     │ (Teal #22A9A2, r=2.15, +28°)
                          └───────────────────────────┘
                                        │
                             [ FINGERPRINT PLANET ]
```

| Capability Family | Orbit Radius ($r$) | Inclination | Orbit Speed | Brand Hex | Point Light Spill |
|---|:---:|:---:|:---:|:---:|:---:|
| **Customer Experience** | $2.15$ | $+28^\circ$ | $0.72$ | `#22A9A2` (Teal) | $0.8 \text{ int}$, $2.5 \text{ dist}$ |
| **Core ERP & Platform** | $2.55$ | $-34^\circ$ | $0.54$ | `#FFB547` (Amber) | $0.8 \text{ int}$, $2.5 \text{ dist}$ |
| **People & Workforce** | $2.95$ | $+42^\circ$ | $0.41$ | `#38BDF8` (Cyan) | $0.8 \text{ int}$, $2.5 \text{ dist}$ |
| **Data, AI & Supply Chain** | $3.35$ | $-22^\circ$ | $0.32$ | `#9B6BFF` (Violet) | $0.8 \text{ int}$, $2.5 \text{ dist}$ |

**Satellite Dynamic States:**
1. **Normal Orbital State:** Satellites trace continuous Keplerian paths with billboarded HTML chips and physical colored light spill illuminating the planet ridges.
2. **Chapter 3 Sub-Beat Focus:** When scrolling through Chapter 3 (Capabilities), the active satellite glides forward ($z \to 1.2$, scale $1.4$), while other satellites attenuate to $0.3$ scale and $0.25$ opacity.
3. **Chapter 7 Radial Convergence:** At scroll $0.94 \to 1.00$, all 4 satellites collapse radially inward toward the planet center, merging capabilities into the final consultation CTA.
4. **Pointer Raycasting:** Satellites expand by $1.25\times$ on hover and accept click interactions to navigate directly to their respective capability sub-beats.

### 3.4 Liquid-Ridge Wave Backdrop Shader (`WaveBackdrop.tsx`)
A camera-local quad positioned at $z = -8.0$ executes a procedural GLSL liquid-noise shader that shifts color along the scroll trajectory:
- **Top of Page (Scroll 0.0):** Rich Ink Teal (`#0A2624` base with `#22A9A2` wave peaks).
- **Bottom of Page (Scroll 1.0):** Deep Midnight Indigo (`#050814` base with `#161338` wave peaks).
- **Noise Algorithm:** 4-octave simplex fractional Brownian motion (fBm) driving smooth undulating liquid waves behind the planet.

### 3.5 Light Mote Particle System (`Motes.tsx`)
- **Particle Count:** 450 additive motes on desktop; 220 motes on mobile.
- **Deterministic PRNG:** Uses a pure linear congruential generator (LCG) to satisfy React 19 compiler purity standards.
- **Palette Split:** 60% Illuminated Teal (`#65DCD0`), 25% Ice Cyan (`#38BDF8`), 15% Warm Amber (`#FFB547`).
- **Scroll Turbulence:** Motes drift vertically with upward Brownian sway, accelerating and spiraling when scroll velocity spikes.

### 3.6 Chiaroscuro Lighting Rig
The 3D stage utilizes a high-contrast cinematic lighting rig designed to carve the planet's silhouette out of the deep void:
1. **Ambient Void Fill:** `intensity: 0.10`, `#ffffff`.
2. **Key Spotlight:** `intensity: 18.0`, position `[4, 6, 3]`, angle $\pi/4$, penumbra $0.9$, 2048×2048 soft shadow map.
3. **Cool Mint Rim:** `intensity: 10.0`, position `[-5, 3, -4]`, color `#bff7f0` (defines the outer ridge silhouette).
4. **Warm Ambient Kicker:** `intensity: 0.8`, position `[-2, -4, 2]`, color `#ffe9cc` (subtle underside fill).
5. **Counter-Rim Amber Reflection:** `intensity: 2.0`, position `[5, 4, -5]`, color `#FFB547` (recalls SAP Gold Partner heritage).

---

## 4. Scroll-Directed Camera Sweep Matrix (`CameraController.tsx`)

A single scalar value $\text{scroll} \in [0, 1]$ drives the Three.js perspective camera along a smooth **324° orbital sweep** around the planet:

$$\theta(\text{scroll}) = \text{scroll} \times 5.65 \text{ rad} \quad (\approx 324^\circ)$$
$$r(\text{scroll}) = 6.2 - \sin(\text{scroll} \cdot \pi) \times 1.8$$
$$x(\text{scroll}) = \sin(\theta) \times r - x_{\text{offset}}$$
$$z(\text{scroll}) = \cos(\theta) \times r$$
$$y(\text{scroll}) = 0.4 + \sin(\text{scroll} \cdot 2\pi) \times 0.6$$

### 4.1 Screen-Space Content Protection & Left Framing
To protect typography legibility, the camera target incorporates a dynamic horizontal offset:
- On desktop viewports, $x_{\text{offset}} = 0.65$ shifts the planet into the **Left 44% Safe Zone**, ensuring the **Right 56% Safe Zone** remains clear for slide titles, prose, and interactive chips.
- During Chapter 3 sub-beats, the camera target gently blends toward the coordinates of the focused capability satellite.

```
VIEWPORT 0% ────────────────────────── 44% ─────────────────────────────── 100%
┌──────────────────────────────────────┬──────────────────────────────────────┐
│                                      │                                      │
│         3D CELESTIAL SAFE ZONE       │       EDITORIAL CONTENT SAFE ZONE    │
│                                      │                                      │
│    [16-Ridge Fingerprint Planet]     │    "Let’s do it Together"            │
│       Extruded relief ridges         │    Per-letter blur-up typography     │
│       Glow wave core pulse           │                                      │
│                                      │    [Enterprise Capabilities]         │
│    [Keplerian Satellite Orbits]      │    [Verified Telemetry Stats]        │
│                                      │    [Client Proof Carousel]           │
└──────────────────────────────────────┴──────────────────────────────────────┘
```

---

## 5. The 7 Chapter Slides & Content Binding

The 900vh scroll span is mapped into 7 discrete editorial chapters, defined by active scroll intervals in `ScrollDirector.ts` and rendered in `Slides.tsx`:

```
SCROLL 0.00 ──────── 0.20 ──────── 0.38 ──────── 0.65 ──────── 0.755 ─────── 0.86 ──────── 0.97 ──── 1.00
      │            │            │            │            │            │            │        │
    Ch 1         Ch 2         Ch 3         Ch 4         Ch 5         Ch 6         Ch 7     Footer
   (Hero)     (Clean Core) (Offerings)  (Packages)  (Why Us?)   (Telemetry)    (CTA)     (Flow)
```

| Chapter # | Chapter ID | Target Scroll | Active Range | Layout & Composition | Primary Content & Telemetry |
|:---:|---|:---:|:---:|---|---|
| **Ch 1** | `slide-ch1-hero-left` | `0.00` | `[-0.10, 0.12]` | Right 56% glass card; planet on left | "Let’s do it Together" · Eyebrow pill · Dual CTAs · SAP Gold Partner / ISO 27001 row |
| **Ch 2** | `slide-ch2-clean-core` | `0.20` | `[0.16, 0.27]` | Staggered 12-column grid | "Hello, Welcome to INK IT SOLUTIONS" · 2014 founding heritage · Link to `/about-us` |
| **Ch 3** | `slide-ch3-capability-constellation` | `0.38` | `[0.31, 0.58]` | 4 swappable sub-beat cards | "Discover What We Do" · 4 Satellite capability families · 25 real service chips |
| **Ch 4** | `slide-ch4-transformation-engine` | `0.65` | `[0.61, 0.70]` | Bottom-anchored glass card | "PREMIUM PACKAGED SOLUTIONS" · Certified IP: ChatINK, SAPBlox, E3 CX, HR Imprint |
| **Ch 5** | `slide-ch5-trusted-enterprise` | `0.755` | `[0.72, 0.79]` | 4-column horizontal value grid | "Why Choose Us?" · 24/7 Support, Swift Delivery, ROI Strategy, Customer Focus |
| **Ch 6** | `slide-ch6-verified-scale` | `0.86` | `[0.81, 0.92]` | Split 12-column: Stats left, Quotes right | 300 Consultants, 30+ Packages, 45 POCs, 50+ Clients · 9 Verbatim Testimonials |
| **Ch 7** | `slide-ch7-final-imprint` | `0.97` | `[0.94, 1.00]` | Centralized consultation portal | "Experience Premium Consultations" · Satellite convergence · Magnetic Contact CTA |

### 5.1 Per-Letter Blur-Up Animation (`SplitTitle.tsx`)
Slide headings utilize split-character DOM spans for a staggered blur-to-focus reveal:
- Each character: `<span class="char" aria-hidden="true">` with full title preserved in parent `aria-label`.
- Transition CSS:
  ```css
  .char {
    display: inline-block;
    opacity: 0;
    transform: translateY(50px);
    filter: blur(12px);
    transition: opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1),
                transform 0.8s cubic-bezier(0.25, 1, 0.5, 1),
                filter 0.8s cubic-bezier(0.25, 1, 0.5, 1);
  }
  .slide.active .char {
    opacity: 1;
    transform: none;
    filter: blur(0);
  }
  ```

### 5.2 Real Content Specifications & Data Integrity
Every string, number, and client testimonial in the build is verified against repository data and live site records:
1. **Verified Telemetry:**
   - **300** Consultants
   - **30+** Packaged Solutions
   - **45** Proofs of Concept (POCs)
   - **50+** Enterprise Clients
2. **25 Real Offerings in 4 Families (`data/capabilityFamilies.ts`):**
   - *Customer Experience:* SAP Commerce Cloud, Sales Cloud, Service Cloud, CPQ, Customer Engagement Platform, CDP, Order Management, Enterprise Service Management, Field Service Management.
   - *Core ERP & Platform:* SAP S/4HANA Cloud (Public/Private), Clean Core ERP, SAP BTP, Integration Suite, SAP Joule AI.
   - *People & Workforce:* SAP SuccessFactors HCM, Workzone, Fieldglass, HR Imprint, Payroll STP Phase 2.
   - *Data, AI & Supply Chain:* SAP Datasphere, Analytics Cloud (SAC), Extended Warehouse Management (EWM), Transportation Management (TM), Supply Chain Planning, Process Automation.
3. **9 Verbatim Testimonials (`data/testimonials.ts`):**
   - Bapcor, Renaissance Services, Titan ICT, Deakin University, Discoverr.AI, Essity, Electrolux, Mitre10, Zespri.
   - Includes hidden screen-reader transcript (`<div className="sr-only">`) to guarantee full accessibility and crawlability.
4. **Corporate Presence & Certifications:**
   - Melbourne HQ: `Suite 119, 370 St Kilda Road, Melbourne, VIC – 3004`
   - Phone: `04 23297917` (`tel:0423297917`)
   - Email: `info@inkitsolutions.com.au`
   - Badges: SAP Gold Partner (Partner Maturity Award 2025), ISO 27001 ISMS, Oracle Partner CoE.

---

## 6. Overlay UI, Grid & Cursor Mechanics

### 6.1 Fixed Header (`Header.tsx`)
- Fixed at top (`z-index: 20`, `pointer-events: auto`, `padding: 20px 0`).
- **Left:** Authentic white Ink IT logo SVG (`/public/brand/ink-it-logo-white.svg`, height 28px).
- **Center Nav:** `OUR OFFERINGS` (scrolls to Ch 3), `MEDIA` (`/blog`), `OUR STORY` (scrolls to Ch 2), `COE` (`/gcc`). Links feature teal underline slide-in animations.
- **Right:** SAP Gold Partner badge, LinkedIn icon, Careers link, and pill button **Contact** (`/contact-us`) with 6px magnetic spring radius and trailing hollow dot.
- **Mobile:** Accessible hamburger trigger and slide-out navigation drawer.

### 6.2 5-Line Hairline Grid & Drifting Nodes (`GridOverlay.tsx`)
- **Top Horizontal Rule:** Fixed at `top: 70px`, `1px` hairline (`rgba(255, 255, 255, 0.12)`).
- **5 Vertical Hairlines:** Distributed across viewport with `justify-content: space-between`. Line 3 begins below the 70px header rule.
- **Scroll-Drifting Dots:** 2 dots per hairline (6px diameter, glow `0 0 4px rgba(255,255,255,0.15)`). Exactly 1 in 4 dots is tinted `#22A9A2` at 60% opacity. Dot positions drift continuously with scroll velocity:
  $$y = [(\text{startY} + \text{scroll} \times \text{speed}) \pmod{100} + 100] \pmod{100}$$
- **Stories Progress Bar (`StoriesProgress.tsx`):** Anchored to the 5th vertical line. Displays a column of 7 dashes (one per chapter, $2\text{px} \times 40\text{px}$). Each dash fills proportionally as scroll advances through its chapter interval:
  $$\text{fillHeight} = \text{clamp}\left(\frac{\text{scroll} - \text{start}_i}{\text{end}_i - \text{start}_i}, 0, 1\right) \times 100\%$$

### 6.3 Dual-Ring Custom Cursor (`Cursor.tsx`)
- **Inner Dot:** 6px solid `#ffffff`, snaps immediately to pointer coordinates.
- **Outer Ring:** 40px diameter, `1.5px solid rgba(255, 255, 255, 0.70)`, follows pointer with inertial lerp $0.20/\text{frame}$.
- **Interactive Hover States:** Over interactive links and buttons (`data-cursor="EXPLORE"`, `data-cursor="VIEW"`), the outer ring expands to 64px, gains a subtle teal fill `rgba(34, 169, 162, 0.12)`, and renders an uppercase micro-label in Inter 12px.
- **Touch / Reduced Motion Guard:** Automatically suppressed on touch devices (`@media (pointer: coarse)`) and under reduced motion preferences.

---

## 7. Color System & Design Tokens

Design tokens are declared in `app/globals.css` and mapped to Tailwind CSS utilities.

### 7.1 Master Palette
| Token Variable | Hex / Value | Architectural Role |
|---|---|---|
| `--space-midnight` | `#050B17` | Global void base, body background floor |
| `--space-navy` | `#081426` | Deep atmospheric navy, radial horizon backdrop |
| `--space-surface` | `#0B1928` | Elevated glass card background (80% backdrop blur) |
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

## 8. Typography & Layout Rules

1. **Absolute 12px Sizing Floor:** No text element renders below `12px` (`0.75rem`).
2. **Strict Monospace Data Diet:** Monospace (`Geist Mono`, `font-mono`) is strictly restricted to verified operational telemetry (e.g. `300`, `30+`, `45`, `50+`), coordinates, and technical indices. Never applied to headings, nav, eyebrows, or body prose.
3. **No Nested Cards:** No card may contain another card. Nested groups must use flat background tints or hairline dividing rules.
4. **Smart Punctuation:** All typography enforces smart typographic quotes and apostrophes (`’`, `“`, `”`).

---

## 9. Accessibility (WCAG 2.2 AA) & Fallback Engine

### 9.1 Accessible Reduced-Motion Engine (`ExperienceFallback.tsx`)
When `prefers-reduced-motion: reduce` is detected or WebGL context is unavailable:
- The 900vh scroll container and WebGL canvas are **completely bypassed**.
- The page renders a semantic, standard-scrolling document containing all 7 chapters in normal stacked order.
- Chapter 1 mounts `HeroOrbitFallback.tsx`: an authentic static SVG planet with identical visual footprint, ensuring **Cumulative Layout Shift = 0.000 (CLS 0)**.
- Custom cursor is suppressed, returning the native system pointer.
- All 9 client testimonials and 25 capability services render as accessible DOM elements.

### 9.2 Keyboard Navigation & Focus Rings
- High-contrast skip link (`href="#main-content"`).
- Visible 2px `#22A9A2` focus rings with 2px offset on all interactive buttons, links, and form fields.

---

## 10. Complete Component & Directory Map

```
app/
├── globals.css                # Master tokens, scrollbar hide, blur-up .char transitions
├── layout.tsx                 # Root layout, Plus Jakarta Sans + Inter + Geist Mono fonts
├── page.tsx                   # Master homepage mounting <ExperienceRoot />
components/experience/
├── CameraController.tsx      # 324° inertial scroll-directed perspective camera sweep
├── CinematicContainer.tsx    # Fixed z=10 layer holding Header and Slides
├── Cursor.tsx                 # Dual-ring custom cursor with micro-labels
├── ExperienceCanvas.tsx       # Single fixed <Canvas id="webgl"> with lighting & fog
├── ExperienceFallback.tsx     # Accessible static fallback for reduced-motion / no-WebGL
├── ExperienceRoot.tsx         # Client orchestrator with media query listeners
├── GridOverlay.tsx            # 70px rule, 5 vertical hairlines with drifting dots
├── Header.tsx                 # Fixed navigation, logo, SAP badge, magnetic Contact CTA
├── Motes.tsx                  # 450 deterministic additive light motes with scroll turbulence
├── Planet.tsx                 # 16-ridge extruded ceramic-glass fingerprint planet core
├── Satellites.tsx             # 4 inclined Keplerian capability satellites with point lights
├── ScrollDirector.ts          # 0.025 inertia scroll engine & chapter range state machine
├── Slides.tsx                 # 7 chapter slides with split-title blur-up & live quote carousel
├── SplitTitle.tsx             # Per-character DOM span generator for blur-up transitions
├── StoriesProgress.tsx        # 7-dash vertical progress indicator
├── WaveBackdrop.tsx           # Camera-local quad running GLSL liquid noise shader
└── index.ts                   # Experience module barrel exports
data/
├── capabilityFamilies.ts      # 4 capability satellite families and 25 verified services
└── testimonials.ts            # 9 verified enterprise client testimonials
qa/
├── capture-screenshots.spec.ts# 21 screenshot generator (1440x900, 1920x1080, 390x844)
├── content-audit.spec.ts      # 100% DOM real copy, stats, links, and badge validator
├── imprint.spec.ts            # Architecture, single canvas, scroll activation, fallback test
├── no-mascot.spec.ts          # Permanent banned mascot and character grep audit
└── screenshots/imprint/       # 21 verified output screenshots
```

---

## 11. Verification Guardrails & Definition of Done

A release or feature milestone is defined as **Done** only when all conditions are satisfied:

1. **Single Canvas:** Exactly one `<canvas id="webgl">` exists in the DOM with `position: fixed` and `z-index: 1`.
2. **Zero Mascots:** `qa/no-mascot.spec.ts` passes with zero violations across all directories.
3. **Real Content Only:** All stats (`300`, `30+`, `45`, `50+`), services (25), and testimonials (9) match verified data.
4. **Clean Codebase:** `npm run typecheck` and `npm run lint` execute with zero errors.
5. **Reduced Motion:** Verified under `emulateMedia({ reducedMotion: 'reduce' })` with CLS = 0.
6. **Async 3D Budget:** Gzipped async 3D chunk remains $\le 300\text{ KB}$ (currently $234.9\text{ KB}$).
7. **21 Viewport Screenshots:** Generated and verified across 1440×900, 1920×1080, and 390×844 in `qa/screenshots/imprint/`.

---

*Ink IT Solutions — Design System v5.0 ("Fingerprint Futurism: Imprint"). Authoritative specification.*
