import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const VIEWPORTS = [
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '390x844', width: 390, height: 844 },
];

const SCENES = [
  { name: '01-hero-3d', selector: '#hero', delay: 3500 },
  { name: '02-what-we-do-rail', selector: '#discover-what-we-do', delay: 1000 },
  { name: '03-why-choose-us', selector: '#scene-why-us', delay: 1000 },
  { name: '04-architecture-hub', selector: '#architecture', delay: 1000 },
  { name: '05-enterprise-proof', selector: '#scene-proof', delay: 1000 },
  { name: '06-roi-calculator', selector: '#scene-roi', delay: 1000 },
  { name: '07-consultation-cta', selector: '#scene-consultation', delay: 1000 },
];

async function captureScreens() {
  const outDir = path.resolve(process.cwd(), 'qa/screens/R1');
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch({ channel: 'chrome' });

  for (const vp of VIEWPORTS) {
    console.log(`\nCapturing viewport: ${vp.name} (${vp.width}x${vp.height})...`);
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });

    // Enable SCREENSHOT=1 mode
    await page.addInitScript(() => {
      window.__SCREENSHOT = '1';
    });

    await page.goto('http://localhost:3001/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000);

    // First scroll smoothly down through the entire page to ensure all ScrollTriggers initialize
    const scrollHeight = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < scrollHeight; y += vp.height * 0.75) {
      await page.evaluate((pos) => window.scrollTo(0, pos), y);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(400);

    // Scroll back to top
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);

    // Capture each scene by scrolling to it
    for (const scene of SCENES) {
      const el = await page.$(scene.selector);
      if (el) {
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(scene.delay);
        const fileName = `${vp.name}-${scene.name}.png`;
        const filePath = path.join(outDir, fileName);
        await page.screenshot({ path: filePath });
        console.log(`  Saved: ${fileName}`);
      }
    }

    await page.close();
  }

  // Also capture reduced-motion static fallback at 1440x900
  console.log(`\nCapturing reduced-motion static fallback at 1440x900...`);
  const reducedPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await reducedPage.emulateMedia({ reducedMotion: 'reduce' });
  await reducedPage.addInitScript(() => { window.__SCREENSHOT = '1'; });
  await reducedPage.goto('http://localhost:3001/', { waitUntil: 'networkidle' });
  await reducedPage.waitForTimeout(3000);
  const fallbackPath = path.join(outDir, '1440x900-reduced-motion-fallback.png');
  await reducedPage.screenshot({ path: fallbackPath });
  console.log(`  Saved: 1440x900-reduced-motion-fallback.png`);
  await reducedPage.close();

  await browser.close();
  console.log('\nAll screenshots captured successfully in qa/screens/R1/');
}

captureScreens().catch(console.error);

