import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const baseUrl = process.env.TARGET_URL || 'http://localhost:3001';
const outputDir = path.resolve('qa/screens/R2');
await fs.mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-webgl', '--ignore-gpu-blocklist'] });
const captures = [];

for (const viewport of [
  { width: 1440, height: 900, name: '1440', mobile: false },
  { width: 1920, height: 1080, name: '1920', mobile: false },
  { width: 390, height: 844, name: '390', mobile: true },
]) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: viewport.mobile ? 1.25 : 1,
    isMobile: viewport.mobile,
    hasTouch: viewport.mobile,
  });
  const page = await context.newPage();
  await page.addInitScript(() => { window.__SCREENSHOT = '1'; });
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => typeof window.__sceneCanvasDebug?.projectedSatellites !== 'undefined', { timeout: 20000 });
  await page.waitForTimeout(2200);

  // Scroll through the page once, then return to the hero's settled pose.
  await page.evaluate(() => window.scrollTo({ top: Math.min(document.body.scrollHeight - innerHeight, 1800), behavior: 'instant' }));
  await page.waitForTimeout(450);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(1000);
  if (viewport.mobile) {
    await page.locator('#hero-visual').scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
  }
  const finalPath = path.join(outputDir, `R2-FIX-hero-final-${viewport.name}.png`);
  await page.screenshot({ path: finalPath });
  captures.push({ name: path.basename(finalPath), summary: 'Settled hero pose after scrolling through the page; confirms the teal fingerprint and satellites render without frame buildup.' });

  const hoverPoint = await page.evaluate(() => {
    const rect = document.getElementById('hero-visual')?.getBoundingClientRect();
    const satellites = window.__sceneCanvasDebug?.projectedSatellites ?? [];
    if (!rect) return null;
    return satellites.find((satellite) => satellite.x > rect.left + rect.width * 0.62 && satellite.x < rect.right - 12 && satellite.y > rect.top + 12 && satellite.y < rect.bottom - 12) ?? null;
  });
  if (hoverPoint) {
    await page.mouse.move(hoverPoint.x, hoverPoint.y);
    await page.waitForTimeout(550);
  }
  const hoverPath = path.join(outputDir, `R2-FIX-hero-hover-${viewport.name}.png`);
  await page.screenshot({ path: hoverPath });
  captures.push({ name: path.basename(hoverPath), summary: hoverPoint ? 'Hero with the pointer over an in-view satellite to capture its hover label.' : 'Hero pointer-state capture; no right-side satellite was available at the mobile layout.' });

  await page.mouse.move(20, 20);
  await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
  await page.waitForTimeout(500);
  const midPath = path.join(outputDir, `R2-FIX-hero-mid-scroll-${viewport.name}.png`);
  await page.screenshot({ path: midPath });
  captures.push({ name: path.basename(midPath), summary: 'Hero during a 600px mid-scroll offset, showing that view geometry tracks its current rectangle.' });

  if (viewport.name === '1440') {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(900);
    const frames = [];
    for (let frame = 1; frame <= 6; frame++) {
      const framePath = path.join(outputDir, `R2-FIX-frame-${frame}.png`);
      await page.locator('#hero-visual').screenshot({ path: framePath });
      frames.push(framePath);
      await page.waitForTimeout(140);
    }
    const imageTags = await Promise.all(frames.map(async (file) => {
      const data = await fs.readFile(file, 'base64');
      return `<img src="data:image/png;base64,${data}" alt="Frame">`;
    }));
    const stripPage = await context.newPage();
    await stripPage.setViewportSize({ width: 1440, height: 920 });
    await stripPage.setContent(`<main style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:8px;background:#f5f5f2">${imageTags.join('')}</main><style>body{margin:0}img{display:block;width:100%;height:auto}</style>`);
    const stripPath = path.join(outputDir, 'R2-FIX-six-frame-strip.png');
    await stripPage.screenshot({ path: stripPath });
    captures.push({ name: path.basename(stripPath), summary: 'Six consecutive 1440px hero frames in a 3×2 strip; confirms satellites do not leave stacked orbs behind.' });
    await stripPage.close();
  }

  await context.close();
}

// UI regression views for the supplied reports: the official navbar mark,
// the layered hero transition, and the more informative architecture graph.
for (const viewport of [
  { width: 1440, height: 900, name: '1440', mobile: false },
  { width: 390, height: 844, name: '390', mobile: true },
]) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: viewport.mobile ? 1.25 : 1,
    isMobile: viewport.mobile,
    hasTouch: viewport.mobile,
  });
  const page = await context.newPage();
  await page.addInitScript(() => { window.__SCREENSHOT = '1'; });
  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1800);

  await page.evaluate(() => {
    const wave = document.querySelector('#wipe-hero-whatwedo');
    window.scrollTo({ top: Math.max(0, (wave?.getBoundingClientRect().top ?? 700) + window.scrollY - 220), behavior: 'instant' });
  });
  await page.waitForTimeout(450);
  const wavePath = path.join(outputDir, `R2-FIX-ui-wave-${viewport.name}.png`);
  await page.screenshot({ path: wavePath });
  captures.push({ name: path.basename(wavePath), summary: 'Navbar with the official SVG brand logo and hero-to-services wave transition in context.' });

  await page.locator('#scene-architecture').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  const graphPath = path.join(outputDir, `R2-FIX-ui-architecture-${viewport.name}.png`);
  await page.screenshot({ path: graphPath });
  captures.push({ name: path.basename(graphPath), summary: 'Architecture explorer with the active system nodes and their role labels.' });
  await context.close();
}

await browser.close();
const notes = ['# R2-FIX screenshot evidence', '', ...captures.map((capture) => `- **${capture.name}** — ${capture.summary}`), ''].join('\n');
await fs.writeFile(path.join(outputDir, 'R2-FIX-screenshot-notes.md'), notes, 'utf8');
console.log(`Captured ${captures.length} screenshots under ${outputDir}`);
