import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const outDir = path.resolve('qa/screens/phase-3');
const outDirAlt = path.resolve('qa/screens/phase3');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(outDirAlt, { recursive: true });

async function run() {
  console.log('🚀 Launching Chrome for Phase 3 Evidence Gate...');
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
  });

  const viewports = [
    { name: '1440', width: 1440, height: 900 },
    { name: '1920', width: 1920, height: 1080 },
    { name: '390', width: 390, height: 844 },
  ];

  for (const vp of viewports) {
    console.log(`\n📸 Capturing viewport ${vp.name} (${vp.width}x${vp.height})...`);
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    // Setup CLS listener before navigation
    await page.addInitScript(() => {
      window.__clsScore = 0;
      window.__clsEntries = [];
      try {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) {
              window.__clsScore += entry.value;
              window.__clsEntries.push({
                value: entry.value,
                sources: entry.sources?.map((s) => s.node?.nodeName || 'unknown'),
              });
            }
          }
        });
        observer.observe({ type: 'layout-shift', buffered: true });
      } catch (e) {
        console.error('CLS observer failed:', e);
      }
    });

    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    // Allow GSAP entrance animation to complete
    await page.waitForTimeout(1200);

    // Verify above-the-fold visibility
    const metrics = await page.evaluate((vpHeight) => {
      const eyebrow = document.querySelector('.hero-eyebrow');
      const h1 = document.querySelector('.hero-h1');
      const subcopy = document.querySelector('.hero-subcopy');
      const ctas = document.querySelector('.hero-ctas');
      const primaryBtn = document.querySelector('.hero-ctas a:first-child');
      const secondaryBtn = document.querySelector('.hero-ctas a:last-child');
      const trust = document.querySelector('.hero-trust');
      const visual = document.getElementById('hero-visual');

      const getBox = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { top: r.top, bottom: r.bottom, height: r.height, isAboveFold: r.bottom <= vpHeight };
      };

      // Measure H1 line count
      let lineCount = 0;
      if (h1) {
        const masks = Array.from(h1.querySelectorAll('.hero-h1-mask'));
        masks.forEach((m) => {
          const rect = m.getBoundingClientRect();
          const lh = parseFloat(window.getComputedStyle(m).lineHeight) || 60;
          const lines = Math.max(1, Math.round(rect.height / lh));
          lineCount += lines;
        });
      }

      return {
        clsScore: window.__clsScore || 0,
        clsEntries: window.__clsEntries || [],
        h1LineCount: lineCount,
        elements: {
          eyebrow: getBox(eyebrow),
          h1: getBox(h1),
          subcopy: getBox(subcopy),
          ctas: getBox(ctas),
          primaryBtn: getBox(primaryBtn),
          secondaryBtn: getBox(secondaryBtn),
          trust: getBox(trust),
          visual: getBox(visual),
        },
      };
    }, vp.height);

    console.log(`Viewport ${vp.name} Results:`);
    console.log(` - H1 line count: ${metrics.h1LineCount}`);
    console.log(` - Primary CTA bottom: ${metrics.elements.primaryBtn?.bottom}px (Above fold: ${metrics.elements.primaryBtn?.isAboveFold})`);
    console.log(` - Secondary CTA bottom: ${metrics.elements.secondaryBtn?.bottom}px (Above fold: ${metrics.elements.secondaryBtn?.isAboveFold})`);
    console.log(` - Trust Row bottom: ${metrics.elements.trust?.bottom}px (Above fold: ${metrics.elements.trust?.isAboveFold})`);
    console.log(` - CLS Score: ${metrics.clsScore.toFixed(4)}`);

    // Screenshot viewport
    const fileName = `hero-${vp.name}.png`;
    const filePath = path.join(outDir, fileName);
    const filePathAlt = path.join(outDirAlt, fileName);
    await page.screenshot({ path: filePath, fullPage: false });
    fs.copyFileSync(filePath, filePathAlt);
    console.log(` Saved ${filePath}`);

    // Save metrics
    fs.writeFileSync(
      path.join(outDir, `metrics-${vp.name}.json`),
      JSON.stringify(metrics, null, 2)
    );
    fs.writeFileSync(
      path.join(outDirAlt, `metrics-${vp.name}.json`),
      JSON.stringify(metrics, null, 2)
    );

    await context.close();
  }

  await browser.close();
  console.log('\n🎉 Phase 3 Evidence Capture Complete!');
}

run().catch((err) => {
  console.error('Fatal error during Phase 3 evidence capture:', err);
  process.exit(1);
});
