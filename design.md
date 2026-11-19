# Ink IT Solutions — Comprehensive Design System & Implementation Architecture ("DESIGN.md")

> **Document Status:** Authoritative Design System Specification & Complete Implementation Dossier (v5.1 "Imprint" Production)  
> **Design Codename:** "Fingerprint Futurism: Imprint" (Scroll-Directed Planetary Architecture & Full-Site Ambient Mode)  
> **Source of Truth:** Production codebase (`app/`, `components/experience/`, `components/brand/`, `data/`, `public/brand/`) and verified live crawl (`https://inkitsolutions.com.au`)  
> **Core Concept:** "Ink meets Architecture" — One cinematic 3D experience with the 16-ridge Ink IT fingerprint planet at its core, orbiting capability satellites, and dark, enterprise-trustworthy luxury across all routes.  
> **Tech Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Three.js (r187) · React Three Fiber (`@react-three/fiber`) · `@react-three/drei` · Motion (`motion/react`) · GSAP.  
> **Brand Protagonist:** 16-Ridge Ink IT Fingerprint Mark (`#22A9A2`, `/public/brand/ink-fingerprint-mark.svg`, `ridge-00` through `ridge-15`).  
> **Compliance & Guardrails:** WCAG 2.2 AA (0 Critical, 0 Serious Violations) · ISO/IEC 27001:2022 ISMS · Absolute Mascot & Character Ban.  

---

## 1. Executive Summary & Design System Identity

The Ink IT Solutions platform represents **"Fingerprint Futurism"** elevated to **"Imprint" (v5.1)** — a single unified cinematic stage where enterprise cloud precision converges with organic biometric warmth.

- **"Ink" (Organic Warmth):** Fluid liquid-ridge wave backdrop shader, organic wave section transitions, and the signature 16-ridge biometric fingerprint planet mark.
- **"Architecture" (Enterprise Rigor):** Hairline structural grid with scroll-drifting nodes, stories progress bar, razor borders (`1px solid rgba(255, 255, 255, 0.12)`), Keplerian orbital planes, and monospace telemetry strictly isolated to verified metrics.
- **The Fingerprint as Celestial Planet:** The authentic 16-ridge Ink IT mark is rendered in 3D WebGL as an illuminated planet core with extruded spherical relief ridges, rotating smoothly with mouse tilt and scroll inertia. Ink IT's 4 capability families orbit as physical satellites with real-time colored point-light spill.
- **Single Canvas, Universal Ambient Layer:** Exactly one `<canvas id="webgl">` mounts across the entire site. On the homepage, it executes the full scroll director (900vh camera sweep). On inner pages, it transitions smoothly (via a 600ms tween without remounting) into **Ambient Mode** — parked top-right ($\approx 18\text{vh}$, 35% emissive) with attenuated motes.
- **Absolute Content Truth:** Every string, stat, office address, milestone, and testimonial is programmatically validated against the live website via `scripts/scrape-live.ts` and `data/live/*.json`. Zero invented services, metrics, or testimonials.
- **Anti-Gimmick Guarantee:** Cartoon characters, mascots, floating disembodied limbs, and playful animation states (`juggle`, `celebrate`, `present`, `think`) are permanently banned across all files, enforced by ESLint and Playwright (`qa/no-mascot.spec.ts`).

```
       ORGANIC ("Ink")                          ARCHITECTURAL ("Structure")
 ┌───────────────────────────────┐          ┌──────────────────────────────────┐
 │ • Liquid Sine-Ridge Shader    │    +     │ • 5-Line Hairline Grid + Motes   │
 │ • 16-Ridge Biometric Relief   │          │ • Single Fixed WebGL Canvas      │
 │ • Organic Wave Transitions    │          │ • 900vh Inertial Scroll Model    │
 │ • Chiaroscuro Atmospheric Rim │          │ • Strict Monospace Data Diet     │
 └───────────────────────────────┘          └──────────────────────────────────┘
                 │                                            │
                 └───────────────────────┬────────────────────┘
                                         ▼
                   "FINGERPRINT FUTURISM: IMPRINT" (v5.1)
             Spatial Midnight · Planetary Core · Inertial Scroll Sweep
```

### 1.1 Architecture Evolution Log
| Version | Milestone | Architectural Shift & Remediation |
|---|---|---|
| **v1.0** | Sterile SaaS | Generic white cards and blue buttons. Felt like an unbranded template. Established the 16-ridge mark. |
| **v2.0** | Playful Futurism | Over-corrected with cartoon characters and floating limbs. Permanently banned mascots via `qa/no-mascot.spec.ts`. |
| **v3.0** | Fingerprint Futurism Baseline | Introduced 3D fingerprint core, but mixed light cream surfaces with dark canvases, causing visual jarring. |
| **v4.3** | Spatial Midnight Elevation | Elevated the entire platform to Spatial Midnight (`#050B17`). Implemented content protection zones and Drei `<View>` ports. |
| **v5.0** | "Imprint" (Scroll-Directed Planet) | Unified the homepage into one cinematic 3D experience: single fixed WebGL canvas, 900vh inertial scroll engine, 324° camera sweep, 4 capability satellites, 7 editorial chapter slides. |
| **v5.1** | **Content Truth, Fidelity & Site-Wide Coverage** | Corrected all content against live crawl (`scrape-live.ts`), restored exact sine-ridge shader (`WaveBackdrop.tsx`), eliminated Ch1 glass card (bare type + radial scrim), aligned planet framing (centre $x=27\% \pm 2\%$, diameter $58\text{--}64\%$), restored reference dolly ($r = 4.2 - \sin(\text{scroll}\cdot\pi)\cdot 0.6$, idle spin $0.02\text{ rad/s}$), resolved real nav routes, established shared canvas ambient mode, and integrated live data verification layer (`data/`). |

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
Every UI element conforms to the strict z-index hierarchy:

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
- **Gzipped Chunk Budget:** 3D dependencies are loaded dynamically via `next/dynamic` (`ssr: false`). Production bundle analyzer verifies total gzipped size of the 3D chunk is **$\le 300\text{ KB}$**.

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
   - Idle continuous rotation: $0.02 \text{ rad/s}$ around the Y-axis (v5.1 precision calibration).
   - Ridges directly face the camera at Chapter 1.
   - Mouse parallax lerp: Yaw $[-0.20, 0.20] \text{ rad}$, Pitch $[-0.15, 0.15] \text{ rad}$ with damping $0.05$.
   - Global scale: Normalized to max dimension $3.5$ units, pivot shifted to $y = -0.40$ to ground the sphere visually.

### 3.3 Keplerian Capability Satellites (`Satellites.tsx`)
Four physical capability satellites orbit the fingerprint planet on inclined Keplerian rings, hosting Ink IT's 4 capability families:

```
                          ┌───────────────────────────┐
                          │   Data, AI & Supply Chain │ (Violet #9B6BFF, r=3.40, +24°)
                          └─────────────┬─────────────┘
                                        │
             ┌────────────────────────┐ │ ┌────────────────────────┐
             │ People & Workforce     │─┼─│ Core ERP & Platform    │
             │ (Cyan #38BDF8, r=3.05) │ │ │ (Amber #FFB547, r=2.75)│
             └────────────────────────┘ │ └────────────────────────┘
                                        │
                          ┌─────────────┴─────────────┐
                          │   Customer Experience     │ (Teal #22A9A2, r=2.35, +28°)
                          └───────────────────────────┘
                                        │
                             [ FINGERPRINT PLANET ]
```

| Capability Family | Orbit Radius ($r$) | Inclination | Orbit Speed | Brand Hex | Point Light Spill | Real Services Count |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Customer Experience** | $2.35$ | $+28^\circ$ | $0.72$ | `#22A9A2` (Teal) | $0.8 \text{ int}$, $2.5 \text{ dist}$ | 9 services |
| **Core ERP & Platform** | $2.75$ | $+38^\circ$ | $0.54$ | `#FFB547` (Amber) | $0.8 \text{ int}$, $2.5 \text{ dist}$ | 6 services |
| **People & Workforce** | $3.05$ | $-30^\circ$ | $0.41$ | `#38BDF8` (Cyan) | $0.8 \text{ int}$, $2.5 \text{ dist}$ | 4 services |
| **Data, AI & Supply Chain** | $3.40$ | $+24^\circ$ | $0.32$ | `#9B6BFF` (Violet) | $0.8 \text{ int}$, $2.5 \text{ dist}$ | 6 services |

**Satellite Dynamic States:**
1. **Normal Orbital State:** Satellites trace continuous Keplerian paths with billboarded HTML chips and physical colored light spill illuminating the planet ridges.
2. **Chapter 3 Sub-Beat Focus:** When scrolling through Chapter 3 (Capabilities), the active satellite glides forward ($z \to 1.2$, scale $1.4$), while other satellites attenuate to $0.3$ scale and $0.25$ opacity.
3. **Chapter 7 Radial Convergence:** At scroll $0.94 \to 1.00$, all 4 satellites collapse radially inward toward the planet center, merging capabilities into the final consultation CTA.
4. **Pointer Raycasting:** Satellites expand by $1.25\times$ on hover and accept click interactions to navigate directly to their respective capability sub-beats.
5. **Frustum Bounding Assurance:** Orbit radii are scaled so the outermost ring ($r=3.40$) remains strictly within the camera frustum throughout the entire 324° orbital trajectory.

### 3.4 Liquid Sine-Ridge Wave Backdrop Shader (`WaveBackdrop.tsx`)
A camera-local quad positioned at $z = -8.0$ executes a layered sine-ridge field shader with crisp specular cresting (`crispSpecular`, `scrollDeform`, `waveField`):
- **Crest Top:** Ink Teal (`c0_crest ≈ vec3(0.12, 0.55, 0.53)`).
- **Crest Bottom:** Deep Midnight Indigo (`c1_crest ≈ vec3(0.20, 0.30, 0.62)`).
- **Shader Formula Constants:** `time * 0.08`, frequencies `[2.4, 3.2, 4.0]`, angles `[0.6, -0.7, 1.2]`, weights `[0.50, 0.35, 0.15]`.
- **Dynamic Scroll Deformation:** `scrollDeform = scroll * 5.0`, specular crest multiplier $1.4$, vignette $1 - \text{dot}(\mathbf{uv}, \mathbf{uv}) \times 0.12$.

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
$$r(\text{scroll}) = 4.2 - \sin(\text{scroll} \cdot \pi) \times 0.6 \quad \text{(Reference Dolly)}$$
$$x(\text{scroll}) = \sin(\theta) \times r - x_{\text{offset}}$$
$$z(\text{scroll}) = \cos(\theta) \times r$$
$$y(\text{scroll}) = 0.4 + \sin(\text{scroll} \cdot 2\pi) \times 0.6$$

### 4.1 Screen-Space Content Protection & Left Framing (v5.1 Calibration)
- **Planet Center:** Anchored at $x = 27\% \pm 2\%$ of viewport width on desktop.
- **Planet Visible Diameter:** Sized to $58\text{--}64\%$ of viewport height on Chapter 1.
- **Content Column:** Text column starts at $\ge 50\%$ viewport width, leaving a dedicated protection channel.
- **Bare Type Presentation (F3 Fix):** Chapter 1 type sits directly over the canvas with an ultra-soft radial scrim ($\le 25\%$ opacity). Heavy, muddying glass card containers are removed.

```
VIEWPORT 0% ──────────── 27% (Planet Core) ──── 50% ───────────────────────── 100%
┌──────────────────────────┬───────────────────┬──────────────────────────────────┐
│                          │                   │                                  │
│   PLANETARY SAFE ZONE    │  BUFFER CHANNEL   │    EDITORIAL CONTENT SAFE ZONE   │
│                          │                   │                                  │
│   [Fingerprint Planet]   │                   │    "Let’s do it Together"        │
│   Diameter 58–64% vh     │                   │    Bare type over canvas         │
│   Centered at x=27% vw   │                   │    Ultra-soft radial scrim       │
│                          │                   │    Dual primary/secondary CTAs   │
│   [Satellite Orbits]     │                   │    SAP Gold / ISO 27001 badges   │
│   Keplerian paths        │                   │                                  │
└──────────────────────────┴───────────────────┴──────────────────────────────────┘
```

---

## 5. The 7 Chapter Slides & Content Truth Binding

The 900vh scroll span is mapped into 7 discrete editorial chapters, defined by active scroll intervals in `ScrollDirector.ts` and rendered in `Slides.tsx`:

```
SCROLL 0.00 ──────── 0.20 ──────── 0.38 ──────── 0.65 ──────── 0.755 ─────── 0.86 ──────── 0.97 ──── 1.00
      │            │            │            │            │            │            │        │
    Ch 1         Ch 2         Ch 3         Ch 4         Ch 5         Ch 6         Ch 7     Footer
   (Hero)      (Welcome)   (Offerings)  (Packages)  (Why Us?)   (Telemetry)    (CTA)     (Flow)
```

| Chapter # | Chapter ID | Target Scroll | Active Range | Layout & Composition | Primary Content & Telemetry |
|:---:|---|:---:|:---:|---|---|
| **Ch 1** | `slide-ch1-hero-left` | `0.00` | `[-0.10, 0.12]` | Bare type with soft radial scrim; planet on left | "Let’s do it Together" · Eyebrow pill · Dual CTAs (`/services`, `/contact-us`) · SAP Gold / ISO 27001 / Oracle badges |
| **Ch 2** | `slide-ch2-welcome` | `0.20` | `[0.16, 0.27]` | Staggered 12-column grid | "Hello, Welcome to INK IT SOLUTIONS" · 2014 founding heritage · Link to `/our-story` |
| **Ch 3** | `slide-ch3-capability-constellation` | `0.38` | `[0.31, 0.58]` | 4 swappable sub-beat blocks with hairline rules | "Discover What We Do" · 4 Satellite capability families · **25 real service chips** |
| **Ch 4** | `slide-ch4-transformation-engine` | `0.65` | `[0.61, 0.70]` | Bottom-anchored flat row container | "PREMIUM PACKAGED SOLUTIONS" · Two confirmed tiles: **PeopleSoft Pre-built Tools** & **HR Imprint** · "View all" → `/services/premium-packaged-solutions` |
| **Ch 5** | `slide-ch5-trusted-enterprise` | `0.755` | `[0.72, 0.79]` | 4-column horizontal value grid with hairlines | "Why Choose Us?" · **Around the Clock Support**, Swift Implementation, ROI Driven Strategy, Customer Driven Focus |
| **Ch 6** | `slide-ch6-verified-scale` | `0.86` | `[0.81, 0.92]` | Split 12-column: Stats left, Quotes right | 300 Consultants, 30+ Packages, 45 POCs, 50+ Clients · **9 Verbatim Testimonials** (incl. `Discoverr.AI (BrangChain)`) |
| **Ch 7** | `slide-ch7-final-imprint` | `0.97` | `[0.94, 1.00]` | Centralized consultation portal | **"Experience Premium and Personalised Consultations"** · Satellite convergence · Magnetic Contact CTA |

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

### 5.2 The 25 Real Services in 4 Capability Families (`data/capabilityFamilies.ts`)
All services match the live site crawl (`https://inkitsolutions.com.au/services`), grouped under the design system's 4 Keplerian families:

#### 1. Customer Experience (Teal `#22A9A2`, $r=2.35$, $+28^\circ$) — 9 Services
- **SAP Commerce Cloud** (`/services/sap-commerce-cloud`): *One stop simplified eCommerce solution*
- **SAP Sales Cloud** (`/services/sap-sales-service-cloud`): *Modern sales automation for connected customer experiences*
- **SAP Service Cloud** (`/services/sap-sales-service-cloud`): *Deliver responsive service experiences across every channel*
- **SAP CPQ** (`/services/sap-cpq`): *Simplify complex quoting, pricing, approvals, and proposals*
- **SAP Customer Engagement Platform** (`/services/sap-customer-engagement`): *Unify customer interactions across sales, service, and experience*
- **SAP Customer Data Platform** (`/services/customer-data-platform`): *Connect customer data for trusted, personalised engagement*
- **SAP Order Management Services** (`/services/order-management-service`): *Streamline order capture, orchestration, fulfilment, and service*
- **SAP Enterprise Service Management** (`/services/sap-esm`): *Extend service management practices across the enterprise*
- **SAP Field Service Management** (`/services/sap-fsm`): *Simplify field work processes and service revenue*

#### 2. Core ERP & Platform (Amber `#FFB547`, $r=2.75$, $+38^\circ$) — 6 Services
- **SAP S/4HANA Cloud Public/Private** (`/services/sap-s-4-hana`): *Resource planning, integration, implementation, and migration*
- **SAP ECC** (`/services/sap-ecc`): *Optimise SAP ECC while planning a path to S/4HANA*
- **SAP BTP** (`/services/sap-btp-service`): *Build, integrate, and automate with SAP’s innovation platform*
- **SAP Cloud ALM** (`/services/sap-cloud-alm-service`): *Application lifecycle management for SAP implementations*
- **SAP Signavio** (`/services/sap-signavio`): *Process intelligence for transformation and improvement*
- **Oracle E-Business Suite** (`/services/oracle-services`): *Deliver business faster, better, and to high standards*

#### 3. People & Workforce (Cyan `#38BDF8`, $r=3.05$, $-30^\circ$) — 4 Services
- **SAP SuccessFactors HCM** (`/services/successfactors`): *Cloud human capital management for modern workforces*
- **Oracle PeopleSoft HCM & Campus** (`/services/peoplesoft`): *Dedicated PeopleSoft Centre of Excellence services*
- **HR Imprint** (`/services/sap-hr-imprint`): *Ink-built SAP qualified packaged solution for HR transformation*
- **SAP Fieldglass** (`/services/sap-fieldglass`): *Manage external workforce and services procurement*

#### 4. Data, AI & Supply Chain (Violet `#9B6BFF`, $r=3.40$, $+24^\circ$) — 6 Services
- **SAP Joule** (`/services/sap-joule-service`): *Enterprise AI copilot embedded across SAP solutions*
- **SAP Business AI for CX** (`/services/sap-business-ai-cx`): *Use SAP AI to improve customer experience workflows*
- **SAP Business Data Cloud** (`/services/sap-bdc`): *Unify SAP and third-party data for trusted analytics*
- **SAP Analytics Cloud** (`/services/sap-analytics-cloud`): *Plan, analyse, and act with connected enterprise insights*
- **SAP Ariba** (`/services/sap-ariba-service`): *Improve sourcing, procurement, and supplier collaboration*
- **SAP Integrated Business Planning** (`/services/sap-ibp`): *Connect supply chain planning across demand and supply*

### 5.3 9 Verbatim Testimonials (`data/testimonials.ts`)
1. **Bapcor:** *“We all work as one”* — Digital Transformation Head
2. **Renaissance Services:** *“Excellent”* — Chief People Officer
3. **Titan ICT:** *“Simple, Collaborative & Cost Effective”* (corrected from live typo "Collobarative") — Sales Head
4. **Deakin University:** *“Highly skilled, tremendous support”* — Lead, HR System
5. **Discoverr.AI (BrangChain):** *“Helped us from day one”* — Chief Executive Officer
6. **Essity:** *“Practical excellence”* — CIO
7. **Electrolux:** *“Strong commitment”* — Technology Head
8. **Mitre10:** *“Expert guidance”* — Senior Vice President of Development and Innovation
9. **Zespri:** *“Professional team”* — Principal Client Delivery Manager

---

## 6. Overlay UI, Navigation & Site-Wide Chrome

### 6.1 Fixed Header (`Header.tsx`)
- Fixed at top (`z-index: 20`, `pointer-events: auto`, `padding: 20px 0`).
- **Left:** Authentic white Ink IT logo SVG (`/public/brand/logo-white.svg`, height 28px).
- **Center Nav (Resolved Routes from Live Bundle):**
  - **OUR OFFERINGS:** Links to `/services` (and smooth-scrolls to Ch 3 on homepage).
  - **MEDIA:** Links to `/blog` (primary route for news, awards, blog).
  - **OUR STORY:** Links to `/our-story` (and smooth-scrolls to Ch 2 on homepage).
  - **COE:** Links to `/gcc` (Global Competence / Capability Center).
- **Right:** SAP Gold Partner badge, LinkedIn icon, Careers external link (`https://careers.inkitsolutions.com.au/`), and pill button **Contact** (`/contact-us`) with magnetic hover pull.
- **Mobile Drawer:** Accessible hamburger trigger and slide-out navigation drawer with all links plus careers and contact.

### 6.2 5-Line Hairline Grid & Drifting Nodes (`GridOverlay.tsx`)
- **Top Horizontal Rule:** Fixed at `top: 70px`, `1px` hairline (`rgba(255, 255, 255, 0.12)`).
- **5 Vertical Hairlines:** Distributed across viewport with `justify-content: space-between`.
- **Scroll-Drifting Dots:** 2 dots per hairline (6px diameter, glow `0 0 4px rgba(255,255,255,0.15)`). 1 in 4 dots tinted `#22A9A2`.
- **Stories Progress Bar (`StoriesProgress.tsx`):** Anchored to the 5th vertical line. Displays a column of 7 dashes ($2\text{px} \times 40\text{px}$), filling proportionally per active chapter.

### 6.3 Dual-Ring Custom Cursor (`Cursor.tsx`)
- **Inner Dot:** 6px solid `#ffffff`, snaps immediately to pointer coordinates.
- **Outer Ring:** 40px diameter, `1.5px solid rgba(255, 255, 255, 0.70)`, follows pointer with inertial lerp $0.20/\text{frame}$.
- **Interactive Hover States:** Over interactive links and buttons (`data-cursor="EXPLORE"`, `data-cursor="VIEW"`), outer ring expands to 64px, gains a subtle teal fill `rgba(34, 169, 162, 0.12)`, and renders an uppercase micro-label in Inter 12px.
- **Touch / Reduced Motion Guard:** Automatically suppressed on touch devices (`@media (pointer: coarse)`) and under reduced motion preferences.

---

## 7. Site-Wide Ambient Mode & Inner Pages

To extend the visual language across every route without performance degradation:
- **Shared WebGL Layer:** Exactly one `<canvas>` mounts in the root layout.
- **Ambient Mode (Non-Home Routes):**
  - Liquid sine-ridge shader backdrop active.
  - Fingerprint planet scaled down to $\approx 18\text{vh}$, parked in the upper right quadrant ($x \approx 0.75, y \approx 0.65$), with reduced emissive glow ($35\%$).
  - Light motes attenuated to $40\%$ density.
  - Scroll influence smoothed to $\times 0.5$ speed.
  - Page transitions between `/` and inner pages execute via a 600ms GSAP camera/planet transform tween with **zero canvas unmount/remount**.
- **Inner Page Structure:**
  - Header, footer, hairline grid, and dual-ring cursor remain consistent.
  - Headings use SplitTitle blur-up typography.
  - Dedicated layouts for `/services`, `/services/[slug]`, `/services/premium-packaged-solutions`, `/our-story`, `/contact-us`, `/blog`, and `/gcc`.

---

## 8. Color System & Design Tokens

Design tokens are declared in `app/globals.css` and mapped to Tailwind CSS utilities.

### 8.1 Master Palette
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

## 9. Typography & Layout Rules

1. **Absolute 12px Sizing Floor:** No text element renders below `12px` (`0.75rem`).
2. **Strict Monospace Data Diet:** Monospace (`Geist Mono`, `font-mono`) is strictly restricted to verified operational telemetry (e.g. `300`, `30+`, `45`, `50+`), coordinates, and technical indices. Never applied to headings, nav, eyebrows, or body prose.
3. **No Nested Cards:** No card may contain another card. Nested groups must use flat background tints or hairline dividing rules.
4. **Smart Punctuation:** All typography enforces smart typographic quotes and apostrophes (`’`, `“`, `”`).

---

## 10. Accessibility (WCAG 2.2 AA) & Fallback Engine

### 10.1 Accessible Reduced-Motion Engine (`ExperienceFallback.tsx`)
When `prefers-reduced-motion: reduce` is detected or WebGL context is unavailable:
- The 900vh scroll container and WebGL canvas are **completely bypassed**.
- The page renders a semantic, standard-scrolling document containing all 7 chapters in normal stacked order.
- Chapter 1 mounts `HeroOrbitFallback.tsx`: an authentic static SVG planet with identical visual footprint, ensuring **Cumulative Layout Shift = 0.000 (CLS 0)**.
- Custom cursor is suppressed, returning the native system pointer.
- All 9 client testimonials and 25 capability services render as accessible DOM elements.

### 10.2 Keyboard Navigation & Focus Rings
- High-contrast skip link (`href="#main-content"`).
- Visible 2px `#22A9A2` focus rings with 2px offset on all interactive buttons, links, and form fields.

---

## 11. Complete Component & Directory Map

```
app/
├── globals.css                # Master tokens, scrollbar hide, blur-up .char transitions
├── layout.tsx                 # Root layout, Plus Jakarta Sans + Inter + Geist Mono fonts
├── page.tsx                   # Master homepage mounting <ExperienceRoot />
├── our-story/page.tsx         # Our Story page (aliased to /about-us)
├── services/                  # Services listing and dynamic detail routes (/services/[slug])
├── contact-us/page.tsx        # Contact page with verified global delivery centers & map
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
├── WaveBackdrop.tsx           # Camera-local quad running GLSL liquid sine-ridge shader
├── index.ts                   # Experience module barrel exports
data/
├── live/                      # Raw JSON content manifests scraped from live website
├── capabilityFamilies.ts      # 4 capability satellite families and 25 verified services
├── company.ts                 # Verified corporate telemetry, facts, trust signals, and badges
├── milestones.ts              # 12 verbatim corporate milestones (2014–2026)
├── offices.ts                 # Headquarters, regional, global, nearshore & offshore centers
└── testimonials.ts            # 9 verified enterprise client testimonials
scripts/
└── scrape-live.ts             # Programmatic crawler & TypeScript truth layer generator
qa/
├── capture-screenshots.spec.ts# 21 screenshot generator (1440x900, 1920x1080, 390x844)
├── content-audit.spec.ts      # v2 DOM content auditor: real services, stats, and C1 absence check
├── no-mascot.spec.ts          # Permanent banned mascot and character grep audit
└── screenshots/refine/        # Chapter screenshot suite across 3 viewports
reports/
└── content-diff.md            # Phase 1 Gate markdown report documenting live-vs-previous differences
```

---

## 12. Verification Guardrails & Definition of Done

A release or feature milestone is defined as **Done** only when all conditions are satisfied:

1. **Single Canvas:** Exactly one `<canvas id="webgl">` exists in the DOM with `position: fixed` and `z-index: 1`.
2. **Zero Mascots:** `qa/no-mascot.spec.ts` passes with zero violations across all directories.
3. **Real Content Only:** All stats (`300`, `30+`, `45`, `50+`), services (25), milestones (12), offices (11), and testimonials (9) match verified data.
4. **Clean Codebase:** `npm run typecheck` and `npm run lint` execute with zero errors.
5. **Reduced Motion:** Verified under `emulateMedia({ reducedMotion: 'reduce' })` with CLS = 0.
6. **Async 3D Budget:** Gzipped async 3D chunk remains $\le 300\text{ KB}$.
7. **21 Viewport Screenshots:** Generated and verified across 1440×900, 1920×1080, and 390×844 in `qa/screenshots/`.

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

*Ink IT Solutions — Design System v5.1 ("Fingerprint Futurism: Imprint"). Authoritative specification.*
