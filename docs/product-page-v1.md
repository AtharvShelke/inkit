# Ink IT Product Page v1 Prompt

You are designing and implementing a product page for Ink IT Solutions (Next.js App Router, Tailwind CSS, `app/globals.css` tokens) using only verified product data from `data/products.ts` and `data/content-sources.ts`.

## Part 1: 20 anti-patterns to avoid

1. No arrow characters (`→`, `↗`, `›`) inside buttons or links.
2. No interpuncts (`·`) used as separators. Write normal sentences.
3. No small uppercase eyebrow labels above headings.
4. No cream or beige page backgrounds (`#F4F1EA` and friends). Use the continuous `--space-midnight` (`#050B17`) background from `app/globals.css`.
5. Do not italicise a single word in a headline for emphasis.
6. No `✨` or sparkle icons anywhere.
7. Do not wrap every item in a bordered card, and never nest a card inside another card. Group with spacing and alignment.
8. Do not use the word "quiet" (or "calm", "effortless") as decoration in copy.
9. No `01` / `02` / `03` numbering on sections or features.
10. No pulsing green "live" status dots.
11. No blurred glow blobs or gradient orbs behind content.
12. Do not use Instrument Serif for headlines. Use `Plus Jakarta Sans` (`--font-display`) / `Inter` (`--font-sans`) from `app/layout.tsx`, and reserve `Geist Mono` (`--font-mono`) strictly for real data.
13. No coloured left-border bars on quotes or callouts.
14. No row of three icon cards (do not render `keyPillars` as a 3-column icon grid). Show the actual product interface or architecture instead.
15. No badge pills above the headline (do not render `product.badge` as a pill).
16. Do not use the word "real" for emphasis. Use a specific, verified fact.
17. No invented statistics, prices, latency claims, or unverified metrics (omit or flag unverified claims like latency figures or "100% Clean Core" for client approval). Only use sourced facts from `data/products.ts` and `data/content-sources.ts`.
18. No strings of two-word sentences in headings or copy.
19. No fade-up-on-scroll animation on every section, and never leave content at `opacity: 0` without a no-JS / reduced-motion fallback.
20. No dithered or halftone effects on photos or product visuals.

Also enforce project typography and asset rules: no text below `12px`, use typographic apostrophes and quotation marks (`’`, `“`, `”`), and no mascots, Rive/Lottie characters, or banned animation states.

## Part 2: Hero architecture (6 steps, in order)

1. Set the product name (e.g., `ChatInk` or `SAPBlox`) in `--font-display`, bold, scaled edge to edge (~92% of viewport width) using `clamp(6rem, 18vw, 12rem)` at `z-index: 1`.
2. Float a clean, unboxed product visual (verified UI/architecture cutout or a scoped drei `<View>` on the existing `SceneCanvas`, with a static/SVG fallback) dead centre over the headline at `z-index: 2` — type behind, product in front.
3. Use one directional key light and a grounded contact shadow under the product visual. No ambient glows or radial blobs.
4. Pin verified specs from `data/products.ts` to the corners on a strict 12-column grid, keeping roughly 60% of the hero open space.
5. Put every hero control in one small frosted-glass dock (`--border-glass`, `backdrop-filter: blur`): verified deployment/platform context or edition toggle (if applicable) and one primary CTA button (e.g., "Request a demo" or "View on SAP Store"). Nothing else, and no invented pricing.
6. Save motion for one moment: a slow float and one light sweep on the product visual using `lib/motion.ts` tokens (animating only `transform` and `opacity`, wrapped in `gsap.context` if GSAP is used, and disabled under `prefers-reduced-motion`). Nothing else animates.

Z-axis layering for step 2:
```css
.hero-title {
  font-size: clamp(6rem, 18vw, 12rem);
  z-index: 1;
}
.hero-cutout {
  position: relative;
  z-index: 2; /* overlaps headline */
}
```

## Part 3: Sections below the hero (in order)

Keep one continuous `--space-midnight` (`#050B17`) background with no seams or divider bands between sections, a strict 12-column grid, `140px` to `200px` vertical spacing between sections on desktop, and two text colours (`--text-primary` `#F4F7FA` and `--text-muted` `#8797AA`). Preserve existing routes, data structures in `data/products.ts`, and SEO metadata.

1. **Thesis + Sticky Dissection**: Open with a one-sentence thesis band (`40px` to `56px`, ~70% open space) drawn from `product.headline` / `product.summary`. Follow with a 55/45 sticky dissection: the product visual pinned on one side, three short chapters (adapted from `product.keyPillars` without icon cards) scrolling past, each highlighting its corresponding part with a `1px` `--border-accent` line.
2. **Full-Bleed Visual**: One full-bleed, edge-to-edge macro view of the product interface or architecture with a single small corner caption (`>= 12px`). No headline, no rounded container.
3. **Asymmetric Feature Splits**: Never stack heading, text, and photo centred. Use asymmetric 7/5 and 4/8 splits pairing a verified product close-up with one sourced metric from `product.heroMetrics` each.
4. **Swiss Hairline Specs Table**: Render `product.technicalSpecs` in a hairline table: horizontal `1px` rules (`--border-subtle`) only, `--font-mono` labels on the left, verified specs on the right, and footnote every measured number with its source or test conditions from `content-sources.ts`. No stat cards.
5. **Pull-Quote (only if verified)**: If a verified client testimonial exists in `data/testimonials.ts` for this product, set it as an oversized pull-quote (`44px` to `52px`) with the opening typographic mark hung in the margin and one `--text-muted` attribution line. No box, no left border bar, no star ratings. If no product-specific testimonial exists, omit this section rather than inventing one.
6. **Restrained Conversion Strip + Wordmark**: End on a minimal conversion strip (verified SAP Store / deployment option and one plain solid `--ink-teal-500` CTA button, no invented price) above an edge-to-edge oversized wordmark. No link columns, no newsletter box.

Before finishing, audit the rendered page against all 20 anti-patterns, all 6 hero steps, all 6 section rules, and `AGENTS.md` (motion fallbacks, `>= 12px` text, single `<canvas>`, and zero unverified claims), and fix anything that slipped in.
