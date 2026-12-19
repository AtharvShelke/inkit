# INK IT Solutions — Enterprise design specification

## Positioning and narrative
INK connects enterprise applications, people, processes and intelligence. The visual identity is architectural, confident and approachable. The official teal fingerprint is the signature: connected concentric paths, precise intersections and a distinctive sense of depth. The home narrative moves from identity to trust, capabilities, innovation, industries, outcomes, global delivery and conversation.

## Audit and strategy
The existing App Router integrates a PostgreSQL/Prisma CMS with live-content JSON fallbacks. The homepage uses a 12.4-screen fixed stage; its fingerprint planet, service satellites and camera system are valuable brand assets. The fixed text chapters and loader delay content discovery, while dark surfaces, small text, repeated glass capsules, nested cards and varied accent hues dilute the identity. Retain the engine, move reading and discovery into the document flow, and limit expensive rendering to the cinematic environment. Inner routes already contain service search, industry selection, article filtering, product exploration, forms and authentic imagery; preserve these interactions and restructure their presentation. Docs are reading-first; admin and API routes remain operational with existing data, auth, RBAC and integrations.

## Tokens and typography
- Brand teal: #22A9A2. Accessible action teal: #08766E. Ink: #102323. Paper: #F7F8F5. White: #FFFFFF. Secondary: #455753. Rule: #D7DEDA. Cinematic: #071413 with white and pale teal content. The existing deep-space tokens remain scoped to 3D and product scenes.
- Space Grotesk display with IBM Plex Sans body. Use 400–700 for display and body; JetBrains Mono is reserved for technical values. Hero: clamp(3rem, 7vw, 7rem); page title: clamp(2.5rem, 5vw, 5rem); section title: clamp(2rem, 4vw, 3.6rem); body 16–20px; labels 12–14px. Use tight display tracking and generous body leading.
- Semantic tokens define paper, text, muted text, rule, action, section rhythm and maximum width; component tokens derive from these. Layout width 1440px and gutters clamp(20px, 5vw, 88px). Section rhythm 64–144px. Use a 12-column desktop grid, two-column tablet layouts where appropriate, and single-column mobile flows.

## Components and navigation
The header uses a solid light surface, brand lockup, spacious plain navigation, a grouped services menu, industries, products and company discovery, search and a prominent contact action. Mobile uses an independent accessible drawer. Dropdowns expose real links, support Escape, visible focus and touch. Buttons use compact rectangular forms, 44px minimum touch size and meaningful arrow cues. Lists, editorial rows and full-bleed photography take precedence over card collections. Use rules and surface changes sparingly. The footer consolidates navigation, email/social, legal and newsletter functionality.

## Section directions
- Home hero: cinematic fingerprint planet and satellites on charcoal, left-aligned editorial message, inquiry and capabilities links, immediately visible copy. Static orbit art supplies an equivalent visual on mobile, reduced-motion or unsupported WebGL.
- Proof: white typography-led trust band with real partner badges, static client marks and company history.
- Ecosystem: selectable service families, a connected network with a text explanation and actual service routes; preserve CMS service discoverability.
- Innovation and SAP: contrasting split feature, verified SAP AI and enterprise offerings, product and packaged-solution links, process and integration storytelling.
- Industries: real sector-specific challenges and solutions, interactive discovery and case-study links.
- Outcomes: editorial case previews with uploaded images where present and published outcomes; client quotes retain attribution.
- Global: verified office list and selection plus global delivery narrative. Clearly identify headquarters, offices and delivery teams.
- Company and culture: genuine photos and existing company story, milestones, leadership and job openings. Use editorial text and photography with breathing room.
- Resources: large featured entry, searchable categories and legible article layout. Keep metadata, real imagery and related reading.
- Contact: inquiry and consultation forms, office addresses and feedback; prominent accessible labels, errors and privacy links.
- Product and service detail: large proposition, business problems, real capabilities, architecture, outcomes and a next action. Preserve existing interactive demos, docs links, FAQs and forms.
- Legal and docs: readable lines, steady typography, static navigation and minimal movement.

## Motion and WebGL
GSAP and ScrollTrigger support choreography and scroll-linked transforms with scoped context cleanup. Motion handles disclosure and component transitions. Interaction durations 150–250ms; major reveals 400–700ms, ease-out; prefer gentle transforms and opacity. The content exists in normal document flow and is readable by default. First paint is immediate; transitions never hijack scroll. Use the existing dynamically loaded R3F fingerprint planet, SceneRoot, Satellites, DeepSpace, CameraController and ScrollDirector. Pause rendering offscreen and in hidden tabs, cap DPR at 1.5 desktop and 1.25 mobile, no HDRI or postprocessing. Provide a static equivalent, avoid continuous animation for reduced motion, preserve actual link targets and native history.

## Imagery and accessibility
Use existing brand, client, article, customer and culture media with meaningful alt text, responsive sizes and reserved aspect ratios. Technical illustrations explain actual technology relationships. Avoid generic stock handshakes, robot images, character art, fake dashboards, generic gradients, random floating shapes, heavy glass, repeated pill headings or unsupported claims. WCAG 2.2 AA target: semantic landmarks, one primary H1, focus visibility, 4.5:1 ordinary text contrast, accessible interactive states, keyboard/touch operation, no essential content solely in canvas, reduced-motion fallbacks.

## Performance and SEO
Use server rendering and CMS fallbacks for business content; client components only for state, effects or interactive visuals. Keep existing routes and metadata, preserve canonical URLs and crawlable links. Lazy-load expensive imagery and graphics, reserve dimensions and dispose resources. Target LCP ≤2.5s, INP ≤200ms and CLS ≤0.1. Measure on production build; field metrics need real traffic. Check 360, 390, 768, 1024, 1440 and 1920px for overflow, text legibility, hit targets, navigation and forms.

## Acceptance
Build and typecheck, lint new work, run applicable regression and accessibility tests. Verify route content, filters, menu and mobile disclosure, reduced motion, form validation, CMS-backed data and visual composition. Report measurements and any inherited failures separately. No fabricated content or changes to business APIs.
