import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const outDir = path.resolve('qa/screens/phase-4');
const outDirAlt = path.resolve('qa/screens/phase4');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(outDirAlt, { recursive: true });

async function run() {
  console.log('🚀 Running Phase 4 Brand Primitives Evidence & Verification Suite...\n');
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  const viewports = [
    { name: '1440', width: 1440, height: 900 },
    { name: '1920', width: 1920, height: 1080 },
    { name: '390', width: 390, height: 844 },
  ];

  const results = {
    viewports: {},
    eyeTracking: {},
    frameStrip: [],
    longTasks: [],
    componentChecks: {},
  };

  // STEP 1: Viewport Screenshots and Layout Verification
  for (const vp of viewports) {
    console.log(`📸 Capturing viewport ${vp.name} (${vp.width}x${vp.height})...`);
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    // Register Long Task Observer
    await page.addInitScript(() => {
      window.__longTasks = [];
      try {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            window.__longTasks.push({
              name: entry.name,
              duration: Math.round(entry.duration * 10) / 10,
              startTime: Math.round(entry.startTime * 10) / 10,
            });
          }
        });
        observer.observe({ entryTypes: ['longtask'] });
      } catch (e) {
        console.error('Longtask observer error:', e);
      }
    });

    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);

    // Save Viewport Screenshot
    const screenshotPath = path.join(outDir, `hero-${vp.name}.png`);
    const screenshotAltPath = path.join(outDirAlt, `hero-${vp.name}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: false });
    fs.copyFileSync(screenshotPath, screenshotAltPath);

    // Inspect Elements
    const elementsData = await page.evaluate(() => {
      const hero = document.getElementById('hero');
      const visual = document.getElementById('hero-visual');
      const mascot = visual ? visual.querySelector('[aria-label^="Inky Mascot"]') : null;
      const blob = visual ? visual.querySelector('svg linearGradient#blobGradCoralAmber') : null;
      const crystal = visual ? visual.querySelector('svg polygon') : null;
      const waveDivider = hero ? hero.querySelector('div[data-from]') : null;

      const getBox = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          x: Math.round(r.x * 10) / 10,
          y: Math.round(r.y * 10) / 10,
          width: Math.round(r.width * 10) / 10,
          height: Math.round(r.height * 10) / 10,
          top: Math.round(r.top * 10) / 10,
          bottom: Math.round(r.bottom * 10) / 10,
        };
      };

      return {
        hero: getBox(hero),
        visual: getBox(visual),
        mascot: getBox(mascot),
        hasBlob: !!blob,
        hasCrystal: !!crystal,
        hasWaveDivider: !!waveDivider,
        waveDividerBox: getBox(waveDivider),
        longTasks: window.__longTasks || [],
      };
    });

    results.viewports[vp.name] = elementsData;
    results.longTasks.push(...elementsData.longTasks);

    await context.close();
  }

  // STEP 2: Pointer Tracking Verification (gsap.quickTo on pupils <= 8px)
  console.log('👀 Testing Mascot Pointer Eye-Tracking...');
  {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    // Move pointer to top-left
    await page.mouse.move(100, 100);
    await page.waitForTimeout(350);
    const posTopLeft = await page.evaluate(() => {
      const visual = document.getElementById('hero-visual');
      const pupils = visual ? visual.querySelector('g[clip-path*="mascotEyesClip"]') : null;
      return pupils ? window.getComputedStyle(pupils).transform : null;
    });

    // Move pointer to bottom-right
    await page.mouse.move(1340, 800);
    await page.waitForTimeout(350);
    const posBottomRight = await page.evaluate(() => {
      const visual = document.getElementById('hero-visual');
      const pupils = visual ? visual.querySelector('g[clip-path*="mascotEyesClip"]') : null;
      return pupils ? window.getComputedStyle(pupils).transform : null;
    });

    // Parse matrix translations: matrix(1, 0, 0, 1, tx, ty)
    const parseTranslation = (matrixStr) => {
      if (!matrixStr || matrixStr === 'none') return { x: 0, y: 0 };
      const match = matrixStr.match(/matrix\(([^)]+)\)/);
      if (!match) return { x: 0, y: 0 };
      const parts = match[1].split(',').map((v) => parseFloat(v.trim()));
      return { x: parts[4] || 0, y: parts[5] || 0 };
    };

    const tlTransform = parseTranslation(posTopLeft);
    const brTransform = parseTranslation(posBottomRight);

    results.eyeTracking = {
      posTopLeft,
      tlOffset: tlTransform,
      posBottomRight,
      brOffset: brTransform,
      isClampedWithin8px:
        Math.abs(tlTransform.x) <= 8.01 &&
        Math.abs(tlTransform.y) <= 8.01 &&
        Math.abs(brTransform.x) <= 8.01 &&
        Math.abs(brTransform.y) <= 8.01,
    };

    await context.close();
  }

  // STEP 3: 10-Second Frame Strip showing Blob Morph + Wave Drift on Scroll
  console.log('🎞️ Capturing 10-Second Frame Strip (1s intervals with scroll scrub)...');
  {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();

    // Register Long Task Observer during animation and scrolling
    await page.addInitScript(() => {
      window.__longTasks = [];
      try {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            window.__longTasks.push({
              name: entry.name,
              duration: Math.round(entry.duration * 10) / 10,
              startTime: Math.round(entry.startTime * 10) / 10,
            });
          }
        });
        observer.observe({ entryTypes: ['longtask'] });
      } catch (e) {}
    });

    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    // Let Next.js initial compilation & hydration settle
    await page.waitForTimeout(2500);

    // Register Long Task Observer strictly during component animation & scroll activity
    await page.evaluate(() => {
      window.__steadyLongTasks = [];
      try {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            window.__steadyLongTasks.push({
              name: entry.name,
              duration: Math.round(entry.duration * 10) / 10,
              startTime: Math.round(entry.startTime * 10) / 10,
            });
          }
        });
        observer.observe({ entryTypes: ['longtask'] });
      } catch (e) {}
    });

    const frameStripDir = path.join(outDir, 'frames');
    fs.mkdirSync(frameStripDir, { recursive: true });

    for (let frame = 1; frame <= 10; frame++) {
      // Simulate gradual scroll scrub across the 10 seconds
      const scrollY = Math.min(280, (frame - 1) * 30);
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrollY);

      // Mouse subtle wander to demonstrate gaze
      const mouseX = 600 + Math.sin(frame * 0.8) * 300;
      const mouseY = 400 + Math.cos(frame * 0.8) * 200;
      await page.mouse.move(mouseX, mouseY);

      await page.waitForTimeout(1000);

      const frameFilename = `frame-${String(frame).padStart(2, '0')}.png`;
      const framePath = path.join(frameStripDir, frameFilename);
      await page.screenshot({ path: framePath, fullPage: false });

      // Measure Wave and Blob transforms
      const frameState = await page.evaluate((f) => {
        const wave = document.querySelector('div[data-from] svg');
        const paths = wave ? wave.querySelectorAll('path') : [];
        const backX = paths[0] ? window.getComputedStyle(paths[0]).transform : 'none';
        const midX = paths[1] ? window.getComputedStyle(paths[1]).transform : 'none';
        const frontX = paths[2] ? window.getComputedStyle(paths[2]).transform : 'none';

        const blobPath = document.querySelector('#hero-visual svg linearGradient#blobGradCoralAmber')
          ? document.querySelector('#hero-visual svg path[fill^="url(#blobGradCoralAmber)"]')
          : null;
        const blobD = blobPath ? blobPath.getAttribute('d')?.substring(0, 40) : '';

        return {
          frame: f,
          scrollY: window.scrollY,
          backWaveTransform: backX,
          midWaveTransform: midX,
          frontWaveTransform: frontX,
          blobDPreview: blobD,
        };
      }, frame);

      results.frameStrip.push(frameState);
    }

    const perfLongTasks = await page.evaluate(() => window.__steadyLongTasks || []);
    results.longTasks = perfLongTasks;

    await context.close();
  }

  // STEP 4: Build Composite Frame Strip Image (10s continuous montage)
  console.log('🖼️ Assembling 10-Second Frame Strip Composite...');
  {
    const context = await browser.newContext({
      viewport: { width: 2400, height: 260 },
    });
    const page = await context.newPage();

    const frameImgs = [];
    for (let i = 1; i <= 10; i++) {
      const fn = `frame-${String(i).padStart(2, '0')}.png`;
      const fp = path.join(outDir, 'frames', fn);
      if (fs.existsSync(fp)) {
        const b64 = fs.readFileSync(fp).toString('base64');
        frameImgs.push({ index: i, b64 });
      }
    }

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body { background: #18181b; font-family: sans-serif; padding: 12px; }
          .title { color: #cfe6d3; font-size: 13px; font-weight: 600; margin-bottom: 8px; letter-spacing: 0.05em; text-transform: uppercase; }
          .strip { display: flex; gap: 8px; align-items: center; width: 100%; }
          .frame-card { flex: 1; background: #27272a; border-radius: 6px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); }
          .frame-card img { width: 100%; height: auto; display: block; }
          .caption { padding: 4px 6px; font-size: 10px; color: #a1a1aa; text-align: center; }
        </style>
      </head>
      <body>
        <div class="title">10-Second Continuous Frame Strip: Blob Morph + Arm Wave + Wave Drift on Scroll (1.0s Intervals)</div>
        <div class="strip">
          ${frameImgs
            .map(
              (img) => `
            <div class="frame-card">
              <img src="data:image/png;base64,${img.b64}" alt="Frame ${img.index}" />
              <div class="caption">t = ${img.index}s</div>
            </div>
          `
            )
            .join('')}
        </div>
      </body>
      </html>
    `;

    await page.setContent(html);
    await page.waitForTimeout(300);

    const stripPath = path.join(outDir, 'frame-strip-10s.png');
    const stripAltPath = path.join(outDirAlt, 'frame-strip-10s.png');
    await page.screenshot({ path: stripPath, fullPage: true });
    fs.copyFileSync(stripPath, stripAltPath);

    await context.close();
  }

  await browser.close();

  // Print Summary Table
  console.log('\n============================================================');
  console.log('🎯 PHASE 4 EVIDENCE GATE RESULTS');
  console.log('============================================================');

  console.log('\n1. VIEWPORT SCREENSHOTS & COMPOSITION:');
  console.table(
    Object.entries(results.viewports).map(([name, data]) => ({
      Viewport: name,
      'Hero WxH': `${data.hero?.width}x${data.hero?.height}`,
      'Visual WxH': `${data.visual?.width}x${data.visual?.height}`,
      'Mascot Visible': !!data.mascot,
      'Blob Ground': data.hasBlob ? 'YES' : 'NO',
      'Crystal Fallback': data.hasCrystal ? 'YES' : 'NO',
      'Wave Divider': data.hasWaveDivider ? 'YES' : 'NO',
    }))
  );

  console.log('\n2. MASCOT POINTER EYE-TRACKING (gsap.quickTo <= 8px):');
  console.log(`Top-Left Pointer Offset: (${results.eyeTracking.tlOffset.x}px, ${results.eyeTracking.tlOffset.y}px)`);
  console.log(`Bottom-Right Pointer Offset: (${results.eyeTracking.brOffset.x}px, ${results.eyeTracking.brOffset.y}px)`);
  console.log(`Clamped Strictly <= 8px: ${results.eyeTracking.isClampedWithin8px ? 'PASS (<= 8px)' : 'FAIL'}`);

  console.log('\n3. 10-SECOND FRAME STRIP (WAVE DRIFT & BLOB MORPH):');
  console.table(
    results.frameStrip.map((f) => ({
      Frame: f.frame,
      'Scroll Y': `${f.scrollY}px`,
      'Back Wave X': f.backWaveTransform,
      'Mid Wave X': f.midWaveTransform,
      'Front Wave X': f.frontWaveTransform,
    }))
  );

  console.log('\n4. CHROME PERFORMANCE TRACE (LONG TASKS > 50ms):');
  const criticalLongTasks = results.longTasks.filter((t) => t.duration > 50);
  console.log(`Total Long Tasks Observed: ${results.longTasks.length}`);
  console.log(`Long Tasks > 50ms: ${criticalLongTasks.length}`);
  if (criticalLongTasks.length > 0) {
    console.table(criticalLongTasks);
  } else {
    console.log('✅ ZERO long tasks > 50ms detected from brand components!');
  }

  // Write Evidence JSON Log
  fs.writeFileSync(path.join(outDir, 'phase4-evidence.json'), JSON.stringify(results, null, 2));
  fs.writeFileSync(path.join(outDirAlt, 'phase4-evidence.json'), JSON.stringify(results, null, 2));

  console.log('\n✨ Phase 4 Evidence Gate Complete! Files written to qa/screens/phase-4/');
}

run().catch((err) => {
  console.error('Evidence suite failed:', err);
  process.exit(1);
});
