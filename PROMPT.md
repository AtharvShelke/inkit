# TASK: Ink IT Solutions, Homepage Experience Fixes + Inner-Page Redesign + Loader Unification

Read DESIGN.md and AGENTS.md first. Keep the existing stack, the single-canvas scroll-directed fingerprint planet, and the deep-space background. Do NOT reintroduce the mascot. Make surgical, additive changes. No placeholder code. Reuse existing components where possible.

I have attached screenshots of every page (homepage slides 1–9, Services, a service detail page, Products, Case Studies, Our Story, Media, an article page, CoE, and two loader states). Use them as the "before" reference.

---

## PART 1: Fingerprint planet looks dull (homepage)

Problem: The planet (fingerprint logo) renders dark grey and matte. The logo asset itself is bright teal and shines, so something in the render path is dulling it.

1. Audit everything that renders in front of or on top of the planet: overlay gradients, vignette layers, dust/cloud/volumetric planes, fog, tint planes, CSS overlays with z-index above the canvas, material opacity, depthWrite/transparent sorting, tone mapping, and color-space settings (sRGB output, texture colorSpace).
2. Find the exact cause and fix it at the source. Do not just add brightness.
3. Target look: luminous teal-to-white fingerprint ridges with emissive glow and a soft rim light. Add a gentle bloom or halo, and a subtle pulse so it feels alive. It must stay bright in every slide, including slides 3 and 9 where it is currently darkest.
4. Include in your report: which layer was the cause, and a before/after screenshot of slide 1.

## PART 2: Satellites orbit, orbits stay fixed

Currently the whole orbit group appears to rotate on scroll. Change this:
- The orbit rings (ellipses) are static: fixed tilt, fixed position relative to the planet.
- Each satellite travels along its own ring. Scroll progress changes its angular position on the ring (angle = base + scrollProgress × speed, with a different speed and direction per satellite). Add a very slow idle drift so they never freeze.
- Use eased/lerped scroll values so motion is smooth, not jittery.
- Satellites pass in front of and behind the planet correctly (depth ordering).
- The planet may still shift position per slide, but the rings keep their shape.

## PART 3: Homepage slides become experiences

Each slide should feel like a staged scene, not a static panel you scroll past. Use scroll-pinned sequences with reveals, tied to the planet and satellites.

**Slide 3, Discover What We Do (most important):**
- Pin the slide. As the user scrolls, the 4 pillars (Customer Experience, Core ERP & Platform, People & Workforce, Data, AI & Supply Chain) activate one at a time. The matching satellite highlights and moves toward the camera.
- Within the active pillar, services reveal one by one, each showing a name plus a 1–2 line description in a focused spotlight card (current one large, neighbours dimmed). Scrolling advances to the next service.
- Clicking any service still opens its detail page. Provide visible prev/next controls and keyboard arrow support so scroll is never the only way through.
- Keep "View all services" as a clear CTA.

**Other slides:**
- Slide 1: staggered headline reveal, CTA entrance.
- Slide 4 (Premium Packaged Solutions): cards animate in, with a hover tilt/glow.
- Slide 5 (Why Choose Us): the four value props reveal sequentially with icon animation.
- Slide 6 (Inside Scoop): count-up stats when the slide enters, testimonial auto-advance with a progress bar, pause on hover.
- Slide 7 (Our clients): two-row marquee, opposite directions, pause on hover.
- Slide 9: CTA entrance and a subtle planet reaction.

Rules: respect prefers-reduced-motion (fall back to simple fades and a normal scroll). Text must stay readable at all times. Never animate text while it is being read.

## PART 4: Merge Partners & Accreditations into Slide 2

- Remove the standalone "Partners & accreditations" slide (slide 8). The deck goes from 9 to 8 slides. Update the slide counter, scroll length, nav-dot/progress indicators, and any chapter mapping.
- Slide 2 (company intro and timeline) now also includes the accreditations: SAP Gold Partner (since 2021), SAP Partner Maturity Index Award (Winner 2025), Oracle Partner (since 2020, PeopleSoft HCM), ISO 27001, and the "SAP PCoE Partner & SAP Direct Vendor Status (achieved 2023)" line.
- Show them as a compact row/strip of badges under or beside the timeline, or as a second beat within the pinned slide (timeline first, then accreditations reveal as the user scrolls on). Pick whichever reads best without crowding.
- Logos must be full color (SAP, Oracle, ISO badge), not greyscale. Place them on a light or frosted-glass chip so the brand colors show correctly against the dark space background.
- Keep the "View" links to the external pages and the "Read in our story" link.

## PART 5: Inner pages redesign (Services, Service detail, Products, Case Studies, Our Story, Media, Article, CoE)

Problem: Hard to read, heavy green/teal tint everywhere, low-contrast small text, monospace-heavy labels, and the overall feel is not motivating or professional. Redesign to 2027 enterprise standards, with the clarity and confidence of Apple, Meta, Accenture, and Deloitte.

**Design principles**
1. Readability first: body text at least 17–18px, line-height 1.6–1.7, max line length 65–75 characters, WCAG AA contrast minimum (aim for AAA on body text).
2. Neutral base, with teal as a small accent only (CTAs, active states, key numbers). No teal-tinted backgrounds or glows behind reading areas. Use near-black/charcoal or clean light surfaces. Consider a light-surface theme for long-form reading (articles, service detail), keeping the brand through the dark hero.
3. Replace monospace body/label text with the main sans-serif. Keep mono only for tiny technical tags, if at all.
4. Clear typographic hierarchy: large confident headlines, short outcome-focused subheads, generous whitespace, 8px spacing grid.
5. Motivating tone and copy: lead with outcomes and benefits ("What you'll achieve", "Why it matters", "How we deliver"), not just feature lists. Pair each page with one clear primary CTA.
6. Calm motion: subtle fade/slide on section entry, smooth hover states. No heavy effects behind text. Keep the custom cursor, but make sure it never covers or obscures content.
7. Mobile-first and accessible: visible focus rings, semantic headings, alt text, keyboard navigation.

**Page-specific**
- **Services:** clean card grid with an obvious filter bar (reduce the two rows of chips to a tidier control), larger card titles, one-line benefit, clear "Learn more". Fix the empty-feeling spacing.
- **Service detail:** Apple-style product page structure: hero with benefit headline, key outcomes row, capability sections with alternating layout, proof points, then a sticky or inline consultation form. Fix the breadcrumb overlapping the navbar and the cursor label ("EXPLORE") overlapping the tag. Form labels and placeholders must be clearly readable.
- **Products:** present ChatInk as a proper product page: hero, what it does, key benefits, how it works, CTA. Don't leave a single card in a mostly empty page.
- **Case Studies:** the page has no public case studies, so remove the empty black box. Replace it with a designed state: an "Outcomes we deliver" section using real stats already on the site (300 consultants, 30+ packaged solutions, 45 POCs, 50+ clients) and client testimonials, plus a "Request a case study briefing" CTA.
- **Our Story:** cleaner timeline, readable stat cards, clear sections (mission, journey, global presence, partners).
- **Media / Article:** magazine-style layout (Deloitte Insights / Meta Newsroom style): featured story card, article grid, readable article template with a comfortable column, author block, and related articles. Fix the navbar overlapping the article breadcrumb.
- **CoE (GCC):** structured program page: overview, stats, the two programs (2-year program, 12-month incubation) as clear cards, an outcomes/testimonials area, and an apply/contact CTA.

**Navbar (all pages):** keep the pill nav, but ensure it never overlaps page content (reserve top space, correct z-index), keep clear active state, and make it solid or blurred enough that text stays legible when content scrolls under it.

## PART 6: Loader unification

1. Remove the second loader (the "ENTERPRISE CLOUD PRECISION • IMPRINT YOUR FUTURE" screen with the blurred shield and orbit rings) entirely, including its component, route-transition trigger, and any state or CSS that supports it.
2. The site intro loader (black screen, teal fingerprint logo, "INK IT SOLUTIONS / IMPRINT YOUR FUTURE", percentage) becomes the only loader, used for initial load AND page-to-page navigation.
3. Move the percentage down a bit, with more spacing below the tagline so it doesn't crowd the logo (about 24–32px more gap).
4. For page-to-page transitions, show this loader briefly (short, around 0.6–1s, not the full first-load duration), with a quick fade in and out. First-time load keeps its full intro timing (minimum 2.5s).
5. Make sure the loader never flashes twice and never blocks if navigation is already complete.

---



Work in this order: 1 → 2 → 6 → 4 → 3 → 5. 