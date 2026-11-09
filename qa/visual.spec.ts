import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const OUTPUT_DIR = path.resolve('qa/screens/final');
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const VIEWPORTS = [
  { width: 1440, height: 900, isMobile: false, hasTouch: false, name: '1440x900' },
  { width: 1920, height: 1080, isMobile: false, hasTouch: false, name: '1920x1080' },
  { width: 390, height: 844, isMobile: true, hasTouch: true, name: '390x844' },
];

const SCENES = [
  { id: '#scene-hero', num: 1, name: 'scene-1-hero', title: 'Scene 1: Architectural Hero' },
  { id: '#scene-what-we-do', num: 2, name: 'scene-2-what-we-do', title: 'Scene 2: What We Do Rail' },
  { id: '#scene-why-us', num: 3, name: 'scene-3-why-us', title: 'Scene 3: Why Choose Us' },
  { id: '#scene-architecture', num: 4, name: 'scene-4-architecture', title: 'Scene 4: Architecture Explorer' },
  { id: '#scene-proof', num: 5, name: 'scene-5-proof', title: 'Scene 5: Verified Proof' },
  { id: '#scene-cases', num: 6, name: 'scene-6-cases', title: 'Scene 6: Case Studies' },
  { id: '#scene-roi', num: 7, name: 'scene-7-roi', title: 'Scene 7: ROI & ChatINK' },
  { id: '#scene-consultation', num: 8, name: 'scene-8-consultation', title: 'Scene 8: Executive Consultation' },
  { id: 'footer', num: 8, name: 'scene-8-footer', title: 'Scene 8: Footer & Badges' },
];

for (const vp of VIEWPORTS) {
  test.describe(`Visual Verification @ ${vp.name}`, () => {
    test(`scrolls home page and captures each of the 8 scenes at ${vp.name}`, async ({ browser }) => {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        isMobile: vp.isMobile,
        hasTouch: vp.hasTouch,
        deviceScaleFactor: 1,
      });

      const page = await context.newPage();

      // Navigate to home page
      await page.goto('http://localhost:3001/', { waitUntil: 'networkidle', timeout: 30000 });

      // Wait for fonts to load
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1000);

      // Capture initial above-the-fold overview
      const overviewPath = path.join(OUTPUT_DIR, `home-overview-${vp.name}.png`);
      await page.screenshot({ path: overviewPath });
      expect(fs.existsSync(overviewPath)).toBeTruthy();

      // Sequentially scroll and screenshot each of the 8 scenes
      for (const scene of SCENES) {
        const locator = page.locator(scene.id);
        const count = await locator.count();
        expect(count).toBeGreaterThan(0);

        // Smooth scroll to scene
        await locator.first().scrollIntoViewIfNeeded();

        // Wait for web fonts & 1s settle time per specification
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(1000);

        // Viewport screenshot of the scene
        const sceneShotPath = path.join(OUTPUT_DIR, `${scene.name}-${vp.name}.png`);
        await page.screenshot({ path: sceneShotPath });
        expect(fs.existsSync(sceneShotPath)).toBeTruthy();
        console.log(`✓ Captured [${vp.name}] ${scene.title} -> ${path.basename(sceneShotPath)}`);
      }

      await context.close();
    });
  });
}
