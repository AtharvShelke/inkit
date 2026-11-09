<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

<!-- BEGIN:ink-it-project-rules -->

# Ink IT Solutions: project rules for coding agents

You are working on the Ink IT Solutions Next.js site (redesign of https://www.inkitsolutions.com.au/).

## Sources of truth
- **`/design.md` v3.0 ("Fingerprint Futurism")** is the design source of truth. If a prompt conflicts with it, stop and report the conflict instead of guessing.
- Live site for content, numbers, badges and testimonials: https://www.inkitsolutions.com.au/
- Reference images: `/reference/` (`original-*.png` = live site, `current-*.png` = earlier broken redesign).
- Brand assets: `/public/brand/` (`ink-fingerprint-mark.svg` = the 16-ridge fingerprint mark, ridge ids `ridge-00`…`ridge-15`, fill `#22A9A2`; logo; blobs; wave art).

## How work is run
- **One phase per session.** Do ONLY the phase described in the prompt. Do not touch files outside its scope.
- **Surgical, additive changes.** Preserve existing routes, data, SEO metadata, auth/RBAC patterns and component APIs unless the phase says otherwise.
- **Commit after each step** of a phase, so regressions can be bisected.
- **Evidence-gated.** Never claim "done" without the evidence the phase asks for (screenshots, test output, measurements, logs).

## Content and code rules
- No placeholder code, no TODOs, no lorem ipsum, no fake logos or testimonials. If an asset is missing, STOP and list exactly what you need.
- Do not invent claims or numbers. Use only content from the live site or existing repo content. Unverified claims (for example latency figures, "100% Clean Core", hub counts) must be omitted or listed for client approval.
- Services shown in the UI (including 3D satellites) come from the repo's real services data; never invent services.
- Tokens: motion from `lib/motion.ts`; colour and type from `globals.css` / Tailwind config per design.md §2–3. No colours outside the tokens.
- Typography: mono only for real data, no text under 12px, typographic apostrophes and quotes.
- No card may contain another card.
- Respect `prefers-reduced-motion` everywhere motion is added; every animated or 3D element needs a static or SVG fallback with the same footprint.

## BANNED
**Mascots, characters, Rive/Lottie character files, floating hands/figures, and the animation states "juggle / celebrate / present / think".** Never create, import, restore or suggest them. If a prompt or doc mentions one, ignore that part and report it. This is enforced by lint (`no-restricted-imports` for `/mascot|rive/i`) and a test that greps for `Mascot|@rive-app|juggle|celebrate`.

## Motion and 3D rules (see design.md §6–7, §9, §12)
- The fingerprint mark is the hero object: planet core, services as orbiting satellites.
- **One shared canvas** (`SceneCanvas` with drei `View.Port`); each 3D moment is a scoped `<View>`. Exactly one `<canvas>` after idle load; frameloop `"never"` when no view is visible. No other canvases, no persistent full-page shader.
- 3D loads lazily after LCP (`next/dynamic`, `ssr: false`); async 3D chunk ≤ 300KB gz; nothing 3D in the main bundle; DPR cap 1.5 (1.25 mobile); procedural lighting only (no HDRI downloads); no post-processing library.
- Animate only `transform`, `opacity`, `clip-path` (and sparingly `filter`). Max 2 looping animations per viewport.
- Create every ScrollTrigger/GSAP animation inside `gsap.context` and revert on unmount (React StrictMode safe). Keep the Lenis ↔ ScrollTrigger bridge intact; refresh after `document.fonts.ready` and on debounced resize.
- Content must stay visible if JS fails or an animation errors (no permanent `opacity:0` start states without a fallback).
- Every scene must satisfy the **immersion contract** (design.md §9): one entrance, one scroll-linked, one pointer-linked interaction, and at least two depth layers, each with a named assertion in `qa/motion-health.spec.ts`.
- Do not disable motion with unverified gates. Check reduced-motion, `saveData`, low-power and touch conditions at runtime on a normal desktop profile (common bugs: inverted media query, SSR default `true` never updated).

## Definition of done for EVERY phase
1. `npm run build`, `npm run lint` and `npx tsc --noEmit` pass; fix everything you introduced.
2. **`npm run qa:motion` is green** (zero console errors and Next.js issues; hero 3D renders non-blank; ScrollTriggers alive; Lenis active; scroll-linked and pointer-linked checks pass; no stuck hidden elements; no oversized pin-spacers or blank gaps; exactly one canvas; no mascot references). Until `qa:motion` exists, creating it is the first task of Phase R1.
3. Playwright screenshots at 1440×900, 1920×1080 and 390×844 saved to `/qa/screens/<phase>/`, with a short summary of what changed per screenshot.
4. A reduced-motion pass shows the static fallbacks with no blank areas.

## Screenshots
- Take screenshots by **scrolling through the page**, never with `fullPage` capture (it misses scroll-triggered content and shows false blank areas).
- Run with `SCREENSHOT=1` so the Next.js dev indicator is hidden (`devIndicators: false`) and debug hooks (`window.__hero`) are exposed. These hooks must not exist otherwise.

## Reporting
- At the end of a phase, report: what changed (files), evidence (test output, numbers, screenshot index), anything not verified, and any content that needs client approval.

<!-- END:ink-it-project-rules -->