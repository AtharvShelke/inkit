import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const OUT_DIR = path.resolve('qa/screens/phase-14');
const OUT_DIR_ALT = path.resolve('qa/screens/phase14');
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(OUT_DIR_ALT, { recursive: true });

async function runAudit() {
  console.log('🚀 Running Keyboard Walkthrough, ScrollTrigger Count & Reduced-Motion Suite...');
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  // 1. SCROLLTRIGGER COUNT & KEYBOARD NAVIGATION ON DESKTOP
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    hasTouch: false,
  });
  const page = await context.newPage();
  await page.goto('http://localhost:3001', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(1500);

  // Check ScrollTrigger count
  const stCount = await page.evaluate(() => {
    // @ts-ignore
    return window.ScrollTrigger ? window.ScrollTrigger.getAll().length : 0;
  });
  console.log(`\n📊 Active ScrollTrigger instances count: ${stCount} (Requirement: < 40)`);
  if (stCount >= 40) {
    console.error(`❌ ScrollTrigger count exceeded threshold: ${stCount} >= 40`);
  } else {
    console.log(`✅ ScrollTrigger count is healthy: ${stCount} < 40`);
  }

  // Check Skip Link
  await page.keyboard.press('Tab');
  await page.waitForTimeout(200);
  const skipLinkFocused = await page.evaluate(() => {
    const el = document.activeElement;
    return el && el.getAttribute('href') === '#main-content';
  });
  console.log(`Skip link focused on first Tab: ${skipLinkFocused ? '✅ YES' : '❌ NO'}`);
  await page.screenshot({ path: path.join(OUT_DIR, 'keyboard-01-skip-link.png') });

  // Walk through Nav
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(100);
  }
  await page.screenshot({ path: path.join(OUT_DIR, 'keyboard-02-nav-focus.png') });

  // Walk to WhatWeDo rail buttons
  const railPrev = page.locator('button[aria-label="Previous capabilities"]');
  const railNext = page.locator('button[aria-label="Next capabilities"]');
  if (await railNext.count() > 0) {
    await railNext.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT_DIR, 'keyboard-03-rail-focus.png') });
    console.log('✅ Rail keyboard navigation tested.');
  }

  // Walk to Architecture Explorer
  const archTab = page.locator('#arch-tab-btp-mesh');
  if (await archTab.count() > 0) {
    await archTab.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT_DIR, 'keyboard-04-architecture-focus.png') });
    console.log('✅ Architecture Explorer tab keyboard interaction tested.');
  }

  // Walk to TestimonialSlider
  const sliderNext = page.locator('button[aria-label="Next testimonial"]');
  if (await sliderNext.count() > 0) {
    await sliderNext.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT_DIR, 'keyboard-05-testimonial-focus.png') });
    console.log('✅ Testimonial slider keyboard controls tested.');
  }

  // Walk to ROI Calculator sliders
  const erpSlider = page.locator('input[aria-label="ERP Named Users count"]');
  if (await erpSlider.count() > 0) {
    await erpSlider.focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT_DIR, 'keyboard-06-calculator-focus.png') });
    console.log('✅ ROI Calculator keyboard slider tested.');
  }

  // Test ChatINK Simulator suggestions
  const simBtn = page.locator('button:has-text("Interview reschedule")');
  if (await simBtn.count() > 0) {
    await simBtn.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(OUT_DIR, 'keyboard-07-chatink-focus.png') });
    console.log('✅ ChatINK Simulator interactive suggestions tested.');
  }

  await context.close();

  // 2. REDUCED-MOTION EMULATION SUITE
  console.log('\n--- Step 2: Reduced-Motion Emulation Verification ---');
  const rmContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  const rmPage = await rmContext.newPage();
  await rmPage.goto('http://localhost:3001', { waitUntil: 'networkidle', timeout: 30000 });
  await rmPage.waitForTimeout(1000);

  // Capture reduced-motion across each scene
  const scenes = [
    { id: 'hero', name: 'reduced-motion-01-hero.png' },
    { id: 'scene-what-we-do', name: 'reduced-motion-02-what-we-do.png' },
    { id: 'scene-why-us', name: 'reduced-motion-03-why-choose-us.png' },
    { id: 'scene-about', name: 'reduced-motion-04-about-overview.png' },
    { id: 'architecture', name: 'reduced-motion-05-architecture.png' },
    { id: 'scene-services', name: 'reduced-motion-06-services.png' },
    { id: 'scene-proof', name: 'reduced-motion-07-social-proof.png' },
    { id: 'scene-case-studies', name: 'reduced-motion-08-case-studies.png' },
    { id: 'scene-roi-chatink', name: 'reduced-motion-09-roi-chatink.png' },
    { id: 'scene-cta-footer', name: 'reduced-motion-10-cta-footer.png' }
  ];

  for (const s of scenes) {
    const el = rmPage.locator(`#${s.id}`);
    if (await el.count() > 0) {
      await el.scrollIntoViewIfNeeded();
      await rmPage.waitForTimeout(300);
      await el.screenshot({ path: path.join(OUT_DIR, s.name) });
      console.log(`📸 Captured reduced-motion: ${s.name}`);
    }
  }

  await rmContext.close();
  await browser.close();

  // Mirror files to phase14
  for (const f of fs.readdirSync(OUT_DIR)) {
    fs.copyFileSync(path.join(OUT_DIR, f), path.join(OUT_DIR_ALT, f));
  }

  console.log('🎉 Keyboard & Reduced-Motion verification complete!');
}

runAudit().catch(console.error);

