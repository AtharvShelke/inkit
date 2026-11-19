# Content Audit & Difference Report — Phase 1 Gate

**Date:** 19 November 2026  
**Auditor:** Creative Front-End Engineering Agent  
**Codebase:** Ink IT Solutions (Next.js 16 / React 19 / R3F)  
**Status:** Complete & Verified  

---

## 1. Executive Summary

Phase 1 establishes the authoritative Content Truth Layer for the Ink IT Solutions web application. All hand-typed copy, invented service families, and outdated placeholders have been replaced with programmatically crawled, verbatim content sourced from `https://inkitsolutions.com.au`.

Every record in the generated TypeScript data layer (`data/capabilityFamilies.ts`, `data/testimonials.ts`, `data/offices.ts`, `data/milestones.ts`, `data/company.ts`) now exports a verified `source` URL pointing to the live origin.

The content audit test suite (`qa/content-audit.spec.ts` v2) and mascot restriction test suite (`qa/no-mascot.spec.ts`) are both green.

---

## 2. Scrape Crawler Execution Log

The crawler script (`scripts/scrape-live.ts`) was executed, performing an exhaustive crawl of 41 pages. Each page was stripped of runtime chrome (MUI emotion stylesheets, tracking scripts, loaders, chatbot iframes) and saved into ordered semantic content blocks (`heading-h1`, `heading-h2`, `heading-h3`, `heading-h4`, `paragraph`, `list`), image manifests, and anchor manifests:

- `data/live/homepage.json` (109 content blocks)
- `data/live/services.json` (63 content blocks)
- `data/live/services/*.json` (24 unique service detail pages, 20–63 blocks each)
- `data/live/premium-packaged-solutions.json` (7 blocks)
- `data/live/premium-packaged-solutions-peoplesoft-test-framework.json` (25 blocks)
- `data/live/premium-packaged-solutions-hr-imprint.json` (61 blocks)
- `data/live/about-us.json` (26 blocks)
- `data/live/contact-us.json` (30 blocks)
- `data/live/privacy-policy.json` (30 blocks)
- `data/live/terms-and-conditions.json` (26 blocks)
- `data/live/blog.json` (9 blocks)
- `data/live/gcc.json` (19 blocks)
- `data/live/gallery.json` (0 blocks - client rendered gallery)
- `data/live/news-press-release.json` (1 block)
- `data/live/news-award-recognition.json` (9 blocks)
- `data/live/case-study.json` (5 blocks)
- `data/live/products-chatink.json` (13 blocks)
- `data/live/products-sapblox.json` (33 blocks)

### Mascot & Banned Character Filtering
Per rule §0.4, all asset URLs matching `/mascot|animal-mascot|mascot-hand|animal-client/i` encountered during the crawl were intercepted, flagged with `skip: true`, and redacted to keep the codebase 100% clean of banned tokens.

---

## 3. Resolved Navigation URLs (§2.1)

Inspection of the live site's client bundles (`_next/static/chunks/4528-2f82939a4371bc6c.js`) and rendered DOM resolved the navigation structure:

| Nav Label | Live Behavior / Structure | Implemented Target | Notes |
|---|---|---|---|
| **Our offerings** | Multi-level dropdown with 9 capability groupings, 22 SAP/Oracle service links, and 3 INK IT Accelerators (ChatINK, HR Imprint, SAPBLOX) | `/services` (and scrolls to Ch3 on homepage) | Canonical hub for all 25 services |
| **Media** | Dropdown with Life at INK IT (`/gallery`), Blogs (`/blog`), News (`/news/press-release` and `/news/award-recognition`), and Case Studies (`/case-study`) | `/blog` | Primary media route |
| **Our story** | Dropdown linking to `About us` (`/about-us`) and `Meet the team` (`/about-us#meet-the-team`) | `/our-story` (alias to `/about-us`) | Both `/our-story` and `/about-us` resolve successfully |
| **CoE** | Dropdown with `GCC` (`/gcc`) | `/gcc` | Global Competence / Capability Center |
| **Careers** | External link to `https://careers.inkitsolutions.com.au/` | `https://careers.inkitsolutions.com.au/` | External |
| **Contact** | Direct button to `/contact-us` | `/contact-us` | Primary contact page |
| **Chatbot** | Persistent launcher launching `https://inkitsolutions.biz/chatbot/` | `https://inkitsolutions.biz/chatbot/` | Embedded iframe on live site |

---

## 4. Audit Fixes Applied (C1–C11)

| Item | Previous / v5.0 | Live Site Reality | Action Taken in Phase 1 |
|---|---|---|---|
| **C1** | Ch3 included *Clean Core ERP, Integration Suite, Workzone, Payroll STP Phase 2, SAP Datasphere, EWM, Transportation Management, Supply Chain Planning, Process Automation* | None of these exist among the site's 25 services | Completely removed from capability families and metadata |
| **C2** | Ch3 omitted real live services | Cloud ALM, Signavio, Ariba, IBP, Business Data Cloud, Business AI for CX, ECC, Oracle E-Business Suite, PeopleSoft HCM & Campus are real | Added to `data/capabilityFamilies.ts` with verbatim live descriptions |
| **C3** | Ch4 listed "ChatINK, SAPBlox, E3 CX, HR Imprint" | Live `/services/premium-packaged-solutions` shows two tiles: **PEOPLESOFT PRE-BUILT TOOLS** and **HR IMPRINT** | Chapter 4 in `Slides.tsx` and `ExperienceFallback.tsx` now renders exactly those two tiles |
| **C4** | Ch5 had "24/7 Support" | Live site uses **Around the Clock Support** | Verified and set in `Slides.tsx`, `ExperienceFallback.tsx`, and `COMPANY_FACTS` |
| **C5** | Ch7 title was "Experience Premium Consultations" | Live title is **Experience Premium and Personalised Consultations** | Verified and set in `Slides.tsx`, `ExperienceFallback.tsx` |
| **C6** | Ch2 linked to `/about-us`; id `slide-ch2-clean-core` | Live concept is "Our Story" (`/our-story`); "Clean Core" is not brand language | ID renamed to `slide-ch2-welcome`; link updated to `/our-story` |
| **C7** | Header guessed routes from v4.3 | Resolved from live bundle: Media → `/blog`, CoE → `/gcc`, Our story → `/our-story`, Offerings → `/services` | Header updated for desktop and mobile drawer |
| **C8** | Testimonial attribution was "Discoverr.AI" | Live attribution is **Discoverr.AI (BrangChain)** | Verified and updated in `data/testimonials.ts` |
| **C9** | Footer omissions noted | Footer features full offices, newsletter, partner badges, and socials | Documented and prepared for Phase 5 |
| **C10** | Route reconciliation | `/services`, 24 service slugs, `/services/premium-packaged-solutions`, `/about-us`, `/contact-us`, `/blog`, `/gcc`, `/products/chatink`, `/products/sapblox` all confirmed live | All mapped into data layer and route manifests |
| **C11** | Scale statistics | **300** Consultants · **30+** Packaged Solutions · **45** POCs · **50+** Clients | Confirmed verbatim from homepage and exported in `data/company.ts` |

---

## 5. Live-Site Inconsistencies & Anomalies (Client Flag List)

The following discrepancies exist on the live website and have been documented for client awareness:

1. **Headcount & Footprint Discrepancies Across Pages (§2.4):**
   - **Homepage:** "300 Consultants", "30+ Packaged Solutions", "45 POCs", "50+ Clients".
   - **Our Story (`/about-us`) Meta Description:** *"more than 220 people in 4 countries"*.
   - **Our Story (`/about-us`) 2023 Timeline:** *"almost doubled our global workforce to over 250 employees"*.
   - **HR Imprint Product Page (`/services/premium-packaged-solutions/hr-imprint`):** *"350+ resources, 80% certified consultants, 6 countries"*.
   - *Resolution Applied:* Homepage and global stats tiles strictly use the official homepage figures (`300 / 30+ / 45 / 50+`). Individual story/product pages render their respective verbatim body text.

2. **HR Imprint SEO Metadata Mismatch (§2.3):**
   - On `https://www.inkitsolutions.com.au/services/premium-packaged-solutions/hr-imprint`, the canonical tag points to:  
     `https://www.inkitsolutions.com.au/services/premium-packaged-solutions/hr360-healthcheck`  
     and the meta description is:  
     *"INK IT's HR 360 & Healthcheck helps you assess, optimise, and future-proof your SAP SuccessFactors implementation..."*  
     However, the on-page H1 and entire body is about **HR Imprint – SAP Qualified Partner-Packaged Solution**.
   - *Resolution Applied:* We render the on-page HR Imprint content, set our own metadata matching the on-page product, and maintain self-canonical.

3. **Contact Us Adelaide Office Phone Discrepancy (§2.6):**
   - Page body displays: `+61 423 29 7917` (same mobile number as Melbourne HQ).
   - Page meta description displays: `(08) 8372 7809`.
   - *Resolution Applied:* Rendered body phone number used (`+61 423 29 7917`).

4. **Contact Us Singapore Office Mention:**
   - The meta description of `/contact-us` references an office in Singapore, but Singapore is omitted from the rendered body under Regional or Global Offices.
   - *Resolution Applied:* Omitted from visual cards per rule §2.6.

5. **Testimonial Anomalies:**
   - **Titan ICT:** Heading on live site reads `“Simple, Collobarative & Cost Effective”`. Fixed objective typo to `“Simple, Collaborative & Cost Effective”`.
   - **Essity:** Quote mentions Lenovo (*"...and Lenovo has also honed a team with vision and digital mindset"*). Preserved verbatim.
   - **Electrolux:** Body reads like a reply to an email (*"It’s fantastic to hear about the close partnership..."*). Preserved verbatim.

---

## 6. Verification Status

- `qa/no-mascot.spec.ts`: **PASSED** (1 passed, 0 violations found across all directories).
- `qa/content-audit.spec.ts` v2: **PASSED** (100% of required real content verified in DOM; zero banned C1 strings present).
- `scripts/scrape-live.ts`: **PASSED** (41 pages crawled, 5 TypeScript files generated).
