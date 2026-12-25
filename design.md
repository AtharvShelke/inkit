# INK IT Solutions — Design Specification ("Dark Entry, Light Executive")

## 1. Purpose & The 30-Second Executive Test

Ink IT Solutions (`inkitsolutions.com.au`) is a Melbourne-headquartered SAP and Oracle enterprise consultancy founded in 2014. Every design, copy, and motion decision must pass the board-level buyer test:

- **5 seconds:** A sophisticated, established enterprise technology partner (dark cinematic hero with luminous fingerprint core, crisp headline, zero clutter).
- **15 seconds:** Verified SAP Gold and Oracle depth, delivery scale (`300` consultants, `30+` packaged solutions, `45` POCs, `50+` clients), ISO/IEC 27001 certification, and named enterprise clients.
- **30 seconds:** Concrete business outcomes (Abunayyan Group, Al Tasnim, Emirati Airline) and a frictionless next step (`Start a Conversation`).
- **Tone:** Confident, plain business language, outcome-first. Calm authority over spectacle.

> **Content integrity rule:** All facts, metrics, client names, testimonials, case studies, office locations, and partner credentials come from `data/cms/`, `data/live/`, `data/`, or PostgreSQL via Prisma. No invented metrics or placeholder copy.

---

## 2. Dual-Theme Token Architecture

Two intentionally separated theme palettes share one brand accent (`#22A9A2` decorative / `#08766E` accessible action on light). Every text/background pairing meets **WCAG 2.2 AA** minimum (`>= 4.5:1` for body text, `>= 3:1` for large display text).

### 2.1 Dark Hero & Bookend Palette (`--exec-dark-*`)
Used **exclusively** for the Hero, the AI Innovation accent band if desired, and the closing CTA + Footer bookend. Never scatter random dark cards inside light sections.

| Token | Value | Role / Contrast Note |
| :--- | :--- | :--- |
| `--exec-dark-void` | `#040B12` | Deepest hero base (navy-near-black with subtle green tint) |
| `--exec-dark-surface` | `#071418` | Elevated dark bookend surface (CTA / Footer) |
| `--exec-dark-surface-2` | `#0C1F24` | Subtle recessed input / secondary panel inside dark bands |
| `--exec-dark-ink` | `#F4F7FA` | Primary display/body text (~17.6:1 on void) |
| `--exec-dark-muted` | `#B8C9C6` | Secondary copy (~10.9:1 on void) |
| `--exec-dark-subtle` | `#8EA6A2` | Labels / metadata (~7.2:1 on void) |
| `--exec-dark-rule` | `rgba(184, 201, 198, 0.16)` | 1px hairline dividers on dark |
| `--exec-dark-accent-text` | `#65DCD0` | Luminous teal accent on dark (~11.4:1 on void) |

### 2.2 Light Executive Palette (`--exec-light-*`)
Used for all primary reading, proof, outcomes, capability, product, methodology, industry, globe, and insights sections.

| Token | Value | Role / Contrast Note |
| :--- | :--- | :--- |
| `--exec-light-paper` | `#F7F8FA` | Primary warm-cool editorial paper canvas |
| `--exec-light-surface` | `#FFFFFF` | Elevated crisp card / panel surface |
| `--exec-light-tint` | `#EFF3F2` | Subtle alternating section wash |
| `--exec-light-ink` | `#0B1924` | Deep ink-navy headline & primary text (~16.9:1 on paper) |
| `--exec-light-body` | `#334155` | Body prose (~9.3:1 on paper) |
| `--exec-light-muted` | `#52606D` | Labels, eyebrows, metadata (~5.9:1 on paper) |
| `--exec-light-rule` | `rgba(11, 25, 36, 0.10)` | 1px architectural hairline borders |
| `--exec-light-rule-strong` | `rgba(11, 25, 36, 0.18)` | Active border / button outline |
| `--exec-accent` | `#22A9A2` | Official Ink IT fingerprint mark & decorative rules |
| `--exec-accent-action` | `#08766E` | Accessible primary teal fill/text on light (~5.4:1 on white) |
| `--exec-accent-action-hover` | `#065E57` | Hover/active state (~7.4:1 on white) |
| `--exec-accent-soft` | `rgba(34, 169, 162, 0.09)` | Subtle active highlight wash |

### 2.3 Elevation & Surface Craft
- `--exec-shadow-sm`: `0 1px 2px rgba(11, 25, 36, 0.04), 0 4px 12px rgba(11, 25, 36, 0.03)`
- `--exec-shadow-md`: `0 8px 24px -8px rgba(11, 25, 36, 0.08), 0 1px 3px rgba(11, 25, 36, 0.04)`
- `--exec-shadow-sheet`: `0 -24px 64px rgba(4, 11, 18, 0.36), 0 -1px 0 rgba(255, 255, 255, 0.65)` (rising dark-to-light sheet edge)
- Hairline `1px` borders, restrained radii (`4px` controls, `8px` panels, `28px`–`40px` top corners on the rising handoff sheet). No nested cards inside cards. No multicolor gradients.
- Subtle CSS-only paper grain overlay (`opacity: 0.025`, `pointer-events: none`) on light paper bands.

---

## 3. Fluid Typography & Layout Grid

- **Display Grotesk:** `Space Grotesk` (`--font-display`, weights `500–700`, tight tracking `-0.035em` to `-0.025em`)
- **Body Sans:** `IBM Plex Sans` (`--font-sans`, weights `400–600`, `17–18px` desktop, `16px` mobile minimum, `60–72ch` measure)
- **Mono Labels:** `JetBrains Mono` (`--font-mono`, `12px` floor, `tabular-nums` for real counters, metrics, indices, and dates)

| Role | Fluid Scale | Line Height | Tracking |
| :--- | :--- | :--- | :--- |
| Hero Display (`H1`) | `clamp(2.75rem, 5.6vw, 5.25rem)` | `1.02` | `-0.04em` |
| Section Headline (`H2`) | `clamp(2rem, 3.6vw, 3.25rem)` | `1.08` | `-0.03em` |
| Metric Figure | `clamp(2.5rem, 4.4vw, 4rem)` | `1.0` | `-0.045em` |
| Card Title (`H3`) | `clamp(1.25rem, 1.8vw, 1.625rem)` | `1.2` | `-0.02em` |
| Body Large | `clamp(1.0625rem, 1.2vw, 1.1875rem)` | `1.6` | `-0.005em` |
| Body Base | `clamp(1rem, 1.05vw, 1.0625rem)` | `1.62` | `0` |
| Eyebrow / Meta | `0.75rem` (`12px` minimum) | `1.2` | `0.08em` uppercase |

- **Container:** Max width `1360px`, gutters `clamp(20px, 4.5vw, 64px)`.
- **Grid:** 12-column desktop, 2-column tablet, 1-column mobile.
- **Section Rhythm:** `clamp(72px, 10vw, 140px)` vertical padding (`72–96px` mobile, `120–148px` desktop).
- **Hierarchy Rule:** Every section follows **eyebrow → headline (~10 words max) → supporting sentence (~25 words max) → content → one clear link/CTA**. Scannable in 3 passes: headline, metrics, detail. Nothing essential is hidden behind hover-only interactions.

---

## 4. Executive Homepage Reading Path (12 Sections)

1. **Dark Cinematic Hero (`#hero`)** — Full-bleed `#040B12` void with luminous 3D fingerprint planet (`ExperienceCanvas` + `HeroOrbitFallback` for mobile/reduced-motion), subtle dust & sparse stars. Headline: *"Engineering the future of enterprise."* One-sentence value line, primary CTA `Start a Conversation`, secondary `Explore solutions`, and verified partner badges (SAP Gold Partner, Oracle Partner, ISO/IEC 27001) directly beneath.
2. **Dark-to-Light Handoff Sheet + Proof Strip (`#trust`)** — Curved white/paper sheet rises over the receding hero planet with subtle shadow and gradient horizon. Displays the 4 verified counters (`300` Consultants, `30+` Packaged Solutions, `45` POCs, `50+` Clients) and full-color enterprise client logos.
3. **Outcomes (`#proof`)** — *"Real challenges. Proven outcomes."* Named case studies first: **Abunayyan Group**, **Al Tasnim**, and **Emirati Airline**. Each card leads with the business outcome/metric, then client name, then challenge summary. Paired with one featured executive testimonial beside the stack.
4. **Company Story (`#about`)** — *"Built for the complexity of real business."* Concise 2–3 sentence editorial narrative (founded Melbourne 2014, SAP and Oracle specialists) with a quiet milestone strip and link to `/our-story`.
5. **Connected Enterprise (`#what-we-do`)** — *"Every part of your enterprise. In sync."* Interactive diagram connecting core business capabilities with business-language labels first and SAP/Oracle product names second, synced to real `/services/[slug]` routes.
6. **AI & Products (`#solutions`)** — *"Make AI part of the way you work."* **ChatInk** and **SAPBlox** as flagship dual editorial panels, with packaged accelerators in a clean secondary row beneath.
7. **Delivery & Methodology (`#methodology`)** — *"From strategy to sustained value."* 4 differentiators first (*Around the Clock Support*, *Swift Implementation*, *ROI Driven Strategy*, *Customer Driven Focus*), followed by the 7-stage SAP Activate horizontal timeline (*Discover, Prepare, Explore, Realize, Deploy, Run, Innovate*).
8. **Industries (`#industries`)** — Selectable list with an accessible detail panel covering Higher Education & Research, Heavy Transport & Manufacturing, Healthcare & Hospital Networks, Aviation, Aerospace & Travel, and Utilities, Water & Infrastructure.
9. **Client Voices (`#voices`)** — Accessible testimonial carousel with keyboard arrows, dot indicators, and live attribution from `data/testimonials.ts`.
10. **Global Presence (`#global-presence`)** — *"Local understanding. Global expertise."* Melbourne HQ & verified global delivery offices interactive explorer.
11. **Insights (`#insights`)** — Three crisp editorial article cards linked to `/blog/[slug]`.
12. **Final CTA Bookend (`#consultation`) & Footer** — Dark `#071418` closing band: *"Let's build what comes next."* with `Start a Conversation`, followed by the structured dark footer (newsletter, directories, legal).

---

## 5. Motion Design System & Scroll Storytelling Spec

Scrolling acts as the reader’s control over a calm, editorial presentation. Every animation is categorized, intentional, and tied to narrative meaning—never decoration.

### 5.1 Motion Taxonomy (7 Categories)
| Category | Purpose | Primary Mechanism | Example on `/` |
| :--- | :--- | :--- | :--- |
| **Entrance** | Introduce hero and initial fold elements cleanly | GSAP timeline / masked clip | Hero headline lines (`MaskedLineReveal`), dock fade |
| **Continuous Scroll-Linked** | Tie visual progression directly to scroll position (`scrub`) | Motion `useScroll` / GSAP `ScrollTrigger` | Hero recede, `#handoff-sheet` radius flatten, `ScrollRule`, parallax media |
| **Text Emphasis** | Illuminate meaning, conclusions, and key phrases | `useScroll` + SVG `pathLength` + CSS clip | `ScrollHighlightText` with keyword wash, `DrawnUnderline`, `FocusText`, `KineticHeadline` |
| **Visual Storytelling** | Synchronize visuals, counters, and diagrams with narrative | Scroll-pinned sticky tracks + SVG draw | `CapabilityMatrix`, `ActivateStepper`, `IndustriesExplorer`, `AnimatedStat` |
| **Section Transitions** | Keep neighboring bands feeling continuous | `ScrollRule` dividers + horizon sheet + dark/light flips | Dark `#hero` → light `#handoff-sheet` → dark `#solutions` → dark `#consultation` |
| **Microinteractions** | Tactile feedback on pointer and keyboard focus | CSS transitions / Motion `layoutId` | Card spotlight sheen (`--mx/--my`), active tab rails, button lift |
| **Exit** | Clear outgoing states gracefully without visual snaps | `AnimatePresence` / GSAP scrub | Hero copy lift/fade on exit, carousel & stage crossfades |

### 5.2 Shared Timing, Easing & Stagger Rules
- **One easing language:** `expo.out` (`[0.16, 1, 0.3, 1]`) for arrivals & settles; `power3.inOut` (`[0.65, 0, 0.35, 1]`) for layout transitions & state swaps; linear (`ease: 'none'`) for scroll-scrubbed timelines.
- **Duration tiers:** `micro` `0.18s`, `base` `0.35s`, `deliberate` `0.65s`, `hero` `0.8s`.
- **Stagger intervals:** `text` `0.04s`, `cards` `0.06s`, `logos` `0.02s`.
- **Movement distances:** Restraint first—`12–24px` vertical settles, `10–20px` horizontal shifts, `0.94–1.08` max scale deltas, zero bouncy or elastic overshoots.
- **Scroll thresholds:** Viewport reveals trigger at `start: 'top 88%'` (`once: true`); continuous text illumination spans `['start 88%', 'end 52%']`; line/underline SVG draws span `['start 85%', 'end 55%']`.

### 5.3 Library Ownership (Zero Competing Animations)
- **GSAP + ScrollTrigger:** Hero entrance & exit scrub, `#handoff-sheet` radius scrub, AI band grid parallax, closing watermark rotation, and batch section/grid reveals.
- **Motion (`motion/react`):** Scroll-linked typography (`ScrollHighlightText`, `FocusText`, `KineticHeadline`), SVG path drawing (`DrawnUnderline`, `ScrollRule`, `EditorialBracket`), image clip/parallax (`ClipParallaxImage`), pinned section progress, `layoutId` active rails, and `AnimatePresence` transitions.
- **CSS:** Pointer-tracked radial border spotlight (`--mx/--my`), marquee loops, lightweight link underlines, and hover elevation.
- Never attach both GSAP and Motion transforms to the same DOM element.

### 5.4 The Dark-to-Light Handoff & Header Inversion
- As `#hero` exits the viewport (`top top` → `bottom top`), the hero visual layer gently scales down (`1 → 0.92`), translates down (`0 → 10%`), and softens in opacity (`1 → 0.28`), while the headline lifts gently out of frame.
- Simultaneously, `#handoff-sheet` flattens its top corners (`28px → 0px`) as it locks into the viewport, casting an upward ambient shadow (`--exec-shadow-sheet`) across the horizon.
- **Header Theme Inversion:** On `/`, `<header>` starts **light-on-dark** (`data-nav-theme="dark"`) and transitions cleanly to **dark-on-light** (`data-nav-theme="light"`) once `#handoff-sheet` crosses `72px`. Inner routes remain light executive.

### 5.5 Scroll-Driven Typography & Editorial Annotations
- **Masked Line Reveals:** Headlines emerge upward through `overflow: hidden` clipping masks instead of floating fades.
- **Progressive Text Illumination:** Editorial paragraphs (e.g., `#about` manifesto, featured executive quote) illuminate word-by-word from muted (`0.26`) to full ink (`1.0`) synchronized to scroll progress, with optional inline **keyword highlights** (soft teal wash) and **accent color shifts**.
- **Animated SVG Underlines & Brackets:** Hand-tuned hairline SVG strokes draw progressively underneath pivotal phrases (*enterprise.*, *clean-core transformation*, *what comes next.*).
- **Focus Sharpening & Kinetic Scaling:** Selected section headlines settle from subtle blur/offset into sharp focus (`filter: blur(4px) → blur(0px)` only on short display lines, GPU-safe) and the closing CTA converges gently in scale/tracking as the reader arrives.
- **Contextual Strikethrough Replacement:** Used sparingly (at most once on the page) to show the shift from fragmented legacy silos to unified clean-core architecture.

### 5.6 Reduced Motion & Performance Guarantees
- **60 FPS Budget:** Animate `transform`, `opacity`, `clip-path`, and SVG `pathLength` only; zero layout-thrashing properties (`width`, `height`, `top`, `left`).
- **Complete Fallback:** Under `@media (prefers-reduced-motion: reduce)` or `useReducedMotion()`, all scrub timelines, blur filters, marquees, and pinned tracks resolve immediately to final, readable states. No content may remain stuck at `opacity: 0`.
- **No Scroll Hijacking:** Native document scrolling remains intact; pinned tracks are restricted to desktop (`min-width: 1024px`) for the three multi-item showcases (`CapabilityMatrix`, `ActivateStepper`, `IndustriesExplorer`).

---

## 6. Performance, Responsive & Accessibility Standards

- **WebGL:** Dynamically imported (`ssr: false`), DPR capped at `1.5` desktop / `1.25` mobile, paused via `IntersectionObserver` when offscreen, procedural lighting only (no HDRI downloads or active postprocessing), zero banned mascot/character assets.
- **Scroll:** Native document flow preserved for SEO & instant reading; smooth scroll via Lenis on inner routes (disabled on `/`, `/docs/*`, and reduced-motion per `AGENTS.md` contract).
- **Responsive Breakpoints Verified:** `360`, `390`, `768`, `1024`, `1280`, `1440`, `1920`, `2560`. On mobile: simplified SVG hero visual, horizontally scrollable/stacked methodology timeline, sticky bottom `Start a Conversation` bar on small viewports, `dvh` units, safe-area insets, zero horizontal overflow.
- **Accessibility:** Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` landmarks, single `<h1>`, skip link, keyboard focus rings (`2px solid #08766E`), `aria-hidden="true"` on decorative 3D/patterns, `>= 44px` touch targets, no essential info gated by hover.

---

## 7. Internal Services & Solutions Information Architecture & Visual Storytelling

Every internal service (`/services`, `/services/[slug]`), product (`/products`, `/products/chatink`, `/products/sapblox`), and program (`/gcc`) page must pass the **5–10 second comprehension test** without losing factual depth.

### 7.1 Four-Tier Information Hierarchy
| Tier | Purpose | Presentation |
| :--- | :--- | :--- |
| **Primary** | Service identity, core value proposition, headline outcomes | Crisp H1, concise tagline (≤2 lines), high-contrast verified KPIs |
| **Secondary** | Business challenges, proposed transformation, core capabilities, differentiators | Side-by-side `BeforeAfterFlow`, interactive `CapabilityShowcase`, structured schematic visuals |
| **Tertiary** | Detailed prose, technical specifications, architecture internals, FAQs | `ProgressiveDisclosure` expandable drawers, interactive node inspection in `ArchitectureBlueprint` |
| **Supporting Evidence** | Named case studies, quantified metrics, certifications, client quotes | Metric-first outcome cards (never raw paragraph dumps in headings), `MetricChart` / verified stat bars |

### 7.2 Visual Communication Format Rules
- **Challenges vs. Benefits → `BeforeAfterFlow`**: Replace dual bullet lists with an interactive transformation bridge (Legacy Friction → Architectural Shift → Target Outcome) featuring SVG flow lines and hover/click focus.
- **Core Capabilities → `CapabilityShowcase`**: Replace static 2×2 text card grids with an interactive numbered capability explorer paired with a live category-matched SVG architectural schematic.
- **Solution Modules → `ArchitectureBlueprint`**: Replace static 3-column boxes with a layered, interactive blueprint diagram where clicking a module highlights its role, connections, and technical tags.
- **Implementation & Lifecycle → `ProcessTimeline`**: Animate horizontal/vertical phase progression with scroll-triggered SVG connector drawing and interactive phase details (SAP Activate 7-stage lifecycle and program tracks).
- **Technology & Industries → `EcosystemMap`**: Replace raw tag clouds with a structured hub-and-spoke fabric connecting the core platform to integration pillars, technologies, and target vertical sectors.
- **Verified Numerical Outcomes → `MetricChart`**: Render animated horizontal bar visualizations and counters **strictly** for verified numerical metrics extracted from CMS/data sources (e.g., `70%`, `30%`, `60%`). Where no numeric percentage exists, display clean qualitative outcome rows — never fabricate numbers.
- **Executive Prose & FAQs → `ProgressiveDisclosure`**: Long descriptions and FAQs live in accessible, smooth-animated expandable sections so full depth stays intact without bloating the visible canvas.

### 7.3 Category-Adaptive Story Rhythm
Service detail pages (`/services/[slug]`) adapt their visual schematic geometry and section accent rhythm to their domain (`Customer Experience`, `Enterprise Management`, `People and Workforce`, `Procurement and Supply Chain`, `Data, AI and Integration`) rather than stamping identical repetitive grids.

### 7.4 Content Density & Case Study Rule
- Case study cards **never** place multi-sentence outcome paragraphs inside `<h3>` headings.
- Always lead with: **client & discipline eyebrow → concise title (≤12 words) → extracted verified metric pills → 1–2 line summary (clamped)**.
- All visual animations respect `prefers-reduced-motion`, use GPU-composited properties only (`transform`, `opacity`, `clip-path`, `pathLength`), and leave no element stuck at `opacity: 0`.

---

## 8. Editorial Voice, Eyebrow Restraint & Anti-Template Guidelines

Every word must earn its place. Restrained typography and confident headlines carry more authority than formulaic introductory labels.

### 8.1 When to Omit an Eyebrow Entirely
- **Omit** when the main heading already communicates the section's subject (`Who we are` above *Built for the complexity of real business*, `How we deliver` above *From strategy to sustained value*, `Insights` above *Ideas shaping enterprise technology*, `Core Capabilities` above *How ChatInk Extends Your SAP Core*).
- **Omit** decorative dots, pulsing rings, pill wrappers, and generic icons preceding headings.
- **Never** repeat the same `Eyebrow → Headline → Description → Card Grid` cadence across consecutive sections. Allow sections to open directly with a headline, metric row, editorial statement, or interactive diagram.

### 8.2 When a Contextual Label Is Earned
Retain a quiet label **only** when it adds concrete, non-redundant metadata the heading does not supply:
- Origin / partner standing / date (e.g., `SAP Gold & Oracle Partner · Melbourne, 2014`)
- Service taxonomy / vendor (e.g., `Customer Experience · SAP`)
- Live pagination or sequence counters (e.g., `01 / 07`, `Stage 03 of 07`)
- Verification dates on technical specs (e.g., `Verified 2025`)

### 8.3 Brand Voice & Banned Filler
- **Tone:** Direct, understated, technically grounded, human-written. Name real platforms, outcomes, and locations rather than abstractions.
- **Avoid:** *"Unlock Potential"*, *"Empowering Innovation"*, *"Seamless Transformation"*, *"Future-Ready Solutions"*, *"What We Do"*, *"Why Choose Us"*, *"Our Approach"*, *"Guiding Philosophy"*, *"Enterprise Readiness"*, *"Built for the Future"*.
