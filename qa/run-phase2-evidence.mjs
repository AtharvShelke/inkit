import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import fs from 'fs';
import path from 'path';

const VIEWPORTS = [
  { name: '1024', width: 1024, height: 768 },
  { name: '1280', width: 1280, height: 800 },
  { name: '1440', width: 1440, height: 900 },
  { name: '1920', width: 1920, height: 1080 },
  { name: '390', width: 390, height: 844 },
];

const OUT_DIR_1 = 'qa/screens/phase-2';
const OUT_DIR_2 = 'qa/screens/phase2';

[OUT_DIR_1, OUT_DIR_2].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

async function run() {
  console.log('🚀 Launching Chrome for Phase 2 Evidence Gate...');
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  // 1. Viewport Screenshots
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
    });
    const page = await context.newPage();

    console.log(`📸 Capturing viewport ${vp.name} (${vp.width}x${vp.height})...`);
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    const filename = `navbar-${vp.name}.png`;
    const path1 = path.join(OUT_DIR_1, filename);
    const path2 = path.join(OUT_DIR_2, filename);

    // Capture the top viewport showing the floating pill navbar and hero
    await page.screenshot({ path: path1 });
    fs.copyFileSync(path1, path2);
    console.log(` Saved ${path1}`);

    // If mobile, also capture the mobile sheet opened!
    if (vp.width === 390) {
      console.log('📱 Capturing mobile full-screen sheet...');
      const hamburger = page.locator('button[aria-label="Open mobile navigation menu"]');
      if (await hamburger.isVisible()) {
        await hamburger.click();
        await page.waitForTimeout(600);
        const mobileSheetPath = path.join(OUT_DIR_1, 'navbar-390-mobile-sheet.png');
        await page.screenshot({ path: mobileSheetPath });
        fs.copyFileSync(mobileSheetPath, path.join(OUT_DIR_2, 'navbar-390-mobile-sheet.png'));
        console.log(` Saved ${mobileSheetPath}`);
      }
    }

    await context.close();
  }

  // 2. Scroll Behavior Frame Sequence (1440x900)
  console.log('🎬 Capturing scroll hide/reveal/compact sequence...');
  const scrollContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const scrollPage = await scrollContext.newPage();
  await scrollPage.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await scrollPage.waitForTimeout(1000);

  // Frame 1: Top Initial State (h-16)
  const f1Path = path.join(OUT_DIR_1, 'navbar-scroll-1-top-initial.png');
  await scrollPage.screenshot({ path: f1Path });
  fs.copyFileSync(f1Path, path.join(OUT_DIR_2, 'navbar-scroll-1-top-initial.png'));
  console.log(' Frame 1 captured: Top Initial (h-16)');

  // Frame 2: Scrolled 90px (compacted to h-14)
  await scrollPage.evaluate(() => window.scrollTo({ top: 90, behavior: 'instant' }));
  await scrollPage.waitForTimeout(600);
  const f2Path = path.join(OUT_DIR_1, 'navbar-scroll-2-compacted-80px.png');
  await scrollPage.screenshot({ path: f2Path });
  fs.copyFileSync(f2Path, path.join(OUT_DIR_2, 'navbar-scroll-2-compacted-80px.png'));
  console.log(' Frame 2 captured: Compacted to h-14');

  // Frame 3: Scroll Down to 400px (hidden)
  await scrollPage.evaluate(() => window.scrollTo({ top: 400, behavior: 'smooth' }));
  await scrollPage.waitForTimeout(800);
  const f3Path = path.join(OUT_DIR_1, 'navbar-scroll-3-scrolldown-hidden.png');
  await scrollPage.screenshot({ path: f3Path });
  fs.copyFileSync(f3Path, path.join(OUT_DIR_2, 'navbar-scroll-3-scrolldown-hidden.png'));
  console.log(' Frame 3 captured: Scrolled down (hidden)');

  // Frame 4: Scroll Up to 220px (revealed on scroll up)
  await scrollPage.evaluate(() => window.scrollTo({ top: 220, behavior: 'smooth' }));
  await scrollPage.waitForTimeout(800);
  const f4Path = path.join(OUT_DIR_1, 'navbar-scroll-4-scrollup-revealed.png');
  await scrollPage.screenshot({ path: f4Path });
  fs.copyFileSync(f4Path, path.join(OUT_DIR_2, 'navbar-scroll-4-scrollup-revealed.png'));
  console.log(' Frame 4 captured: Scrolled up (revealed)');

  // 3. Axe Accessibility Audit on Navbar
  console.log('♿ Running Axe accessibility scan on header / nav...');
  await scrollPage.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await scrollPage.waitForTimeout(500);

  const axeResults = await new AxeBuilder({ page: scrollPage })
    .include('header')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  const seriousViolations = axeResults.violations.filter(
    (v) => v.impact === 'serious' || v.impact === 'critical'
  );

  console.log('\n--- AXE ACCESSIBILITY RESULTS FOR NAVBAR ---');
  console.log(`Total violations: ${axeResults.violations.length}`);
  console.log(`Critical violations: ${axeResults.violations.filter((v) => v.impact === 'critical').length}`);
  console.log(`Serious violations: ${seriousViolations.length}`);
  console.log(`Moderate violations: ${axeResults.violations.filter((v) => v.impact === 'moderate').length}`);
  console.log(`Minor violations: ${axeResults.violations.filter((v) => v.impact === 'minor').length}`);

  if (seriousViolations.length > 0) {
    console.error('❌ Serious/Critical Violations Found:');
    seriousViolations.forEach((v) => {
      console.error(`- [${v.impact.toUpperCase()}] ${v.id}: ${v.description}`);
      v.nodes.forEach((node) => console.error(`  Target: ${node.target.join(' ')}`));
    });
  } else {
    console.log('✅ AXE GATE PASSED: 0 serious / critical issues on the navbar!');
  }

  // Save Axe report to qa folder
  fs.writeFileSync(
    path.join(OUT_DIR_1, 'axe-navbar-report.json'),
    JSON.stringify(
      {
        violationsCount: axeResults.violations.length,
        seriousCount: seriousViolations.length,
        violations: axeResults.violations,
      },
      null,
      2
    )
  );
  fs.copyFileSync(
    path.join(OUT_DIR_1, 'axe-navbar-report.json'),
    path.join(OUT_DIR_2, 'axe-navbar-report.json')
  );

  await scrollContext.close();
  await browser.close();
  console.log('\n🎉 Phase 2 Evidence Capture Complete!');
}

run().catch((err) => {
  console.error('Error running evidence capture:', err);
  process.exit(1);
});
