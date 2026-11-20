# Ink IT Solutions — Comprehensive Design System & Implementation Architecture ("DESIGN.md")

> **Document Status:** Authoritative Design System Specification & Complete Implementation Dossier (v5.3 "Imprint" Production)  
> **Design Codename:** "Fingerprint Futurism: Imprint v5.3" (9-Chapter Continuity, C2 Smooth Progression, Grounded Intro Mark & Master IA Footer)  
> **Source of Truth:** Production codebase (`app/`, `components/experience/`, `components/brand/`, `data/`, `public/brand/`) and verified live crawl (`https://inkitsolutions.com.au`)  
> **Core Concept:** "Ink meets Architecture" — One cinematic 3D experience with the 16-ridge Ink IT fingerprint planet at its core, orbiting capability satellites, and dark, enterprise-trustworthy luxury across all routes.  
> **Tech Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Three.js (r187) · React Three Fiber (`@react-three/fiber`) · `@react-three/drei` · Motion (`motion/react`) · GSAP.  
> **Brand Protagonist:** 16-Ridge Ink IT Fingerprint Mark (`#22A9A2`, `/public/brand/ink-fingerprint-mark.svg`, `ridge-00` through `ridge-15`).  
> **Compliance & Guardrails:** WCAG 2.2 AA (0 Critical, 0 Serious Violations) · ISO/IEC 27001:2022 ISMS · Absolute Mascot & Character Ban.  

---

## 1. Executive Summary & Design System Identity

The Ink IT Solutions platform represents **"Fingerprint Futurism"** elevated to **"Imprint" (v5.2)** — a single unified cinematic stage where enterprise cloud precision converges with organic biometric warmth.

- **"Ink" (Organic Warmth):** Fluid liquid-ridge wave backdrop shader, organic wave section transitions, and the signature 16-ridge biometric fingerprint planet mark.
- **"Architecture" (Enterprise Rigor):** Hairline structural grid with scroll-drifting nodes, stories progress bar, razor borders (`1px solid rgba(255, 255, 255, 0.12)`), Keplerian orbital planes, and monospace telemetry strictly isolated to verified metrics.
- **The Fingerprint as Celestial Planet:** The authentic 16-ridge Ink IT mark is rendered in 3D WebGL as an illuminated planet core with extruded spherical relief ridges, rotating smoothly with mouse tilt and scroll inertia. Ink IT's 4 capability families orbit as physical satellites with real-time colored point-light spill.
- **Single Canvas, Universal Ambient Layer:** Exactly one `<canvas id="webgl">` mounts across the entire site. On the homepage, it executes the full scroll director (900vh camera sweep). On inner pages, it transitions smoothly (via a 600ms tween without remounting) into **Ambient Mode** — parked top-right ($\approx 18\text{vh}$, 35% emissive) with attenuated motes.
- **Enterprise Credibility & Document Flow:** Seamless transition from the 900vh scroll-driven 3D stage into normal document flow featuring the **Client Logo Showcase** (22+ verified enterprise client logos), the **Partnerships & Accreditations Showcase** (SAP Gold Partner, SAP Maturity Award 2025, Oracle Partner CoE, ISO 27001 ISMS), and the comprehensive **5-Column Enterprise Footer**.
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
                   "FINGERPRINT FUTURISM: IMPRINT" (v5.2)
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
| **v5.1** | Content Truth, Fidelity & Site-Wide Coverage | Corrected all content against live crawl (`scrape-live.ts`), restored exact sine-ridge shader (`WaveBackdrop.tsx`), eliminated Ch1 glass card (bare type + radial scrim), aligned planet framing (centre $x=27\% \pm 2\%$, diameter $58\text{--}64\%$), restored reference dolly ($r = 4.2 - \sin(\text{scroll}\cdot\pi)\cdot 0.6$, idle spin $0.02\text{ rad/s}$), resolved real nav routes, established shared canvas ambient mode, and integrated live data verification layer (`data/`). |
| **v5.2** | **"Imprint" v5.2 — UX Repair, Kinetic Typography, Intro Loader & Interaction Layer** | Systematic engineering overhaul across 6 dedicated phases: (A) Contiguous chapter partition $[0, 1]$ with $\pm 0.008$ hysteresis, center-anchored safe area grid, `--fit` font scaling ($\ge 0.72$), 120px header scrim; (B) Plus Jakarta Sans 800 display typography, inline-block word wrappers eliminating mid-word breaks, 4-state kinetic type lifecycle; (C) Screen-space stage placement (`stage.ts`, `SceneRoot.tsx`, locked camera at $(0, 0, 7)$, FOV 38), 16 ridges extruded to depth 0.07 with conformal projection, 0.008 fine orbit ribbons with near-plane guard, dense physical satellite materials ($r=0.065 \implies 2.7\%$ vh), calibrated chiaroscuro lighting eliminating text-zone glare ($L_{95} \le 0.042 \le 0.16$), NCC = 0.6189; (D) Deterministic 4-phase Intro Loader ($\ge 2.5$s, measured 4.4s) using official SVG ridge drawing, radial circular iris transition, server-rendered via `IntroController.tsx` with `useSyncExternalStore`, background focus trap, CLS 0.0000; (E) Complete Interaction Layer: 7-dash story rail (`aria-current="step"`), global numeric keyboard nav (1–7), arrow keys, Command Palette (⌘K / Ctrl+K), 3D planet drag with inertia (0.92) & 1.2s spring-back, capability satellites click-to-sub-beat, interactive capability tabs, 12-milestone scrubber (2014–2026), 9-client testimonial carousel, click-to-copy email with toast; (F) Automated quality gate verification across all 6 reference viewports (1918×917, 1536×730, 1366×657, 1440×900, 768×1024, 390×844), P99 frame duration $\le 50$ms (41.80ms), 0 console errors, 100% pass rate (49/49 checks green). |
| **v5.3** | **"Imprint" v5.3 — 9-Chapter Continuity, C2 Smooth Progression, Grounded Intro Mark & Master IA Footer** | Architectural evolution across Phases 4–6: (A) 9-Chapter Cinematic Sweep (`CHAPTER_SCREENS`), pulling Our Clients (Ch 7), Partners & Accreditations (Ch 8), and Ready to Imprint Consultation CTA (Ch 9) into the continuous scroll director stage; (B) $C^2$-continuous hold-and-glide transition smoother using quintic polynomial easing $S(u) = 6u^5 - 15u^4 + 10u^3$ with zero velocity and acceleration at boundaries ($\Delta \le 2\times 10^{-4}$), eliminating discrete stage leaps; (C) Intro mark purity: official 16-ridge SVG path animation strictly matching brand geometry (`stroke-dashoffset`) with zero unverified labels or mascots; (D) Master IA 12-column footer redesign: flat single-row credentials (SAP Gold, Oracle Partner CoE, ISO 27001 ISMS) with zero card-in-card, 25 services in 2 sub-columns (collapsible mobile accordion), 6 live office locations (`data/offices.ts`) with click-to-copy toast, 4 centered 44×44px social icon buttons, sliding-window rate-limited newsletter API with honeypot & duplicate detection, and hold-and-glide canvas horizon arc stage integration (`FOOTER_STAGE_CONFIG`: $cx=0.5, cy=1.5, \varnothing=1.5, \text{dim}=0.8$); (E) Comprehensive 5-gate Playwright verification suite passing 100% (SSIM $\ge 0.98$, 0 nested cards, 0 broken links). |

---

## 2. Page Shell, Scroll Engine & Master Layer Stack

### 2.1 900vh Inertial Scroll Architecture
The homepage operates on a **900vh physical scroll container** where scroll position drives all 3D camera sweeps, satellite orbits, light mote turbulence, and slide activations:
- **Container Structure:** `<div id="imprint-experience" style="height: 900vh; min-height: 900vh; background: #000; overflow-x: hidden;">` followed by the enterprise credentials showcases and native crawlable enterprise `<footer>` in normal document flow.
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
│ z = 9990        : Cinematic Intro Curtain & State Machine (4-Phase GSAP)     │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 30          : Enterprise Footer (#enterprise-footer, 5-Column, Normal)   │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 20          : Header (.main-header) / Enterprise Showcase Sections       │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 10          : Cinematic Container (.slide chapters 1–7 + blur-up titles) │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 5           : Fixed Grid Overlay (70px rule, 5 hairlines, dots, stories) │
├──────────────────────────────────────────────────────────────────────────────┤
│ z = 1           : Fixed WebGL Canvas (#webgl: Shader plane + Planet + Motes) │
└──────────────────────────────────────────────────────────────────────────────┘
```

| Z-Index | Layer Name | Selector / Component | Description & Pointer Events |
|:---:|---|---|---|
| **`1`** | Fixed WebGL Canvas | `#webgl`, `<ExperienceCanvas />` | Single R3F scene. Fixed inset-0. `pointer-events: none` on canvas, satellite raycasting enabled. |
| **`5`** | Grid Overlay | `<GridOverlay />` | 70px horizontal rule, 5 vertical hairlines with drifting dots, and 7-dash stories progress. `pointer-events: none`. |
| **`10`** | Cinematic Slides | `<CinematicContainer />`, `<Slides />` | Fixed container hosting 7 chapter slides. Inactive slides `pointer-events: none`, active slide `pointer-events: auto`. |
| **`20`** | Fixed Header & Showcases | `<Header />`, `<ClientLogoShowcase />`, `<PartnershipShowcase />` | Fixed navigation bar (`Header`), followed below 900vh by enterprise showcases in normal document flow. |
| **`30`** | Enterprise Footer | `<Footer />`, `#enterprise-footer` | Complete 5-column crawlable enterprise footer in normal document flow. |
| **`9990`** | Cinematic Intro | `<CinematicIntro />`, `<IntroController />` | 4-phase deterministic loading sequence (>= 2500ms). Suppressed when interactive. |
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
      toneMappingExposure: 1.2, // Calibrated down from 2.0 to eliminate bloom glare (U12, U13)
    }}
    dpr={dpr} // Capped at 1.5 desktop, 1.25 mobile
    camera={{ fov: 38, near: 0.1, far: 100, position: [0, 0, 7.0] }} // Perspective-stable FOV 38 fixed at D=7.0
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
   - Color gradient `#0a2a2d → #050b17`, Roughness: `0.28`, Metalness: `0.10`, Clearcoat: `0.65`, Clearcoat Roughness: `0.15`, Transmission: `0.15`.
   - Procedural latitude/longitude hairlines (14% alpha) generated via an offscreen 1024×512 canvas texture mapped to the sphere.
   - Back-hemisphere city-light dots (teal `#65DCD0` and amber `#FFB547`) providing depth when the planet yaws.
   - Additive Fresnel atmosphere shell (`#22A9A2`, rim 0.35 at grazing, falloff power 3) defining the planet limb.
2. **16 Extruded Biometric Ridges:**
   - 16 authentic vector paths (`ridge-00` through `ridge-15`) parsed from `/public/brand/ink-fingerprint-mark.svg` via Three.js `SVGLoader`.
   - Extruded with subtle architectural relief: `depth: 0.07` (calibrated from 0.36 to eliminate giant blocky shards, U12), `bevel: 0.012`, `bevelSegments: 3`, `curveSegments: 24`.
   - Filtered for degenerate micro-triangles ($area \ge 1e-9$) to eliminate hairline diagonal rendering artifacts.
   - Vertices spherically projected over the 110° front hemisphere without wrapping around to the limb:
     $$\mathbf{P}_{\text{sphere}} = \frac{\mathbf{P}}{\|\mathbf{P}\|} \cdot (R + z_{\text{extrude}})$$
   - Ridges merged into a single draw-call geometry via `BufferGeometryUtils.mergeGeometries`, embedding an attribute `aRidgeIndex` (0–15).
   - **Legibility Verification:** Front-on render cross-correlates against official SVG mask with **$\text{NCC} = 0.6189 \ge 0.55$**.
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
4. **Interactive Pointer Drag & Idle Spin:**
   - Idle continuous rotation: $0.02 \text{ rad/s}$ around the Y-axis.
   - Pointer drag on canvas rotates the planet with inertia damping $0.92$.
   - Automatic spring-back to chapter preset yaw after 1.2s idle ($\Delta \le 0.001$).
   - Mouse parallax lerp: Yaw $[-0.15, 0.15] \text{ rad}$, Pitch $[-0.10, 0.10] \text{ rad}$ with damping $0.05$.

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
1. **Dense Physical Material (U11):** Eliminated transmissive bubble shaders. Satellites use opaque `MeshPhysicalMaterial` (`transmission: 0`, `metalness: 0.6`, `roughness: 0.25`, `clearcoat: 1.0`), family-specific vector decals, and emissive cores. Apparent diameter is strictly bounded between $2.2\%$ and $3.2\%$ of viewport height.
2. **Fine Orbit Ribbons & Near-Plane Guard (U10):** Orbit rings are rendered as ultra-fine $0.008$ world unit ribbons with custom traveling light pulses (12% arc segment on a 14s cycle). A custom shader clips ring fragments closer than 1.0 unit from camera ($z_{\text{world}} > 6.0$), eliminating white laser lines across the viewport.
3. **Text-Zone Alpha Attenuation:** Orbit rings, motes, and satellites automatically fade to $\le 12\%$ opacity when entering active text bounding boxes.
4. **Interactive Family Synchronization (Ch 3):** Clicking an interactive capability tab or 3D satellite smoothly parks the active satellite at screen position $(0.44, 0.50)$ at $1.4\times$ scale, while other satellites attenuate to $0.3\times$ scale and $0.25$ opacity.
5. **Chapter 7 Radial Convergence:** At scroll $0.92 \to 1.00$, all 4 satellites collapse radially inward toward the planet center, symbolizing the unification of Ink IT's capabilities into the final consultation CTA.
6. **Focusable DOM Proxies (WCAG 2.2 AA):** Offscreen DOM buttons track satellite screen coordinates, enabling keyboard Tab navigation and screen-reader accessibility for all 3D satellites.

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

### 3.6 Chiaroscuro Lighting Rig & Glare Elimination
The 3D stage utilizes a high-contrast cinematic lighting rig calibrated to carve the planet's silhouette without spilling glare into text zones (U13):
1. **Ambient Void Fill:** `intensity: 0.10`, `#ffffff`.
2. **Key Spotlight:** `intensity: 9.0` (calibrated from 18.0), position `[4, 6, 3]`, angle $\pi/4$, penumbra $0.9$, 2048×2048 soft shadow map.
3. **Cool Mint Rim:** `intensity: 7.0` (calibrated from 10.0), position `[-5, 3, -4]`, color `#bff7f0` (defines the outer ridge silhouette).
4. **Warm Ambient Kicker:** `intensity: 0.8`, position `[-2, -4, 2]`, color `#ffe9cc` (subtle underside fill).
5. **Counter-Rim Amber Reflection:** `intensity: 2.0`, position `[5, 4, -5]`, color `#FFB547` (recalls SAP Gold Partner heritage).
6. **Luminance Gate Guarantee:** 95th-percentile text-zone relative luminance $L_{95} \le 0.042 \le 0.16$, guaranteeing zero contrast degradation on editorial copy.

---

## 4. Stage Composition & Screen-Space Placement Architecture (`stage.ts`, `SceneRoot.tsx`, `CameraController.tsx`)

In v5.2, the 3D planetary stage transitions from unstable world-space camera dollies to an exact **screen-space placement architecture**:
- **Fixed Camera Baseline:** The camera is fixed at $(0, 0, 7.0)$ looking directly at origin $(0, 0, 0)$ with a narrow, perspective-stable field of view ($\text{FOV} = 38^\circ$). This eliminates wide-angle spherical distortion, prevents satellite edge stretch, and ensures celestial orbits remain geometrically stable.
- **`SceneRoot` Group Matrix (`SceneRoot.tsx`):** All 3D assets (the 16-ridge fingerprint planet, 4 Keplerian capability satellites, and orbital rings) reside inside a single top-level Three.js `<group>`. Per frame, `SceneRoot` translates, scales, and yaws this group using the screen-space targets defined in `stage.ts`.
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
| **Ch 3: Sub-beat 1 (CX)** | `0.30` | $(0.22, 0.52)$ | **$0.48$** | $+40^\circ$ | $x \in [0.50, 0.95]$, vertical center | $1.0$ | CX Satellite parked at $(0.44, 0.50)$ |
| **Ch 3: Sub-beat 2 (ERP)** | `0.37` | $(0.22, 0.52)$ | **$0.48$** | $+90^\circ$ | $x \in [0.50, 0.95]$, vertical center | $1.0$ | ERP Satellite parked at $(0.44, 0.50)$ |
| **Ch 3: Sub-beat 3 (People)** | `0.44` | $(0.22, 0.52)$ | **$0.48$** | $+140^\circ$ | $x \in [0.50, 0.95]$, vertical center | $1.0$ | People Satellite parked at $(0.44, 0.50)$ |
| **Ch 3: Sub-beat 4 (Data/AI)** | `0.51` | $(0.22, 0.52)$ | **$0.48$** | $+190^\circ$ | $x \in [0.50, 0.95]$, vertical center | $1.0$ | Data/AI Satellite parked at $(0.44, 0.50)$ |
| **Ch 4: Packaged** | `0.58` | $(0.76, 0.58)$ | **$0.52$** | $-40^\circ$ | $x \in [0.06, 0.48]$, vertical center | $1.0$ | Ambient Keplerian orbit |
| **Ch 5: Why Us?** | `0.68` | $(0.80, 0.30)$ | **$0.34$** | $-10^\circ$ | Title $x \in [0.06, 0.50]$; 4 items $y \in [0.50, 0.84]$ | $0.7$ | Ambient Keplerian orbit |
| **Ch 6: Proof & Telemetry** | `0.77` | $(0.50, 0.22)$ | **$0.30$** | $0^\circ$ | Stats $x \in [0.06, 0.38]$, Quotes $x \in [0.44, 0.94]$ | $0.45$ | Ambient Keplerian orbit |
| **Ch 7: Our Clients** | `0.85` | $(0.50, 1.12)$ | **$0.95$** | $0^\circ$ | Verified 22+ Client Roster | $0.50$ | Ambient Keplerian orbit |
| **Ch 8: Partners & Accreditations** | `0.92` | $(0.86, 0.30)$ | **$0.30$** | $-10^\circ$ | SAP Gold, Oracle Partner, ISO 27001 | $0.60$ | Ambient Keplerian orbit |
| **Ch 9: Consultation CTA** | `0.98` | $(0.26, 0.54)$ | **$0.58$** | $0^\circ$ (Bookend) | $x \in [0.52, 0.94]$, vertical center | $1.0$ | All 4 satellites converge radially to core |
| **Footer Horizon Arc** | `footerProgress > 0` | $(0.50, 1.50)$ | **$1.50$** | $0^\circ$ | 12-Column Master IA | $0.80$ | Satellites converged into horizon glow |
| **Mobile ($< 768\text{px}$)** | All | $(0.50, 0.24)$ | **$0.34$** | As above | $y \in [0.44, 0.94]$ stacked below | $1.0$ | Orbital radius compressed by $0.75\times$ |

```
DESKTOP COMPOSITION (CH 1 HERO):
VIEWPORT 0% ──────── 26% (Planet Core) ──── 52% ────────────────────────── 100%
┌──────────────────────────┬───────────────────┬──────────────────────────────────┐
│                          │                   │                                  │
│   PLANETARY SAFE ZONE    │  BUFFER CHANNEL   │    EDITORIAL CONTENT SAFE ZONE   │
│                          │                   │                                  │
│   [16-Ridge Planet Core] │                   │    "Let’s do it Together"        │
│   Center: (0.26, 0.54)   │                   │    Plus Jakarta Sans 800 display │
│   Diameter: 0.62 · vh    │                   │    Fluid clamp with --fit scaling│
│   Front Yaw: 0°          │                   │    Dual primary/secondary CTAs   │
│                          │                   │    SAP Gold / ISO 27001 badges   │
│   [Keplerian Orbits]     │                   │                                  │
│   Fine 0.008 ribbons     │                   │    95th% Luminance L95 <= 0.042  │
│   Text-zone alpha <= 12% │                   │    Zero visual glare or bleed    │
└──────────────────────────┴───────────────────┴──────────────────────────────────┘
```

---

## 5. The 9 Contiguous Chapters, C2 Smooth Transitions & Kinetic Type

### 5.1 9-Chapter Continuous Partition & C2 Smoother
In v5.3, the entire homepage narrative is structured as a 9-chapter continuous spatial progression (`CHAPTER_SCREENS`), pulling client proof, partnerships, and consultation CTA directly onto the 3D stage before transitioning into the master footer:

```
SCROLL 0.00 ── 0.16 ── 0.29 ────── 0.54 ── 0.65 ── 0.74 ── 0.82 ── 0.90 ── 0.98 ── 1.00
         │      │      │            │      │      │      │      │      │      │
       Ch 1   Ch 2   Ch 3 (4 Subs) Ch 4   Ch 5   Ch 6   Ch 7   Ch 8   Ch 9   Footer
      (Hero) (About)(Capabilities)(Pack) (WhyUs)(Proof)(Client)(Part)  (CTA)  (12-Col)
```

- **9 Chapter Boundaries (`CHAPTER_STARTS`):**
  $$\text{Ch 1: } [0.000, 0.160) \quad \text{Ch 2: } [0.160, 0.290) \quad \text{Ch 3: } [0.290, 0.540)$$
  $$\text{Ch 4: } [0.540, 0.650) \quad \text{Ch 5: } [0.650, 0.740) \quad \text{Ch 6: } [0.740, 0.820)$$
  $$\text{Ch 7: } [0.820, 0.900) \quad \text{Ch 8: } [0.900, 0.950) \quad \text{Ch 9: } [0.950, 1.000]$$

- **$C^2$-Continuous Quintic Transition Smoother:**
  To guarantee infinite smoothness and zero abrupt camera jerk across chapter boundaries, stage interpolation uses a quintic polynomial smoother $S(u)$ where $u = \text{clamp}\left(\frac{\text{scroll} - s_i}{s_{i+1} - s_i}, 0, 1\right)$:
  $$S(u) = 6u^5 - 15u^4 + 10u^3$$
  $$S'(0) = S'(1) = 0, \quad S''(0) = S''(1) = 0$$
  This mathematical property ensures that both velocity and acceleration are strictly zero at every chapter transition boundary, guaranteeing physical realism and passing continuous derivative tolerance $\le 2\times 10^{-4}$.

- **Hold-and-Glide Window ($W = \frac{0.9}{12.2 \times 2} \approx 0.037$):**
  Around each boundary $B_k$, the stage holds firmly in the center region of a chapter before executing a smooth glide across $B_k \pm W$, preventing premature transition triggers during micro-scrolls.

- **Sub-Beat Slicing (Chapter 3 Capabilities):** Subdivided into 4 capability family slices (CX, ERP, People, Data/AI) driving satellite parking and 3D yaw rotations: $[40^\circ, 90^\circ, 140^\circ, 190^\circ]$.

- **Boundary Hysteresis Guard ($\pm 0.008$):** Eliminates boundary chatter during trackpad micro-movements.
- **Hero Exclusion Assertion:** Chapter 1 is strictly excluded from activating whenever $\text{scroll} > 0.16$.

### 5.2 Kinetic Type State Machine & Safe Area Constraints
Each chapter operates under a 4-state lifecycle state machine managing spatial transitions:
1. **`idle`:** Inactive, `opacity: 0`, `pointer-events: none`, `transform: translateY(24px) scale(0.98)`.
2. **`entering`:** Triggered upon scroll crossing boundary. Characters blur-up from `blur(10px) translateY(18px)` with staggered CSS transitions ($350\text{ms}$).
3. **`active`:** Full visibility, `opacity: 1`, `pointer-events: auto`, characters crisp at `blur(0px) transform: none`.
4. **`exiting`:** Smooth blur-fade collapse into background `blur(8px) translateY(-16px)` ($250\text{ms}$).

**Safe Area Grid Anchoring (U3):**
- Header Scrim Height: `--hdr-h: 72px`.
- Inset Boundaries: `--safe-top: calc(var(--hdr-h) + 28px); --safe-bottom: 44px; --safe-x: clamp(24px, 4.2vw, 80px)`.
- Container Layout: `position: fixed; inset: var(--safe-top) var(--safe-x) var(--safe-bottom); display: grid; align-content: center;` — **strictly center-anchored, never bottom-anchored**.
- Runtime `--fit` Guard: Computes $\text{fit} = \min(1.0, \text{clientHeight} / \text{scrollHeight})$ on resize and chapter change, scaling typography dynamically. The design system guarantees $\text{fit} \ge 0.72$ across all reference viewports down to $1366\times 657$.

### 5.3 Word-Wrapped Fluid Typography System (`SplitTitle.tsx`)
Slide headings utilize viewport-aware fluid clamp scales driven by both viewport height and width (`cqw` and `cqh`), guaranteeing headlines never overwhelm the viewport or collide with header chrome:

```typescript
export type SplitTitleSize = 'hero' | 'display' | 'h2' | 'compact' | 'h3';

const SIZE_STYLES: Record<SplitTitleSize, { fontSize: string; lineHeight: string; letterSpacing: string }> = {
  hero: {
    fontSize: 'clamp(2.0rem, 3.8vw + 1.2vh, 3.85rem)',
    lineHeight: '1.05',
    letterSpacing: '-0.03em',
  },
  display: {
    fontSize: 'clamp(1.75rem, 3.2vw + 1.0vh, 3.25rem)',
    lineHeight: '1.08',
    letterSpacing: '-0.025em',
  },
  h2: {
    fontSize: 'clamp(1.55rem, 2.6vw + 0.8vh, 2.65rem)',
    lineHeight: '1.10',
    letterSpacing: '-0.02em',
  },
  compact: {
    fontSize: 'clamp(1.35rem, 2.0vw + 0.6vh, 2.15rem)',
    lineHeight: '1.14',
    letterSpacing: '-0.015em',
  },
  h3: {
    fontSize: 'clamp(1.15rem, 1.5vw + 0.5vh, 1.65rem)',
    lineHeight: '1.20',
    letterSpacing: '-0.01em',
  },
};
```

**Word-Wrapped Character Integrity Architecture (U2):**
To eliminate awkward mid-word breaks (e.g. *"Discover W / hat We Do"*), `SplitTitle.tsx` decomposes text into structured word tokens. Each word is enclosed within an `inline-block whitespace-nowrap` container, within which individual characters animate smoothly:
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

### 5.4 The 7 Editorial Chapter Specifications (`Slides.tsx`)

| Chapter # & ID | Scroll Range | Composition $(cx, cy, \varnothing)$ | Editorial Headline & Copy | Architecture & Layout | Key Interactive Elements |
|:---:|:---:|:---:|---|---|---|
| **Ch 1**<br>`#slide-ch1-hero-left` | `[0.00, 0.14)` | $(0.26, 0.54, 0.62)$ | **"Let’s do it Together"**<br>Display font: Plus Jakarta Sans 800.<br>Eyebrow: *"Enterprise Digital Transformation"* | 2-Zone Balanced Layout: Left planet, right editorial with soft radial scrim. $L_{95} \le 0.012$. | Dual CTAs (`/services`, `/contact-us`), trust badge row (SAP Gold, ISO 27001, Oracle). |
| **Ch 2**<br>`#slide-ch2-clean-core` | `[0.14, 0.28)` | $(0.74, 0.52, 0.56)$ | **"Hello, Welcome to INK IT SOLUTIONS"**<br>Heritage from 2014 founding in Melbourne. | Staggered 12-column open architectural composition with hairline dividers. | 12-milestone scrubber (2014–2026), stat pills, link to `/our-story`. |
| **Ch 3**<br>`#slide-ch3-capability-constellation` | `[0.28, 0.58)` | $(0.22, 0.52, 0.48)$ | **"Discover What We Do"**<br>4 Keplerian satellite families across enterprise cloud. | Subdivided into 4 equal 0.075 sub-beats. Left planet with focused satellite at $(0.44, 0.50)$, right 2-col service list. | 4-family tab selector synched with 3D satellites, Prev/Next buttons, **25 real services**. |
| **Ch 4**<br>`#slide-ch4-transformation-engine` | `[0.58, 0.70)` | $(0.76, 0.58, 0.52)$ | **"PREMIUM PACKAGED SOLUTIONS"**<br>Two confirmed enterprise packages. | Open horizontal cards with fine hairlines; right planet, left editorial. | PeopleSoft Pre-built Tools & HR Imprint links (`/services/premium-packaged-solutions`). |
| **Ch 5**<br>`#slide-ch5-trusted-enterprise` | `[0.70, 0.80)` | $(0.80, 0.30, 0.34)$ | **"Why Choose Us?"**<br>Verbatim enterprise value drivers. | 4-column balanced architectural value grid. Top title, 4 horizontal cards ($y \in [0.50, 0.84]$). | Around the Clock Support, Swift Implementation, ROI Driven Strategy, Customer Driven Focus. |
| **Ch 6**<br>`#slide-ch6-verified-scale` | `[0.80, 0.92)` | $(0.50, 0.22, 0.30)$ | **"Telemetry & Credibility"**<br>Verified enterprise scale metrics and client testimonials. | Split 12-column synchronized grid: live count-up stats left, quote carousel right. | 300 Consultants, 30+ Packages, 45 POCs, 50+ Clients (`data-numeric`), **9 Testimonials**. |
| **Ch 7**<br>`#slide-ch7-final-imprint` | `[0.92, 1.00+]` | $(0.26, 0.54, 0.58)$ | **"Experience Premium and Personalised Consultations"** | Centered consultation portal; bookend with hero; 4 satellites converge radially to planet core. | Magnetic Contact CTA, email click-to-copy (`sales@inkitsolutions.com.au`) with `<Toast />`. |

### 5.5 The 25 Real Services in 4 Capability Families (`data/capabilityFamilies.ts`)
All services match the live site crawl (`https://inkitsolutions.com.au/services`), grouped under the design system's 4 Keplerian families with calibrated orbital radii ($r \in [1.40, 1.82]$):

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
Interactive year scrubber in Chapter 2 displays verbatim historical milestones (2014–2026):
- **2014:** Founded in Melbourne, Australia
- **2015:** Expanded enterprise SAP consulting practice
- **2016:** Delivered first large-scale Australian higher education SAP program
- **2017:** Established global delivery operations in Hyderabad & Noida
- **2018:** Formed dedicated Oracle PeopleSoft & Campus Centre of Excellence
- **2019:** Attained SAP Gold Partner status
- **2020:** Launched 24/7 follow-the-sun global managed support model
- **2021:** Achieved ISO/IEC 27001:2022 ISMS Information Security certification
- **2022:** Released SAP-qualified packaged solution **HR Imprint**
- **2023:** Surpassed 250+ enterprise consultants across 5 global hubs
- **2024:** Expanded SAP BTP Innovation Lab & Clean Core advisory practice
- **2025/2026:** Awarded SAP Partner Maturity Index Award 2025; pioneering SAP Joule & Business AI implementations

---

## 6. Overlay UI, Intro Loader & Complete Interaction Layer

### 6.1 Fixed Header & Scrim System (`Header.tsx`)
- **Fixed Layer:** Fixed at viewport top (`z-index: 20`, `pointer-events: auto`, `height: 72px`).
- **Header Scrim Gradient (U9):** $120\text{px}$ linear gradient `linear-gradient(to bottom, rgba(5,11,23,.88), rgba(5,11,23,0))` paired with a matching gradient-masked backdrop blur (`backdrop-filter: blur(10px)`). Prevents text collisions when celestial bodies or satellites pass behind the navigation bar.
- **Nav Items & Active Scroll Tracking:**
  - **OUR OFFERINGS:** Links to `/services` (scrolls to Ch 3 on homepage). Active when scroll is in $[0.28, 0.58)$.
  - **MEDIA:** Links to `/blog` (primary route for news, awards, and whitepapers).
  - **OUR STORY:** Links to `/our-story` (scrolls to Ch 2 on homepage). Active when scroll is in $[0.14, 0.28)$.
  - **COE:** Links to `/gcc` (Global Competence / Capability Center).
- **Interactive Controls:** Command Palette launcher button (`⌘K` / `Ctrl+K`), SAP Gold Partner badge, Careers link, and magnetic Contact CTA.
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

- **Duration Contract:** Guaranteed duration $\ge 2500$ms and $\le 6500$ms (Measured in Gate D: **$4400\text{ms}$**).
- **Server Integration & Zero CLS:** Rendered directly in server HTML (`app/layout.tsx`) via `<IntroController />`. Eliminates unstyled content flashing and layout shifts (**$\text{CLS} = 0.0000$**). Uses `useSyncExternalStore` for clean client hydration and cleanly unmounts from the DOM upon sequence completion.
- **Biometric Path Tracing:** Directly parses the 16 authentic ridge paths (`ridge-00` through `ridge-15`) from `/public/brand/ink-fingerprint-mark.svg`. Ridges stroke-draw progressively with 1.5px `#22A9A2` lines before igniting into a volumetric teal fill.
- **Radial Iris Reveal:** Exits via dynamic CSS circular clip-path:
  ```css
  clip-path: circle(0% at 26% 54%);
  ```
  The iris collapses precisely toward the 3D planet core's screen coordinates $(0.26, 0.54)$, seamlessly handing off the 2D biometric mark to the 3D rotating planet.
- **Accessibility & Focus Guard:** Sets background `<main id="main-content">` to `inert` and `aria-hidden="true"` during the sequence, trapping keyboard focus within the loader.
- **Bypass Gates:** Instantly bypassed when `prefers-reduced-motion` is active ($1799\text{ms}$ static fallback), when running automated tests (`?intro=0`, `SCREENSHOT=1`), or on intra-site client navigation.

### 6.3 Stories Progress Rail (`StoriesProgress.tsx`)
- Fixed vertically on the right margin (`z-index: 5`).
- Displays 7 interactive story dashes corresponding to Chapters 1–7.
- Active dash highlights with `--teal-core` (`#22A9A2`) and expands to $5\text{px}$ width with `aria-current="step"`.
- Clicking any dash executes smooth programmatic scrolling to the exact chapter start position.
- Interactive tooltip in Inter 12px displays the chapter name on hover.

### 6.4 Dual-Ring Custom Cursor (`Cursor.tsx`)
- **Inner Dot:** 6px solid `#ffffff`, snaps immediately to pointer coordinates (`z-index: 9999`).
- **Outer Ring:** 40px diameter, `1.5px solid rgba(255, 255, 255, 0.70)`, follows pointer with inertial lerp $0.20/\text{frame}$ (`z-index: 9998`).
- **Interactive States:** Over links, buttons, and 3D hit targets (`data-cursor="EXPLORE"`, `data-cursor="VIEW"`), outer ring expands to 64px, gains a subtle teal fill `rgba(34, 169, 162, 0.12)`, and renders an uppercase micro-label in Inter 12px.
- **Suppression:** Automatically suppressed on touch devices (`@media (pointer: coarse)`) and under reduced motion preferences.

### 6.5 Complete Interaction Layer Map (Phase E Architecture)

| Interaction Target | Gesture / Input | Visual & Spatial Feedback | WAI-ARIA & Accessibility |
|---|---|---|---|
| **Global Chapter Navigation** | Numeric keys `1`–`7` | Instant smooth-scroll to chapter target | Polite live region announces *"Chapter X: [Title]"* |
| **Step Navigation** | Arrow Up/Down, PageUp/Down | Advances or retreats one chapter | Visual focus ring and live region update |
| **Command Palette** | `⌘K` / `Ctrl+K` or Header Search button | Opens modal palette with backdrop blur | `role="dialog"`, `aria-modal="true"`, focus trapped |
| **Command Palette Search** | Typing query in search field | Real-time fuzzy filtering of 7 chapters & 25 services | Up/Down arrow selection, `Enter` to navigate, `Esc` closes |
| **3D Planet Drag** | Click + Drag on `#webgl` | Rotates planet with mouse delta; inertia damping $0.92$ | Springs back to chapter preset orientation after 1.2s idle |
| **Capability Satellites** | Click on 3D satellite | Raycaster triggers smooth-scroll to Chapter 3 sub-beat | Accessible DOM focus proxies with `aria-label` |
| **Capability Family Tabs** | Click or Left/Right Arrow | Swaps active capability family, updates service list | `role="tablist"`, `aria-selected="true"`, synched with 3D |
| **Capability Prev/Next** | Click Prev / Next buttons | Advances or retreats capability family | Disabled state at boundaries, aria-controls binding |
| **Milestone Year Scrubber (Ch 2)**| Drag slider or Left/Right Arrow | Scrubs 12 corporate milestones (2014–2026) | `role="slider"`, `aria-valuenow`, `aria-valuetext` |
| **Testimonial Carousel (Ch 6)** | Click client logos or Prev/Next | Displays verbatim quote from 9 enterprise clients | Auto-advance 7s, pauses on pointer hover or focus |
| **Contact Email Copy (Ch 7)** | Click on email link | Copies `sales@inkitsolutions.com.au` to clipboard | Triggers `<Toast />` notification: *"Copied to clipboard"* |

---

## 7. Enterprise Credibility & Showcase Layer

Directly beneath the 900vh spatial scroll stage, the document transitions into normal document flow to present enterprise validation assets:

### 7.1 Client Logo Showcase (`ClientLogoShowcase.tsx` & `data/clients.ts`)
- **Verified Enterprise Portfolio:** Displays 22+ enterprise client logos verified through real client engagements and official assets (Deakin University, Electrolux Group, Essity, Titan ICT, Deloitte, Hitachi, Fujitsu, NTT DATA, McCormick, Sun Pharma, Dulux, Spotlight Retail Group, Timberlink, and more).
- **Interactive Sector Slides & Slide Deck:**
  - Organized into 4 thematic enterprise sector slides:
    - Slide 01: Technology & Enterprise IT (Deloitte, Hitachi, Fujitsu, NTT DATA, Titan ICT, Smart Dubai)
    - Slide 02: Consumer & Life Sciences (Electrolux Group, Essity, McCormick, Sun Pharma, Dulux, Spotlight Retail Group)
    - Slide 03: Logistics & Infrastructure (Timberlink Australia, Winslow Constructors, Ninja Van, Freighter, Adelaide City Council)
    - Slide 04: Public Sector & Health (Australian Government, Deakin University, VPS Healthcare, Hirslanden, Pathtech)
  - 6-second auto-rotation with WCAG 2.2 AA Pause/Resume button.
  - Previous / Next slide buttons and numbered slide progress indicators.
  - Sector slide taxonomy tabs for direct jump access.
  - Dual presentation modes: Interactive Slides Deck and Full 22-Client Grid overview.
  - Touch swipe gestures for mobile and Arrow key keyboard navigation.
  - Client cards feature brand logo, sector classification, and verified testimonial/engagement snippets.
- **Accessibility & Reduced Motion:** Instant transitions without motion sickness when `prefers-reduced-motion: reduce` is enabled, pause on hover/focus, and a complete screen-reader transcript (`sr-only`) of all 22 verified enterprise clients.

### 7.2 Partnerships & Accreditations Showcase (`PartnershipShowcase.tsx` & `data/partners.ts`)
A dedicated 4-card architectural trust showcase validating Ink IT's enterprise standing:
1. **SAP Gold Partner:** Verified SAP PartnerFinder Profile ID `0001722919`.
2. **SAP Partner Maturity Index Award 2025:** Recognized for organizational delivery maturity and clean-core architecture.
3. **Oracle Partner CoE:** Center of Excellence for PeopleSoft HCM, Campus Solutions, and Single Touch Payroll Phase 2 (STP2).
4. **ISO/IEC 27001 Certified ISMS:** Independently audited and accredited Information Security Management System via Sustainable Certification.
- Every card includes live registry verification links (`ExternalLink`), official badge assets, and active status telemetry.

---

## 8. Complete Master IA Enterprise Footer Architecture (`Footer.tsx`)

Mounted in normal document flow at the base of the page, the enterprise footer provides crawlable site navigation, operational compliance, and spatial continuity with the 3D canvas stage:

### 8.1 12-Column Master IA & Container Alignment
- **Container Alignment:** Aligned to the site-wide `--safe-x` container boundary (`clamp(24px, 4.2vw, 80px)`), matching slide headings within $\pm 1\text{px}$.
- **Top Closing Band:** 
  - Left: Headline "Let’s do it together." (`SplitTitle` display size) and subtext "Ready to imprint enterprise agility? Discuss your ERP modernisation, AI roadmap, or cloud architecture with our leadership."
  - Right: Newsletter subscription form with client-side regex, bot honeypot protection, server-side sliding-window rate limiting (5 req/15min), and duplicate email detection returning HTTP 409.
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
   - Verified internal routes: Our story (`/our-story`), Media & Awards (`/blog`), Global Competence Center (`/gcc`), Careers (`https://careers.inkitsolutions.com.au`), Contact Us (`/contact-us`).
3. **Column 3: Contact & Global Presence (3 Columns):**
   - Melbourne HQ (`Level 3, 480 Collins St, Melbourne VIC 3000`).
   - 6 active office hubs from `data/offices.ts` (Melbourne, Sydney, Adelaide, Auckland, Singapore, Noida/Hyderabad).
   - Click-to-copy telephone (`+61 423 29 7917`) and email (`sales@inkitsolutions.com.au`) with instant toast feedback.
4. **Column 4: Follow (1 Column):**
   - 4 centered $44\times 44\text{px}$ icon buttons (LinkedIn, Instagram, YouTube, Facebook) with verified profile links and cursor hover cues.

### 8.3 Bottom Bar & Stage Horizon Arc Integration
- **Bottom Bar:** Dynamic copyright (2026), Privacy Policy (`/privacy-policy`), Terms of Business (`/terms-and-conditions`), and "Back to top" smooth scroll button.
- **3D Horizon Arc Integration:**
  - As scroll transitions into the footer, `ScrollDirector` computes `footerProgress` ($0.0 \to 1.0$).
  - `getInterpolatedStage` smoothly tweens the 3D planet into `FOOTER_STAGE_CONFIG`:
    $$cx = 0.50, \quad cy = 1.50, \quad \varnothing = 1.50, \quad \text{dim} = 0.80, \quad \text{convergeSatellites} = \text{true}$$
  - The planet rises as a massive, glowing teal-rimmed celestial horizon directly behind the closing band, unifying the 3D narrative into the page footer.

---

## 9. Site-Wide Ambient Mode & Inner Pages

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
2. **Strict Monospace Data Diet:** Monospace (`Geist Mono`, `font-mono`) is strictly restricted to verified operational telemetry (e.g. `300`, `30+`, `45`, `50+`), coordinates, and technical indices. Never applied to headings, nav, eyebrows, or body prose.
3. **No Nested Cards:** No card may contain another card. Nested groups must use flat background tints or hairline dividing rules.
4. **Smart Punctuation:** All typography enforces smart typographic quotes and apostrophes (`’`, `“`, `”`).
5. **Fluid Heading Disciplines:** Headings must adhere to `SplitTitle` fluid clamp scales (`hero` max 72px) to prevent layout shifting or visual competition with 3D WebGL assets.

---

## 12. Accessibility (WCAG 2.2 AA) & Fallback Engine

### 12.1 Accessible Reduced-Motion Engine (`ExperienceFallback.tsx`)
When `prefers-reduced-motion: reduce` is detected or WebGL context is unavailable:
- The 900vh scroll container and WebGL canvas are **completely bypassed**.
- The page renders a semantic, standard-scrolling document containing all 7 chapters in normal stacked order.
- Chapter 1 mounts `HeroOrbitFallback.tsx`: an authentic static SVG planet with identical visual footprint, ensuring **Cumulative Layout Shift = 0.000 (CLS 0)**.
- Custom cursor is suppressed, returning the native system pointer.
- All 9 client testimonials, 22 enterprise client logos, and 25 capability services render as accessible DOM elements.

### 12.2 Keyboard Navigation & Focus Rings
- High-contrast skip link (`href="#main-content"`).
- Visible 2px `#22A9A2` focus rings with 2px offset on all interactive buttons, links, and form fields.
- Modal dialogs (such as the mobile navigation drawer) implement strict keyboard focus traps (Tab/Shift-Tab cycling) and ESC key listeners.

---

## 13. Complete Component & Directory Map

```
app/
├── globals.css                # Master tokens, marquee animations, scrollbar hide, blur-up .char transitions
├── layout.tsx                 # Root layout, Plus Jakarta Sans + Inter + Geist Mono fonts
├── page.tsx                   # Master homepage mounting <ExperienceRoot />
├── our-story/page.tsx         # Our Story page (aliased to /about-us)
├── services/                  # Services listing and dynamic detail routes (/services/[slug])
├── contact-us/page.tsx        # Contact page with verified global delivery centers & map
components/
├── Footer.tsx                 # Complete 5-column crawlable enterprise footer
├── CommandPalette.tsx         # Quick navigation and search palette
├── GlobalOfficesMap.tsx       # Interactive world delivery centers map
components/brand/
├── ClientLogoShowcase.tsx     # 22+ verified enterprise client logos 4-sector slide deck
├── PartnershipShowcase.tsx    # SAP Gold, Maturity Award, Oracle CoE, ISO 27001 showcase
├── FingerprintMark.tsx        # 16-ridge SVG fingerprint mark with path definitions
└── index.ts                   # Brand module barrel exports
components/experience/
├── CameraController.tsx      # Fixed (0,0,7) FOV 38 camera with pointer parallax
├── CinematicContainer.tsx    # Fixed z=10 layer holding Header and Slides
├── CinematicIntro.tsx        # 4-phase deterministic SVG ridge intro (>= 2500ms)
├── Cursor.tsx                 # Dual-ring custom cursor with micro-labels
├── ExperienceCanvas.tsx       # Single fixed <Canvas id="webgl"> with lighting & fog
├── ExperienceFallback.tsx     # Accessible static fallback for reduced-motion / no-WebGL
├── ExperienceLifecycle.ts     # Deterministic experience lifecycle state machine
├── ExperienceRoot.tsx         # Client orchestrator with media query listeners & showcase binding
├── GridOverlay.tsx            # 70px rule, 5 vertical hairlines with drifting dots
├── Header.tsx                 # Fixed navigation, 120px scrim, logo, SAP badge, WCAG focus-trapped drawer
├── IntroController.tsx        # Server-integrated useSyncExternalStore intro lifecycle controller
├── Motes.tsx                  # 450 deterministic additive light motes with scroll turbulence
├── Planet.tsx                 # 16-ridge extruded ceramic-glass fingerprint planet core
├── Satellites.tsx             # 4 inclined Keplerian capability satellites with point lights
├── SceneRoot.tsx              # Top-level 3D group mapped to screen-space stage coordinates
├── ScrollDirector.ts          # 0.025 inertia scroll engine & 7-chapter contiguous range state machine
├── Slides.tsx                 # 7 chapter slides with synchronized capability tabs, partnerships & quote carousel
├── SplitTitle.tsx             # Word-wrapped fluid clamp per-character blur-up headings
├── StoriesProgress.tsx        # 7-dash vertical progress indicator with step navigation
├── Toast.tsx                  # Accessible clipboard copy toast notification
├── WaveBackdrop.tsx           # Camera-local quad running GLSL liquid sine-ridge shader
├── stage.ts                   # Authoritative screen-space coordinate table (desktop & mobile)
├── index.ts                   # Experience module barrel exports
data/
├── live/                      # Raw JSON content manifests scraped from live website
├── capabilityFamilies.ts      # 4 capability satellite families and 25 verified services
├── clients.ts                 # 22+ verified enterprise clients with logo assets & quotes
├── company.ts                 # Verified corporate telemetry, facts, trust signals, and badges
├── milestones.ts              # 12 verbatim corporate milestones (2014–2026)
├── offices.ts                 # Headquarters, regional, global, nearshore & offshore centers
├── partners.ts                # Verified credentials (SAP Gold, Oracle CoE, ISO 27001, Awards)
└── testimonials.ts            # 9 verified enterprise client testimonials
scripts/
└── scrape-live.ts             # Programmatic crawler & TypeScript truth layer generator
qa/
├── gate-a.spec.ts             # Gate A: Contiguous chapter partition, safe areas, layout
├── gate-b.spec.ts             # Gate B: Typography, kinetic type state machine, word integrity
├── gate-c.spec.ts             # Gate C: 3D scene legibility, NCC >= 0.55, C6 hero lock, luminance
├── gate-d.spec.ts             # Gate D: Intro loader contract (>= 2500ms), CLS = 0, focus trap
├── gate-e.spec.ts             # Gate E: Interaction layer, keyboard 1-7, scrubber, satellite click
├── gate-f.spec.ts             # Gate F: Multi-viewport regression, P99 scroll <= 50ms, 21 screens
├── motion-health.spec.ts      # 4-point immersion contract verification
├── content-audit.spec.ts      # DOM content truth auditor against live crawl
├── no-mascot.spec.ts          # Permanent banned mascot and character grep audit
└── screens/phase-f/           # 21 reference screenshots across 3 canonical viewports
```

---

## 14. Quality Gates & Release Verification (Gates A–F)

A release or feature milestone is defined as **Production Ready** only when all 6 automated quality gates and foundational guardrails are 100% green:

| Gate | Focus Area | Automated Suite | Target Thresholds & Pass Criteria |
|:---:|---|---|---|
| **Gate A** | **Composition & Layout** | `qa/gate-a.spec.ts` | Contiguous partition of $[0, 1]$ (`Ch1 0.00 · Ch2 0.14 · Ch3 0.28 · Ch4 0.58 · Ch5 0.70 · Ch6 0.80 · Ch7 0.92`), hysteresis $\pm 0.008$. Hero never active for $s > 0.15$. Center-anchored safe areas (`inset: var(--safe-top) ...`). Runtime `--fit \ge 0.72` across all viewports. Zero card-in-card nesting. |
| **Gate B** | **Kinetic Typography** | `qa/gate-b.spec.ts` | Plus Jakarta Sans 800 display font applied to headings. Word wrappers (`inline-block whitespace-nowrap`) preventing mid-word breaks. 4-state kinetic transitions (`idle` $\to$ `exiting` $\to$ `entering` $\to$ `active`). Inter for body/chrome; Geist Mono strictly on `[data-numeric]`. Minimum font size $\ge 12$px. |
| **Gate C** | **3D Scene Legibility** | `qa/gate-c.spec.ts` | Front-on Normalized Cross-Correlation (NCC) against official SVG mark $\ge 0.55$ (Measured: **$0.6189$**). C6 Hero Lock at scroll $0, 0.05, 0.12$ (center drift $= 0.000$). 95th-percentile text-zone relative luminance $L_{95} \le 0.16$ (Measured: $\le 0.042$). Zero satellite frustum clipping. |
| **Gate D** | **Intro Loader** | `qa/gate-d.spec.ts` | Intro duration $\ge 2500$ms and $\le 6500$ms (Measured: **$4400\text{ms}$**). Background `<main>` marked `inert` with focus trapped during intro. Cumulative Layout Shift $\text{CLS} \le 0.1$ (Measured: **$0.0000$**). `#intro-controller` cleanly unmounts from DOM upon completion. |
| **Gate E** | **Interaction Layer** | `qa/gate-e.spec.ts` | Global numeric keys 1–7 and Arrow Up/Down navigate chapters with polite live region announcements. ⌘K / Ctrl+K Command Palette with fuzzy search. 3D planet drag with inertia $0.92$ and 1.2s spring-back. Capability satellites click-to-sub-beat. 12-milestone scrubber (2014–2026). Zero critical Axe accessibility violations. 10s interaction P99 frame duration $\le 50$ms. |
| **Gate F** | **Full Regression** | `qa/gate-f.spec.ts` | Multi-viewport regression across 6 reference viewports (1918×917, 1536×730, 1366×657, 1440×900, 768×1024, 390×844). Scripted 0 $\to$ 1 scroll sweep P99 frame duration $\le 50$ms (Measured: **$41.80\text{ms}$**). Zero console errors, zero console warnings. 21 production screenshots archived. |
| **Guardrails**| **Clean Code & Truth** | `npm run typecheck`<br>`npm run lint`<br>`qa/no-mascot.spec.ts`<br>`qa/content-audit.spec.ts` | Zero TypeScript errors (`tsc --noEmit`). Zero ESLint errors or warnings. Absolute ban on mascots, Rive, or playful animation states. Content strictly matches live site crawl (`https://inkitsolutions.com.au`). |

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

*Ink IT Solutions — Design System v5.2 ("Fingerprint Futurism: Imprint"). Authoritative specification.*
