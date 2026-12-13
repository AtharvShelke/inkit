# Ink IT Product Page v2 — Phase 0 Audit

**Date:** 2026-12-13  
**Scope:** Audit of the current v1 product page implementation ([ProductDetailPage.tsx](file:///d:/web-dev/inkit_website/inkit/components/products/ProductDetailPage.tsx), [ProductHeroCutout.tsx](file:///d:/web-dev/inkit_website/inkit/components/products/ProductHeroCutout.tsx), [ProductStickyDissection.tsx](file:///d:/web-dev/inkit_website/inkit/components/products/ProductStickyDissection.tsx)) across `1440px`, `1024px`, and `390px` viewports, with zero code changes.

---

## 1. Screenshots Captured

All screenshots were captured with `SCREENSHOT=1` against the production build (`next start -p 3005`) and saved in `qa/screens/v2-phase0/`:

- **1440×900:** `sapblox-1440-01-hero.png` through `sapblox-1440-06-conversion-wordmark.png`, plus `chatink-1440-01-hero.png`
- **1024×768:** `sapblox-1024-01-hero.png` through `sapblox-1024-06-conversion-wordmark.png`
- **390×844:** `sapblox-390-01-hero.png` through `sapblox-390-06-conversion-wordmark.png`

Measured DOM telemetry across all three widths:
- Horizontal overflow: `0px` (`scrollWidth === innerWidth` at `1440`, `1024`, and `390`).
- `<canvas>` count: `1` (the existing `SceneCanvas` root).
- Minimum computed font size on page: `11px` (from global header/footer chrome; all product page elements are `>= 12px`).

---

## 2. What Looks Flat, Generic, or Hard to Read

1. **Hero visual feels like a static diagram, not a live product (`sapblox-1440-01-hero.png`, `chatink-1440-01-hero.png`):**
   - The centered cutout is a flat 2D SVG stack with a gentle float and sweep. It communicates architecture labels, not an interactive, three-dimensional product surface that responds to scroll, pointer tilt, or task execution.
2. **SVG text collision in Sticky Dissection (`sapblox-1440-02-thesis-dissection.png`):**
   - In the second layer (`Manufacturing & Supply Chain Traceability`), the title (`x="48"`) collides directly with the right-aligned label `4 verified controls` (`x="552"`).
3. **Full-bleed section is a generic 6-box flowchart (`sapblox-1440-03-full-bleed.png`):**
   - Rendering `architecturePoints` as six uniform dark rectangles on a grid looks like a static slide rather than a live stage opening into layers or tracing a signal path.
4. **Asymmetric split close-ups are plain text boxes (`sapblox-1440-04-splits.png`):**
   - The 7/5 and 4/8 visual panels (`bg-[#081426]`) only contain 3 lines of SVG text between horizontal rules. They lack depth, lit slab materiality, and connection to the product stage.
5. **Mobile hero crowding (`sapblox-390-01-hero.png`):**
   - At `390px`, the background `SAPBlox` wordmark (`clamp(6rem, 18vw, 12rem)` = `96px`) clips slightly at the left/right edges of the hero, and the top-right `Verified 2026-11-13` label sits tight against the top edge of the cutout.
6. **Global background depth:**
   - The `#050B17` (`--space-midnight`) background is completely uniform; adding a subtle scroll-coupled volumetric dust layer on the existing `SceneCanvas` will establish the three-plane depth (dust, product, copy) without reducing text contrast.

---

## 3. What to Keep

1. **Continuous `--space-midnight` (`#050B17`) canvas** with zero section divider bands and generous vertical rhythm (`140px`–`180px`).
2. **Type-behind, product-in-front hero composition**, corner-pinned verified specs, and the single frosted-glass dock (`--border-glass`, `backdrop-filter: blur(16px)`).
3. **Swiss Hairline Specs Table (`sapblox-1440-05-specs-table.png`):** Clean `1px` `--border-subtle` horizontal rules, `--font-mono` labels, high contrast, and explicit source footnote.
4. **Restrained Conversion Strip + Oversized Wordmark (`sapblox-1440-06-conversion-wordmark.png`):** Clear, minimal, and free of footer-style link clutter.
5. **Strict anti-pattern compliance:** No arrows in buttons, no interpuncts, no eyebrow pills, no icon grids, no glow blobs, no unverified latency figures.

---

## 4. Verified Content Inventory for v2 (`data/product-stage.ts`)

All entries below are sourced directly from `data/products.ts` (`sourceUrl: CONTENT_SOURCES.sapPartnerProfile`, `verifiedAt: 2026-11-13`).

### Architecture Layers (for “Open it up” 3-layer separation)
- **SAPBlox** (from `keyPillars`):
  1. `Master Record Transparency` — Validate customer, vendor, asset, and material master records against external verified registries during enterprise onboarding.
  2. `Manufacturing & Supply Chain Traceability` — Track component serial numbers, batch lot numbers, and quality control certifications through multi-tier supply networks.
  3. `Plug & Play SAP BTP Connector` — Pre-built ABAP and BTP integration wrappers, validation rule engine, executive ledger dashboard, and HSM/cryptographic signing.
- **ChatInk** (from `keyPillars`):
  1. `Instant Two-Way Messaging` — Direct SMS and chat conversations between recruiters and candidates without leaving the SAP SuccessFactors workspace.
  2. `BTP Native Architecture` — Cloud-native extension on SAP BTP with RESTful bi-directional APIs, OAuth 2.0, and role-based phone number masking.
  3. `Automated Lifecycle Workflows` — Status-driven trigger workflows, multi-channel fallbacks, pre-boarding checklist reminders, and survey collection.

### Sample Tasks (for “Run a task” — labeled “Illustrative walkthrough”)
- **SAPBlox** (derived from `keyPillars` + `architecturePoints`):
  1. *Verify vendor bank account modification*: Master record change event in SAP S/4HANA -> SAPBlox BTP service captures transaction -> Cryptographic hash & smart contract validation -> Ledger receipt committed -> SAP S/4HANA status updated to Authorized.
  2. *Trace component batch certification*: Batch lot / serial number recorded -> Inspection certificate hashed -> Multi-tier supply ledger entry committed -> Recall scope available across assemblies.
- **ChatInk** (derived from `keyPillars` + `architecturePoints`):
  1. *Confirm candidate interview via SMS*: Candidate shortlisted in SuccessFactors -> BTP event mesh triggers ChatInk prompt -> Carrier gateway delivers SMS -> Candidate replies via standard SMS -> Interview status & chat history logged in SuccessFactors.
  2. *Trigger pre-boarding document checklist*: Onboarding 2.0 status event -> Automated reminder workflow -> Multi-channel fallback if needed -> Candidate completion logged.

### Deployment & Platform Options (for “Fit your SAP”)
- **SAPBlox** (multiple verified options -> interactive connection redraw):
  - ERP options (`technicalSpecs`): `SAP S/4HANA Cloud`, `SAP S/4HANA On-Premise`, `SAP ECC 6.0`
  - Ledger options (`technicalSpecs`): `Hyperledger Fabric`, `Enterprise Ethereum`, `Corda`
  - Integration layer: `SAP BTP Integration Suite & Side-by-Side Extension`
- **ChatInk** (single verified stack -> clear diagram with no toggle):
  - Platform (`technicalSpecs`): `SAP BTP Cloud Foundry & Kyma` connecting to `SAP SuccessFactors Recruiting Management (RCM), Onboarding 2.0`

### Existing Enquiry Route (for “Start”)
- `/contact-us?mode=consultation&solution=<ProductName>` and `/api/consultation` / `/api/contact` already exist and can accept pre-filled product and chosen task context.

---

## 5. Missing or Omitted Data

1. **Product-specific testimonials:** `data/testimonials.ts` has no verified testimonial specifically for `ChatInk` or `SAPBlox`. The Pull-Quote section in Proof must remain **omitted** for both products.
2. **Latency metrics:** `ChatInk`’s `Latency: < 2.4 seconds average message delivery` in `data/products.ts` is flagged by `AGENTS.md` as unverified and must remain **omitted** from the specs table and walkthroughs.
3. **Live runtime timings / accuracy / customer data:** Must never be simulated in “Run a task” (strictly label as `Illustrative walkthrough` with plain descriptive steps).
