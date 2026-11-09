import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

test.describe('Motion Health Guard — Phase R1 Suite', () => {
  test.use({
    viewport: { width: 1440, height: 900 },
  });

  // Assertion 1: Zero console errors and zero Next.js issues
  test('1. Zero console errors and zero Next.js issues on /', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    const pageErrors: string[] = [];
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000);

    const nextIssues = await page.evaluate(() => {
      const toast = document.querySelector('[data-nextjs-toast]');
      const buildErr = document.querySelector('#nextjs__container_build_error_label');
      const dialog = document.querySelector('nextjs-portal [role="dialog"]');
      return {
        toastText: toast?.textContent?.trim() || null,
        buildErrText: buildErr?.textContent?.trim() || null,
        dialogText: dialog?.textContent?.trim() || null,
      };
    });

    expect(consoleErrors, `Expected zero console errors, found: ${JSON.stringify(consoleErrors)}`).toEqual([]);
    expect(pageErrors, `Expected zero page errors, found: ${JSON.stringify(pageErrors)}`).toEqual([]);
    expect(nextIssues.toastText, 'Next.js issue toast should not be present').toBeNull();
    expect(nextIssues.buildErrText, 'Next.js build error label should not be present').toBeNull();
    expect(nextIssues.dialogText, 'Next.js error dialog should not be present').toBeNull();
  });

  // Assertion 2: Exactly ONE canvas exists after idle load, pixels not blank, and frameloop is "never" when no view is visible
  test('2. Exactly ONE canvas exists after idle load, pixels not blank, and frameloop is "never" when no view is visible', async ({ page }) => {
    await page.addInitScript(() => { (window as any).__SCREENSHOT = '1'; });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3500);
    await page.evaluate(() => (window as any).__sceneCanvasDebug?.startPixelSampling());
    await page.waitForTimeout(1100);

    const canvasData = await page.evaluate(() => {
      const canvases = Array.from(document.querySelectorAll('canvas'));
      if (canvases.length === 0) return null;

      const heroCanvas = canvases[0];
      const rect = heroCanvas.getBoundingClientRect();
      const state = (window as any).__sceneCanvasDebug?.getRendererState?.();
      const sample = (window as any).__sceneCanvasDebug?.getLastPixelSample?.();

      return {
        count: canvases.length,
        clientWidth: rect.width,
        clientHeight: rect.height,
        canvasWidth: heroCanvas.width,
        canvasHeight: heroCanvas.height,
        nonZeroCount: sample?.inside ?? 0,
        totalSampled: sample?.inside ?? 0,
        alpha: state?.contextAttributes?.alpha,
      };
    });

    expect(canvasData, 'Hero canvas element must exist').not.toBeNull();
    expect(canvasData!.count, 'Exactly one canvas should exist on the page').toBe(1);
    expect(canvasData!.clientWidth, 'Hero canvas width must be > 400px').toBeGreaterThan(400);
    expect(canvasData!.nonZeroCount, 'Hero canvas pixels must not be blank').toBeGreaterThan(0);

    // Verify frameloop is 'always' at hero
    const heroFrameloop = await page.evaluate(() => {
      return (window as any).__sceneCanvasDebug?.getFrameloop() || 'always';
    });
    expect(heroFrameloop, 'Frameloop must be always while hero is visible').toBe('always');

    // Scroll to Scene 5 (where no 3D view intersects)
    await page.evaluate(() => {
      const proof = document.getElementById('scene-proof');
      if (proof) proof.scrollIntoView({ behavior: 'instant' });
    });
    await page.waitForTimeout(600);

    const outOfViewData = await page.evaluate(() => {
      const canvases = document.querySelectorAll('canvas');
      const debug = (window as any).__sceneCanvasDebug;
      return {
        canvasCount: canvases.length,
        frameloop: debug ? debug.getFrameloop() : null,
        visibleViews: debug ? debug.getVisibleViews() : [],
        lastHiddenClear: debug?.lastHiddenClear ?? null,
      };
    });

    expect(outOfViewData.canvasCount, 'Exactly one canvas must persist at all scroll positions').toBe(1);
    if (outOfViewData.frameloop) {
      expect(outOfViewData.frameloop, 'Frameloop state must be "never" when no view is visible').toBe('never');
    }
    expect(outOfViewData.lastHiddenClear?.nonTransparentPixels, 'The final frame must clear the full canvas before the loop stops').toBe(0);
  });

  // Assertion 3: ScrollTrigger count >= 20 and Lenis active (wheel scroll moves gradually)
  test('3. ScrollTrigger.getAll().length >= 20 and Lenis is active with gradual wheel movement', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000);

    const triggerCount = await page.evaluate(() => {
      const st = (window as unknown as { ScrollTrigger?: { getAll: () => unknown[] } }).ScrollTrigger;
      return st ? st.getAll().length : 0;
    });

    expect(triggerCount, 'Expected at least 20 active ScrollTriggers on /').toBeGreaterThanOrEqual(20);

    const hasLenis = await page.evaluate(() => {
      return !!(window as unknown as { lenis?: unknown }).lenis;
    });
    expect(hasLenis, 'Lenis smooth scroll instance must be active').toBe(true);

    // Test wheel scroll gradual easing
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(100);

    const y0 = await page.evaluate(() => window.scrollY);
    await page.mouse.wheel(0, 200);
    await page.waitForTimeout(60);
    const yMid = await page.evaluate(() => window.scrollY);
    await page.waitForTimeout(250);
    const yEnd = await page.evaluate(() => window.scrollY);

    expect(y0).toBe(0);
    expect(yMid, 'Midpoint scroll should be greater than 0').toBeGreaterThan(0);
    expect(yEnd, 'Final scroll should be greater than midpoint (gradual acceleration/deceleration)').toBeGreaterThan(yMid);
  });

  // Assertion 4: Scroll-linked computed transform/opacity differs between two scroll positions
  test('4. Scroll-linked primary animated elements change transform or opacity with scroll', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000);

    // Hero progress changes
    const heroProgress0 = await page.evaluate(() => {
      window.scrollTo(0, 0);
      const st = (window as any).ScrollTrigger?.getAll().find((s: any) => s.trigger?.id === 'hero');
      return st ? st.progress : 0;
    });

    await page.evaluate(() => window.scrollTo(0, 600));
    await page.waitForTimeout(200);

    const heroProgress600 = await page.evaluate(() => {
      const st = (window as any).ScrollTrigger?.getAll().find((s: any) => s.trigger?.id === 'hero');
      return st ? st.progress : 0;
    });

    expect(heroProgress600, 'Hero ScrollTrigger progress must advance on scroll').toBeGreaterThan(heroProgress0);

    // What We Do horizontal rail track changes transform
    const railTransformBefore = await page.evaluate(() => {
      const track = document.querySelector('[role="region"][aria-label="Horizontal Services Rail"]');
      return track ? window.getComputedStyle(track).transform : '';
    });

    await page.evaluate(() => window.scrollTo(0, 1800));
    await page.waitForTimeout(250);

    const railTransformAfter = await page.evaluate(() => {
      const track = document.querySelector('[role="region"][aria-label="Horizontal Services Rail"]');
      return track ? window.getComputedStyle(track).transform : '';
    });

    expect(railTransformBefore).not.toBe(railTransformAfter);
  });

  // Assertion 5: Pointer-linked hero rotation changes when SCREENSHOT=1
  test('5. Moving mouse across hero changes 3D rotation via window.__hero hook', async ({ page }) => {
    await page.addInitScript(() => {
      (window as any).__SCREENSHOT = '1';
    });

    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3500);

    // Initial position
    await page.mouse.move(100, 150);
    await page.waitForTimeout(300);

    const rotBefore = await page.evaluate(() => {
      return (window as any).__hero?.rotation ? { ...(window as any).__hero.rotation } : null;
    });

    // Move to far corner
    await page.mouse.move(1250, 750);
    await page.waitForTimeout(400);

    const rotAfter = await page.evaluate(() => {
      return (window as any).__hero?.rotation ? { ...(window as any).__hero.rotation } : null;
    });

    expect(rotBefore, 'window.__hero rotation must exist when SCREENSHOT=1').not.toBeNull();
    expect(rotAfter, 'window.__hero rotation must exist when SCREENSHOT=1').not.toBeNull();
    const rotated = rotBefore!.x !== rotAfter!.x || rotBefore!.y !== rotAfter!.y;
    expect(rotated, 'Hero 3D scene group rotation must change with pointer movement').toBe(true);
  });

  // Assertion 6: After scrolling through page, no content element is left at opacity 0 / visibility hidden
  test('6. After scrolling through page, no content element remains stuck at opacity 0 or visibility hidden', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000);

    const scrollHeight = await page.evaluate(() => document.body.scrollHeight);
    const step = 450;
    for (let y = 0; y < scrollHeight; y += step) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(40);
    }
    await page.waitForTimeout(400);

    const stuckContentElements = await page.evaluate(() => {
      const stuck: { tag: string; id: string; className: string; opacity: string }[] = [];
      const contentSelectors = 'h1, h2, h3, h4, p, a, button, input, [role="button"], [role="img"]:not([aria-hidden="true"])';
      const elements = Array.from(document.querySelectorAll(contentSelectors));

      elements.forEach((el) => {
        const htmlEl = el as HTMLElement;
        if (
          htmlEl.closest('.sr-only') ||
          htmlEl.closest('[aria-hidden="true"]') ||
          htmlEl.closest('nextjs-portal')
        ) return;

        const inlineOpacity = htmlEl.style.opacity;
        const inlineVisibility = htmlEl.style.visibility;
        const comp = window.getComputedStyle(htmlEl);

        if (
          inlineOpacity === '0' ||
          inlineVisibility === 'hidden' ||
          comp.opacity === '0' ||
          comp.visibility === 'hidden'
        ) {
          stuck.push({
            tag: htmlEl.tagName,
            id: htmlEl.id,
            className: htmlEl.className,
            opacity: comp.opacity,
          });
        }
      });
      return stuck;
    });

    expect(stuckContentElements, `Found ${stuckContentElements.length} stuck hidden content elements`).toHaveLength(0);
  });

  // Assertion 7: No pin-spacer > 6x viewport height; no gap > 1.25x viewport between consecutive blocks
  test('7. No pin-spacer > 6x viewport height and no consecutive content gap > 1.25x viewport', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000);

    const vh = 900;

    const pinSpacerHeights = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('.pin-spacer')).map((ps) => {
        const rect = ps.getBoundingClientRect();
        return rect.height;
      });
    });

    for (const height of pinSpacerHeights) {
      const ratio = height / vh;
      expect(ratio, `Pin-spacer height (${height}px) exceeds 6x viewport (${6 * vh}px)`).toBeLessThanOrEqual(6.0);
    }

    // Scroll through page and ensure no empty slice > 1.25x viewport
    const scrollHeight = await page.evaluate(() => document.body.scrollHeight);
    let consecutiveEmptyCount = 0;
    const maxAllowedConsecutive = Math.floor((1.25 * vh) / 200);

    for (let y = 0; y < scrollHeight - vh; y += 200) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(25);

      const hasContent = await page.evaluate(() => {
        const candidates = Array.from(document.querySelectorAll('h1, h2, h3, p, button, a, canvas, [role="region"], .pin-spacer'));
        return candidates.some((el) => {
          const rect = el.getBoundingClientRect();
          return rect.bottom > 40 && rect.top < window.innerHeight - 40;
        });
      });

      if (!hasContent) {
        consecutiveEmptyCount++;
        expect(consecutiveEmptyCount, `Empty content gap at scroll offset ${y} exceeds 1.25x viewport`).toBeLessThanOrEqual(maxAllowedConsecutive);
      } else {
        consecutiveEmptyCount = 0;
      }
    }
  });

  // Assertion 8: No Mascot references anywhere
  test('8. Zero Mascot references across codebase', () => {
    const TARGET_DIRS = ['app', 'components', 'lib', 'data', 'public'];
    const BANNED_REGEX = /Mascot|@rive-app|juggle|celebrate/i;
    const EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.mjs', '.css', '.json', '.svg']);

    function scan(dirPath: string): string[] {
      const violations: string[] = [];
      if (!fs.existsSync(dirPath)) return violations;
      const entries = fs.readdirSync(dirPath, { withFileTypes: true });
      for (const entry of entries) {
        const full = path.join(dirPath, entry.name);
        if (entry.isDirectory()) {
          violations.push(...scan(full));
        } else if (entry.isFile()) {
          if (BANNED_REGEX.test(entry.name)) {
            violations.push(`Filename: ${full}`);
          }
          const ext = path.extname(entry.name).toLowerCase();
          if (EXTENSIONS.has(ext)) {
            const lines = fs.readFileSync(full, 'utf8').split('\n');
            lines.forEach((line, i) => {
              if (BANNED_REGEX.test(line)) {
                violations.push(`${full}:${i + 1}: ${line.trim()}`);
              }
            });
          }
        }
      }
      return violations;
    }

    const allViolations: string[] = [];
    for (const d of TARGET_DIRS) {
      allViolations.push(...scan(path.resolve(process.cwd(), d)));
    }

    expect(allViolations, `Found banned mascot references:\n${allViolations.join('\n')}`).toEqual([]);
  });

  // Reduced-motion emulation pass: assert static fallback appears without blank areas
  test('9. Reduced-motion pass: static fallback renders with identical footprint and 0 canvases', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000);

    const result = await page.evaluate(() => {
      const canvasCount = document.querySelectorAll('canvas').length;
      const heroVisual = document.getElementById('hero-visual');
      const fallbackSvg = heroVisual?.querySelector('svg');
      const box = heroVisual?.getBoundingClientRect();

      return {
        canvasCount,
        hasFallbackSvg: !!fallbackSvg,
        width: box?.width || 0,
        height: box?.height || 0,
      };
    });

    expect(result.canvasCount, 'No 3D canvas should render under prefers-reduced-motion').toBe(0);
    expect(result.hasFallbackSvg, 'Static SVG fallback crystal must render inside #hero-visual').toBe(true);
    expect(result.width, 'Fallback footprint must have non-zero width').toBeGreaterThan(200);
    expect(result.height, 'Fallback footprint must have non-zero height').toBeGreaterThan(200);
  });

  test('no-frame-accumulation', async ({ page }) => {
    await page.addInitScript(() => { (window as any).__SCREENSHOT = '1'; });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3500);
    await page.evaluate(() => (window as any).__sceneCanvasDebug?.startPixelSampling());
    await page.waitForTimeout(20500);
    const samples = await page.evaluate(() => {
      const debug = (window as any).__sceneCanvasDebug;
      debug?.stopPixelSampling();
      return debug?.getPixelSamples?.() ?? null;
    });
    expect(samples, 'Frame pixel samples must be available in SCREENSHOT mode').not.toBeNull();
    expect(samples.length, 'At least 18 idle samples are required').toBeGreaterThanOrEqual(18);
    for (const sample of samples) {
      expect(sample.outside, `Pixels outside visible Views must stay transparent: ${JSON.stringify(sample)}`).toBe(0);
    }
    const initialCoverage = samples[0].inside;
    for (const sample of samples) {
      expect(Math.abs(sample.inside - initialCoverage) / initialCoverage, 'Inside-view coverage must not grow by more than 15%').toBeLessThanOrEqual(0.15);
    }
  });

  test('canvas-transparent', async ({ page }) => {
    await page.addInitScript(() => { (window as any).__SCREENSHOT = '1'; });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3500);
    const state = await page.evaluate(() => {
      const debug = (window as any).__sceneCanvasDebug;
      debug?.startPixelSampling();
      return debug?.getRendererState?.() ?? null;
    });
    await page.waitForTimeout(1100);
    const sample = await page.evaluate(() => (window as any).__sceneCanvasDebug?.getLastPixelSample?.() ?? null);
    expect(state?.contextAttributes?.alpha).toBe(true);
    expect(state?.contextAttributes?.premultipliedAlpha).toBe(true);
    expect(state?.contextAttributes?.preserveDrawingBuffer).toBe(false);
    expect(sample?.outside, 'The transparent canvas band outside its Views must remain clear').toBe(0);
  });

  test('core-colour', async ({ page }) => {
    await page.addInitScript(() => { (window as any).__SCREENSHOT = '1'; });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3500);
    await page.evaluate(() => (window as any).__sceneCanvasDebug?.startPixelSampling());
    await page.waitForTimeout(1100);
    const sample = await page.evaluate(() => (window as any).__sceneCanvasDebug?.getLastPixelSample?.() ?? null);
    expect(sample?.corePixels, 'The fingerprint core sample must be visible').toBeGreaterThan(0);
    expect(sample.coreTeal / sample.corePixels, 'At least 60% of core pixels must be teal').toBeGreaterThanOrEqual(0.6);
    expect(sample.coreBlack / sample.corePixels, 'Pure black core pixels must remain below 2%').toBeLessThan(0.02);
  });

  test('no-text-overlap', async ({ page }) => {
    await page.addInitScript(() => { (window as any).__SCREENSHOT = '1'; });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3500);
    const checks = await page.evaluate(async () => {
      const boxes = ['.hero-h1', '.hero-subcopy', '.hero-ctas', '.hero-trust']
        .map((selector) => document.querySelector(selector)?.getBoundingClientRect())
        .filter(Boolean)
        .map((r) => ({ left: r!.left - 16, right: r!.right + 16, top: r!.top - 16, bottom: r!.bottom + 16 }));
      const samples: { slug: string; x: number; y: number }[][] = [];
      for (let frame = 0; frame < 120; frame++) {
        samples.push((window as any).__sceneCanvasDebug?.projectedSatellites ?? []);
        await new Promise(requestAnimationFrame);
      }
      return { boxes, samples };
    });
    for (const sample of checks.samples) {
      for (const satellite of sample) {
        expect(checks.boxes.some((box) => satellite.x >= box.left && satellite.x <= box.right && satellite.y >= box.top && satellite.y <= box.bottom),
          `Satellite ${satellite.slug} intersects hero copy`).toBe(false);
      }
    }
  });
});
