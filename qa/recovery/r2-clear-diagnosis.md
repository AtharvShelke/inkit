# R2 shared canvas clear diagnosis

## Runtime observation before the fix

- Reproduced at 1440×900 with `SCREENSHOT=1` on the local development server. The page shows the fingerprint core rendered nearly black; orbiting content is clipped at the `#hero-visual` boundary. Evidence capture: `qa/screens/R2/r2-before.png`.
- The only mounted canvas is the shared canvas. Its live WebGL context attributes were `alpha: true`, `antialias: true`, `premultipliedAlpha: true`, and `preserveDrawingBuffer: false` (also `depth: true`, `stencil: false`). Thus the active shared renderer does not request a preserved drawing buffer.
- The legacy `components/three/HeroCanvas3D.tsx` contains `preserveDrawingBuffer: true`, but is not the canvas mounted on this page. The mounted shared `SceneCanvas` does not specify it.
- The visible view rect was `#hero-visual` at x=834.7, y=207.3, 461.3×461.3 CSS pixels. Scene visibility reports `hero` visible.
- Attempted `gl.readPixels` samples after 2s and 5s both returned zero non-transparent samples inside and outside. Because the context has `preserveDrawingBuffer: false`, post-presentation reads do not provide reliable evidence of prior presented frames in this browser. This sampling attempt did **not** prove growth of outside-view pixels; the screenshot confirms clipped content and the black core, but frame accumulation remains unproven by pixel counts.
- The page was resized manually by the browser harness; no before/after pixel measurement was available, so whether resize wipes the smear is **not established**.
- The runtime renderer object is not exposed on the canvas or through the current debug hook. Source inspection below establishes its clear settings; direct runtime reads of `autoClear`, clear color/alpha, and tone mapping were not available before adding instrumentation.

## Installed R3F and Drei behavior

Installed packages: `@react-three/fiber` 9.8.2 and `@react-three/drei` 10.7.9.

- `node_modules/@react-three/fiber/dist/events-e51d7528.esm.js`: subscribers are sorted by ascending priority (`subscribers.sort((a, b) => a.priority - b.priority)`); positive render priorities increment the manual-render count. The default `useFrame` priority is 0. In the render loop, subscribers run before the automatic root `gl.render`; that automatic render is skipped when a positive priority subscriber takes over.
- `node_modules/@react-three/drei/web/View.js`: `View.Port` is only the tunnel output. Each `View`'s `Container` subscribes with its `index` (default 1), updates camera aspect, disables `gl.autoClear`, sets viewport/scissor and scissor test, renders its view scene, then disables scissor test and restores the previous `autoClear`. It does not restore the full viewport. This positive priority takes over the root render loop; each visible view explicitly renders once per frame.
- Drei's `clear()` gets the renderer's existing clear color and alpha and invokes `gl.clear(true, true)`; it does not set transparent alpha. The view's layout cleanup uses a scissored clear when a view becomes hidden or unmounts. A newly created portalled `THREE.Scene` has a null background unless a child sets one.
- Consequence: setting transparent clear color and alpha once at the root is insufficient if a View's scissored clear uses inherited opaque alpha. The shared canvas needs a full-frame transparent clear before the view callbacks, and the view region must be cleared transparently before drawing.

## Installed project source findings

- `components/three/SceneCanvas.tsx`: active renderer sets `alpha: true`, but has no explicit `premultipliedAlpha`, `preserveDrawingBuffer`, clear color, or tone mapping. The canvas frameloop is driven by the aggregate view visibility store (`always` while visible, `never` otherwise).
- `components/three/HeroCanvas3D.tsx`: legacy standalone renderer sets `preserveDrawingBuffer: true`; current hero is mounted through `HeroOrbit` and the shared `View.Port`, not this legacy Canvas.
- Existing frame callbacks: `HeroScene.tsx` (dust and scene camera), `FingerprintCore.tsx` (core rotation), `SatellitesOrbits.tsx` (satellites/trails), `ArchitectureHub.tsx` (three callbacks), and `CtaConvergence.tsx` (two callbacks). All use the default priority 0; Drei views use positive indices (hero index to be verified in its JSX; other views default 1). No project `useFrame` callback directly calls `gl.render`, `gl.clear`, `setScissor`, or `setScissorTest`.

## Clear-state diagnosis

The core issue is confirmed in Drei's installed implementation: per-view rendering disables automatic clears, then the per-view clear retains the renderer's previous clear alpha. No shared full-canvas clear runs before the positive-priority View render callbacks. As scrolling changes view rectangles, this lifecycle permits old canvas pixels outside the newly rendered rectangle to persist. It also permits an opaque scissored clear when the renderer's clear alpha is opaque. The current capture shows the visible black core; the exact alpha state and stale-pixel growth still need direct in-frame instrumentation and post-fix pixel gates.

## Resize observation

Not established. The drawing buffer is resized by the browser when the canvas backing dimensions change, which is expected to reset its contents, but no controlled before/after pixel count was obtained in this diagnostic run.
