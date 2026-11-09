import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const TARGET_URL = process.env.TARGET_URL || 'http://localhost:3000';
const OUT_DIR = path.resolve(process.cwd(), 'qa/screens/R2');

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

async function runR2Evidence() {
  console.log('🚀 Starting Phase R2 Evidence Suite (Shared WebGL Canvas + 3D Moments)...\n');

  const evidenceReport = {
    timestamp: new Date().toISOString(),
    targetUrl: TARGET_URL,
    canvasCounts: {},
    fpsDesktop: {},
    fpsThrottled: {},
    bundleSizes: {},
    screenshots: [],
    frameStrips: {},
  };

  // 1. Measure Bundle Sizes
  console.log('📦 Analyzing Static Chunks & 3D Dependencies...');
  const chunksDir = path.resolve(process.cwd(), '.next/static/chunks');
  if (fs.existsSync(chunksDir)) {
    const files = fs.readdirSync(chunksDir, { recursive: true });
    let maxChunkGz = 0;
    let maxChunkName = '';

    files.forEach((f) => {
      const full = path.join(chunksDir, f.toString());
      if (fs.existsSync(full) && fs.statSync(full).isFile() && f.toString().endsWith('.js')) {
        const raw = fs.readFileSync(full);
        const gz = zlib.gzipSync(raw);
        if (gz.length > maxChunkGz) {
          maxChunkGz = gz.length;
          maxChunkName = f.toString();
        }
      }
    });

    const maxChunkKb = Math.round((maxChunkGz / 1024) * 10) / 10;
    evidenceReport.bundleSizes = {
      largestAsyncChunk: maxChunkName,
      largestAsyncChunkGzipKb: maxChunkKb,
      under300KbBudget: maxChunkKb <= 300,
    };
    console.log(`  ✓ Largest async chunk: ${maxChunkName} (${maxChunkKb} KB gzipped)`);
    console.log(`  ✓ Under 300KB budget: ${maxChunkKb <= 300 ? 'PASSED' : 'FAILED'}`);
  }

  const browser = await chromium.launch({
    channel: 'chrome',
    args: ['--enable-webgl', '--ignore-gpu-blocklist'],
  });

  // 2. Viewport 1440x900 Suite
  console.log('\n🖥️ [Desktop Viewport: 1440x900] Capturing Evidence...');
  {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await page.goto(TARGET_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(3500);

    // Check canvas count at multiple scroll positions
    const scrollPositions = [0, 800, 1600, 2600, 3800, 5200, 6800];
    const canvasCounts = [];
    for (const pos of scrollPositions) {
      await page.evaluate((y) => window.scrollTo(0, y), pos);
      await page.waitForTimeout(100);
      const count = await page.evaluate(() => document.querySelectorAll('canvas').length);
      canvasCounts.push({ scrollY: pos, canvasCount: count });
    }
    evidenceReport.canvasCounts['1440'] = canvasCounts;
    const allSingle = canvasCounts.every((c) => c.canvasCount === 1);
    console.log(`  ✓ Canvas count across scroll positions: ${allSingle ? 'EXACTLY 1 AT ALL POSITIONS' : 'FAILED'}`);

    // Capture View 1: Hero Orbit
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(600);
    const heroShot = path.join(OUT_DIR, 'view1-hero-1440.png');
    await page.screenshot({ path: heroShot, clip: { x: 0, y: 0, width: 1440, height: 900 } });
    evidenceReport.screenshots.push('view1-hero-1440.png');
    console.log('  ✓ Saved View 1 (Hero) screenshot: view1-hero-1440.png');

    // Capture View 2: Architecture Hub
    await page.evaluate(() => {
      const el = document.getElementById('scene-architecture');
      if (el) el.scrollIntoView({ behavior: 'instant' });
    });
    await page.waitForTimeout(1000);
    const archShot = path.join(OUT_DIR, 'view2-architecture-1440.png');
    await page.screenshot({ path: archShot, clip: { x: 0, y: 0, width: 1440, height: 900 } });
    evidenceReport.screenshots.push('view2-architecture-1440.png');
    console.log('  ✓ Saved View 2 (Architecture Hub) screenshot: view2-architecture-1440.png');

    // Capture View 3: CTA Convergence
    await page.evaluate(() => {
      const el = document.getElementById('consultation');
      if (el) el.scrollIntoView({ behavior: 'instant' });
    });
    await page.waitForTimeout(1000);
    const ctaShot = path.join(OUT_DIR, 'view3-cta-1440.png');
    await page.screenshot({ path: ctaShot, clip: { x: 0, y: 0, width: 1440, height: 900 } });
    evidenceReport.screenshots.push('view3-cta-1440.png');
    console.log('  ✓ Saved View 3 (CTA Convergence) screenshot: view3-cta-1440.png');

    // -------------------------------------------------------------
    // Frame Strips at 1440:
    // -------------------------------------------------------------
    console.log('  🎞️ Capturing 1440 frame strips for all 3 views...');

    // Frame strip 1: Hero (4 frames across scroll dolly)
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    const heroFrames = [];
    for (let f = 0; f < 4; f++) {
      await page.evaluate((pos) => window.scrollTo(0, pos), f * 200);
      await page.waitForTimeout(100);
      const fPath = path.join(OUT_DIR, `strip-hero-1440-f${f + 1}.png`);
      const heroVisual = page.locator('#hero-visual');
      if (await heroVisual.count() > 0) {
        await heroVisual.screenshot({ path: fPath });
      } else {
        await page.screenshot({ path: fPath, clip: { x: 750, y: 150, width: 500, height: 500 } });
      }
      heroFrames.push(`strip-hero-1440-f${f + 1}.png`);
    }
    evidenceReport.frameStrips['hero_1440'] = heroFrames;

    // Frame strip 2: Architecture (4 steps)
    await page.evaluate(() => {
      const el = document.getElementById('scene-architecture');
      if (el) el.scrollIntoView({ behavior: 'instant' });
    });
    await page.waitForTimeout(600);
    const archFrames = [];
    for (let step = 0; step < 4; step++) {
      await page.evaluate((s) => {
        const tabs = document.querySelectorAll('[role="tablist"] button');
        if (tabs[s]) tabs[s].click();
      }, step);
      await page.waitForTimeout(400);
      const fPath = path.join(OUT_DIR, `strip-arch-1440-step${step + 1}.png`);
      const archDiagram = page.locator('#architecture-diagram');
      await archDiagram.screenshot({ path: fPath });
      archFrames.push(`strip-arch-1440-step${step + 1}.png`);
    }
    evidenceReport.frameStrips['arch_1440'] = archFrames;

    // Frame strip 3: CTA Convergence (4 frames as CTA scrolls into view)
    const ctaFrames = [];
    const ctaOffset = await page.evaluate(() => {
      const el = document.getElementById('consultation');
      return el ? el.offsetTop : 6500;
    });
    for (let f = 0; f < 4; f++) {
      const y = ctaOffset - 500 + f * 180;
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(150);
      const fPath = path.join(OUT_DIR, `strip-cta-1440-f${f + 1}.png`);
      const ctaCard = page.locator('#consultation');
      await ctaCard.screenshot({ path: fPath });
      ctaFrames.push(`strip-cta-1440-f${f + 1}.png`);
    }
    evidenceReport.frameStrips['cta_1440'] = ctaFrames;

    // -------------------------------------------------------------
    // FPS Benchmark: Desktop standard
    // -------------------------------------------------------------
    console.log('  ⚡ Measuring Frame Rate (Desktop Standard)...');
    const benchPage = await context.newPage();
    await benchPage.goto(TARGET_URL, { waitUntil: 'networkidle' });
    await benchPage.waitForTimeout(3000);

    const fpsDesktop = await benchPage.evaluate(async () => {
      let lastTime = performance.now();
      const intervals = [];
      let count = 0;
      return new Promise((resolve) => {
        function tick() {
          const now = performance.now();
          intervals.push(now - lastTime);
          lastTime = now;
          count++;
          if (count < 90) {
            requestAnimationFrame(tick);
          } else {
            const valid = intervals.slice(10);
            const avg = valid.reduce((a, b) => a + b, 0) / valid.length;
            resolve({
              avgFps: Math.round((1000 / avg) * 10) / 10,
              minFps: Math.round((1000 / Math.max(...valid)) * 10) / 10,
              sampleCount: valid.length,
            });
          }
        }
        requestAnimationFrame(tick);
      });
    });
    evidenceReport.fpsDesktop = fpsDesktop;
    console.log(`  ✓ Desktop FPS: ${fpsDesktop.avgFps} (Min: ${fpsDesktop.minFps}) [Target: >= 58]`);

    // -------------------------------------------------------------
    // FPS Benchmark: 4x CPU Throttled
    // -------------------------------------------------------------
    console.log('  ⚡ Measuring Frame Rate (4× CPU Throttled)...');
    const cdp = await context.newCDPSession(benchPage);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await benchPage.waitForTimeout(600);

    const fpsThrottled = await benchPage.evaluate(async () => {
      let lastTime = performance.now();
      const intervals = [];
      let count = 0;
      return new Promise((resolve) => {
        function tick() {
          const now = performance.now();
          intervals.push(now - lastTime);
          lastTime = now;
          count++;
          if (count < 90) {
            requestAnimationFrame(tick);
          } else {
            const valid = intervals.slice(10);
            const avg = valid.reduce((a, b) => a + b, 0) / valid.length;
            resolve({
              avgFps: Math.round((1000 / avg) * 10) / 10,
              minFps: Math.round((1000 / Math.max(...valid)) * 10) / 10,
              sampleCount: valid.length,
            });
          }
        }
        requestAnimationFrame(tick);
      });
    });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    await benchPage.close();
    evidenceReport.fpsThrottled = fpsThrottled;
    console.log(`  ✓ 4× Throttled FPS: ${fpsThrottled.avgFps} (Min: ${fpsThrottled.minFps}) [Target: >= 45]`);

    await context.close();
  }

  // 3. Viewport 390x844 (Mobile) Suite
  console.log('\n📱 [Mobile Viewport: 390x844] Capturing Evidence...');
  {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1.25,
      isMobile: true,
      hasTouch: true,
    });
    const page = await context.newPage();
    await page.goto(TARGET_URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(3500);

    // Mobile Canvas Count
    const mobileCanvasCount = await page.evaluate(() => document.querySelectorAll('canvas').length);
    evidenceReport.canvasCounts['390'] = [{ scrollY: 0, canvasCount: mobileCanvasCount }];
    console.log(`  ✓ Mobile canvas count: ${mobileCanvasCount} (Expected: 1)`);

    // Capture View 1: Hero
    const heroShot390 = path.join(OUT_DIR, 'view1-hero-390.png');
    await page.screenshot({ path: heroShot390, clip: { x: 0, y: 0, width: 390, height: 844 } });
    evidenceReport.screenshots.push('view1-hero-390.png');
    console.log('  ✓ Saved View 1 (Hero Mobile): view1-hero-390.png');

    // Capture View 2: Architecture Hub
    await page.evaluate(() => {
      const el = document.getElementById('scene-architecture');
      if (el) el.scrollIntoView({ behavior: 'instant' });
    });
    await page.waitForTimeout(800);
    const archShot390 = path.join(OUT_DIR, 'view2-architecture-390.png');
    await page.screenshot({ path: archShot390, clip: { x: 0, y: 0, width: 390, height: 844 } });
    evidenceReport.screenshots.push('view2-architecture-390.png');
    console.log('  ✓ Saved View 2 (Architecture Hub Mobile): view2-architecture-390.png');

    // Capture View 3: CTA Convergence
    await page.evaluate(() => {
      const el = document.getElementById('consultation');
      if (el) el.scrollIntoView({ behavior: 'instant' });
    });
    await page.waitForTimeout(800);
    const ctaShot390 = path.join(OUT_DIR, 'view3-cta-390.png');
    await page.screenshot({ path: ctaShot390, clip: { x: 0, y: 0, width: 390, height: 844 } });
    evidenceReport.screenshots.push('view3-cta-390.png');
    console.log('  ✓ Saved View 3 (CTA Mobile): view3-cta-390.png');

    // Mobile Frame Strips
    console.log('  🎞️ Capturing 390 frame strips for all 3 views...');
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    const hero390Frames = [];
    for (let f = 0; f < 3; f++) {
      await page.evaluate((pos) => window.scrollTo(0, pos), f * 150);
      await page.waitForTimeout(100);
      const fPath = path.join(OUT_DIR, `strip-hero-390-f${f + 1}.png`);
      const heroVisual = page.locator('#hero-visual');
      if (await heroVisual.count() > 0) {
        await heroVisual.screenshot({ path: fPath });
      } else {
        await page.screenshot({ path: fPath, clip: { x: 0, y: 200, width: 390, height: 390 } });
      }
      hero390Frames.push(`strip-hero-390-f${f + 1}.png`);
    }
    evidenceReport.frameStrips['hero_390'] = hero390Frames;

    await page.evaluate(() => {
      const el = document.getElementById('scene-architecture');
      if (el) el.scrollIntoView({ behavior: 'instant' });
    });
    await page.waitForTimeout(400);
    const arch390Frames = [];
    for (let step = 0; step < 4; step++) {
      await page.evaluate((s) => {
        const btns = document.querySelectorAll('#architecture-diagram button');
        if (btns[s]) btns[s].click();
      }, step);
      await page.waitForTimeout(300);
      const fPath = path.join(OUT_DIR, `strip-arch-390-step${step + 1}.png`);
      const archDiagram = page.locator('#architecture-diagram');
      await archDiagram.screenshot({ path: fPath });
      arch390Frames.push(`strip-arch-390-step${step + 1}.png`);
    }
    evidenceReport.frameStrips['arch_390'] = arch390Frames;

    await page.evaluate(() => {
      const el = document.getElementById('consultation');
      if (el) el.scrollIntoView({ behavior: 'instant' });
    });
    await page.waitForTimeout(400);
    const cta390Frames = [];
    for (let f = 0; f < 3; f++) {
      const fPath = path.join(OUT_DIR, `strip-cta-390-f${f + 1}.png`);
      const ctaCard = page.locator('#consultation');
      await ctaCard.screenshot({ path: fPath });
      cta390Frames.push(`strip-cta-390-f${f + 1}.png`);
      await page.waitForTimeout(100);
    }
    evidenceReport.frameStrips['cta_390'] = cta390Frames;

    await context.close();
  }

  await browser.close();

  // Save JSON report
  const reportPath = path.join(OUT_DIR, 'phase-r2-evidence.json');
  fs.writeFileSync(reportPath, JSON.stringify(evidenceReport, null, 2));
  console.log(`\n🎉 Phase R2 Evidence Complete! Artifacts written to ${OUT_DIR}`);
  console.log(`📄 Evidence Report: ${reportPath}`);
}

runR2Evidence().catch((err) => {
  console.error('❌ Error during R2 evidence:', err);
  process.exit(1);
});
