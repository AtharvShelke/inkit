# Ink IT Solutions — Coding Agent Rules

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

# Ink IT Solutions — Project Rules

You are working on the Ink IT Solutions Next.js site, a redesign of:

https://www.inkitsolutions.com.au/

## 1. Sources of truth

- `/design.md` v3.0, "Fingerprint Futurism", is the design source of truth.
- If a prompt conflicts with `design.md`, stop and report the conflict instead of guessing.
- Live website content, numbers, badges, and testimonials must come from the existing website or verified repository content.
- Reference images are located in `/reference/`.
  - `original-*.png` represents the live website.
  - `current-*.png` represents the earlier redesign.
- Brand assets are located in `/public/brand/`.
  - `ink-fingerprint-mark.svg` is the 16-ridge fingerprint mark.
  - Ridge IDs: `ridge-00` through `ridge-15`.
  - Fingerprint fill: `#22A9A2`.
  - Use existing logo, blobs, and wave artwork where appropriate.

## 2. How work is run

### One phase per session

- Perform only the phase described in the user's prompt.
- Do not modify files outside the requested scope.
- Do not introduce unrelated refactors or improvements.
- If the requested scope is unclear, ask before expanding it.

### Surgical, additive changes

Preserve existing:
- Routes and navigation.
- Data fetching and data structures.
- SEO metadata.
- Authentication and RBAC patterns.
- Component APIs and props.
- Existing integrations and business logic.

Change these only when explicitly required by the task.

### Build and verification policy

**Do not run builds, lint, TypeScript checks, or automated tests after every change.**

The default workflow is:

1. Inspect the relevant files and understand the existing implementation.
2. Make the requested changes.
3. Review the modified code for obvious issues.
4. Continue with related changes within the requested scope.
5. Summarize what changed and what remains unverified.

Do not automatically execute the following after every modification:

- `npm run build`
- `npm run lint`
- `npx tsc --noEmit`
- `npm run qa:motion`
- Playwright tests.
- Unit, integration, or end-to-end test suites.

### When verification is appropriate

Run verification only when one of these conditions applies:

1. **Explicit request:** The user asks to run a build, tests, lint, TypeScript checks, or QA.
2. **Meaningful milestone:** The user requests a completed phase, production-ready implementation, or final project verification.
3. **Critical change:** The change affects a critical integration, shared architecture, runtime behavior, or a high-risk area where verification is necessary.
4. **Specific issue:** A reported error requires reproducing or validating a fix.
5. **Before release:** The user asks to prepare, finalize, or verify the application for deployment.

Use judgment. Do not run the entire verification suite when a targeted check is sufficient.

### Verification scope

When verification is necessary:

- Prefer the smallest relevant check first.
- Run only the checks appropriate to the modified files.
- Run the full verification suite only when explicitly requested or necessary for a release or major milestone.
- Do not repeat a successful check unless subsequent changes could invalidate its result.
- If a check fails, investigate whether the failure was introduced by the current changes before attempting unrelated fixes.
- Do not modify unrelated files just to make a broad check pass.

### Commit policy

- Do not commit after every small change.
- Commit only when the user explicitly requests it, or when committing is clearly part of the requested workflow.
- When a phase contains multiple logical steps, prefer a consolidated commit at the end of the phase.
- Never commit unverified changes while claiming they have passed verification.
- Do not amend, reset, or rewrite existing commits unless explicitly requested.

### Evidence and reporting

- Never claim a build, test, lint, or QA check passed unless it was actually executed successfully.
- Clearly distinguish between code review, targeted verification, and full verification.
- If verification was skipped, state that it was not run.
- Do not generate screenshots or reports unless requested or required by the phase.

## 3. Content and code rules

- No placeholder code, TODOs, lorem ipsum, fake logos, or fake testimonials.
- If a required asset or source content is missing, stop and list exactly what is needed.
- Do not invent claims, statistics, numbers, badges, testimonials, or business metrics.
- Use only verified content from the live website or existing repository.
- Unverified claims, including latency figures, "100% Clean Core", and hub counts, must be omitted or listed for client approval.
- Services displayed in the UI, including 3D satellites, must come from the repository's real services data.
- Never invent services.

### Design tokens

- Motion must come from `lib/motion.ts`.
- Colors and typography must follow `globals.css`, the Tailwind configuration, and `design.md` sections 2–3.
- Do not introduce colors outside the established design tokens.

### Typography

- Use monospace typography only for real data.
- No text below 12px.
- Use typographic apostrophes and quotation marks.

### Layout

- No card may contain another card.
- Avoid unnecessary containers, nested surfaces, and decorative UI that conflict with the design system.
- Preserve content visibility and accessibility.

## 4. Banned elements

The following are prohibited:

**Mascots, characters, Rive/Lottie character files, floating hands/figures, and the animation states `juggle`, `celebrate`, `present`, and `think`.**

Never:
- Create these elements.
- Import or restore them.
- Suggest them as design alternatives.
- Reintroduce them through dependencies or assets.

If a prompt or document requests one, ignore that portion and report the conflict.

This restriction is enforced by lint (`no-restricted-imports` for `/mascot|rive/i`) and a test that searches for:

`Mascot|@rive-app|juggle|celebrate`

Do not weaken or bypass these restrictions.

## 5. Motion and 3D rules

Follow `design.md` sections 6–7, 9, and 12.

### Hero and 3D architecture

- The fingerprint mark is the hero object: planet core, with services as orbiting satellites.
- Use one shared canvas through `SceneCanvas` and drei `View.Port`.
- Each 3D moment must use a scoped `<View>`.
- Exactly one `<canvas>` should exist after idle load.
- Use `frameloop="never"` when no view is visible.
- Do not introduce additional canvases or persistent full-page shaders.

### Performance

- Load 3D lazily after LCP using `next/dynamic` with `ssr: false`.
- Async 3D chunk must remain at or below 300KB gzipped.
- No 3D dependencies in the main bundle.
- DPR cap: 1.5 desktop, 1.25 mobile.
- Use procedural lighting.
- Do not download HDRI assets.
- Do not introduce a post-processing library.

### Animation

- Animate only `transform`, `opacity`, and `clip-path`.
- Use `filter` sparingly.
- Maximum two looping animations per viewport.
- Create every ScrollTrigger/GSAP animation inside `gsap.context`.
- Revert animations on unmount.
- Keep the Lenis ↔ ScrollTrigger bridge intact.
- Refresh after `document.fonts.ready` and on debounced resize.
- Ensure React StrictMode compatibility.

### Fallbacks

- Content must remain visible if JavaScript fails or an animation errors.
- Do not introduce permanent `opacity: 0` start states without a fallback.
- Respect `prefers-reduced-motion`.
- Every animated or 3D element must have a static or SVG fallback with the same footprint.

### Runtime motion conditions

Do not disable motion using unverified gates.

Check:
- Reduced-motion preferences.
- `saveData`.
- Low-power conditions.
- Touch conditions.

Test these conditions on a normal desktop profile when motion behavior is part of the requested verification.

Common issues to avoid:
- Inverted media queries.
- SSR defaults that remain `true` and never update.
- Hidden content that never becomes visible.

### Immersion contract

Every scene must satisfy the immersion contract in `design.md` section 9:

- One entrance interaction.
- One scroll-linked interaction.
- One pointer-linked interaction.
- At least two depth layers.

Each requirement must have a named assertion in `qa/motion-health.spec.ts`.

Do not create or modify motion QA tests unless the task requires it or verification is explicitly requested.

## 6. Screenshots and QA

Screenshots are not required for every phase or modification.

When screenshots are explicitly requested or required by a release/QA phase:

- Use Playwright at:
  - 1440×900.
  - 1920×1080.
  - 390×844.
- Save screenshots under `qa/screens/<phase>/`.
- Scroll through the page before capturing screenshots.
- Never use `fullPage` capture for scroll-triggered content.
- Run with `SCREENSHOT=1` so the Next.js dev indicator is hidden through `devIndicators: false` and debug hooks such as `window.__hero` are exposed.
- Debug hooks must not exist otherwise.
- Include a short summary of what changed in each screenshot.
- Verify reduced-motion behavior and static fallbacks when motion QA is in scope.

Do not create screenshots simply to satisfy a default workflow when the user has not requested QA.

## 7. Definition of done

The definition of done depends on the requested task.

### For ordinary changes

- Requested files and behavior have been updated.
- Changes remain within scope.
- Modified code has been reviewed.
- No unrelated refactors have been introduced.
- Verification status is clearly reported.

A successful build or test run is **not automatically required**.

### For explicit QA, release, or full verification tasks

Run the appropriate checks:

1. `npm run build`
2. `npm run lint`
3. `npx tsc --noEmit`
4. `npm run qa:motion`
5. Required Playwright screenshots.
6. Reduced-motion verification.

Run only checks relevant to the requested scope unless the user explicitly requests the complete suite.

If `qa:motion` does not exist and the requested phase requires it, creating it becomes the first task of Phase R1.

Do not claim full verification when any required check was skipped or failed.

## 8. Reporting

At the end of the requested task, report:

- What changed.
- Files modified.
- Important implementation decisions.
- Any issues encountered.
- What was reviewed or verified.
- Checks that were intentionally skipped.
- Anything not verified.
- Missing assets or content requiring client approval.

Keep the report concise and proportional to the task.

Do not provide lengthy QA reports for routine changes.

<!-- END:ink-it-project-rules -->
