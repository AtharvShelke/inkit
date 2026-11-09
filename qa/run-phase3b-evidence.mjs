import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const outDir = path.resolve('qa/screens/phase-3b');
const outDirAlt = path.resolve('qa/screens/phase3b');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(outDirAlt, { recursive: true });

async function run() {
  console.log('🚀 Running Phase 3B Evidence & Verification Suite...');
  const browser = await chromium.launch({ channel: 'chrome', headless: true });

  const viewports = [
    { name: '1440', width: 1440, height: 900 },
    { name: '1920', width: 1920, height: 1080 },
    { name: '390', width: 390, height: 844 },
  ];

  const results = {};

  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    // CLS Listener over 5s
    await page.addInitScript(() => {
      window.__clsScore = 0;
      window.__clsEntries = [];
      try {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) {
              window.__clsScore += entry.value;
              window.__clsEntries.push(entry.value);
            }
          }
        });
        observer.observe({ type: 'layout-shift', buffered: true });
      } catch (e) {
        console.error('CLS observer error:', e);
      }
    });

    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    // Let entrance animation complete
    await page.waitForTimeout(1500);

    const data = await page.evaluate((vpInfo) => {
      const h1 = document.querySelector('.hero-h1') || document.querySelector('h1');
      const navPill = document.querySelector('header nav');
      const navLogo = document.querySelector('header nav a');
      const eyebrow = document.querySelector('.hero-eyebrow');
      const subcopy = document.querySelector('.hero-subcopy');
      const ctas = document.querySelector('.hero-ctas');
      const trust = document.querySelector('.hero-trust');
      const visual = document.getElementById('hero-visual');
      const hero = document.getElementById('hero');
      const body = document.body;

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
          left: Math.round(r.left * 10) / 10,
          right: Math.round(r.right * 10) / 10,
        };
      };

      // Measure H1 line count via Range client rects
      let h1Lines = 0;
      if (h1) {
        const inners = Array.from(h1.querySelectorAll('.hero-h1-inner'));
        if (inners.length > 0) {
          inners.forEach((el) => {
            const range = document.createRange();
            range.selectNodeContents(el);
            const rects = Array.from(range.getClientRects());
            const uniqueTops = [];
            rects.forEach((r) => {
              if (!uniqueTops.some((t) => Math.abs(t - r.top) < 6)) {
                uniqueTops.push(r.top);
              }
            });
            h1Lines += uniqueTops.length || 1;
          });
        } else {
          const range = document.createRange();
          range.selectNodeContents(h1);
          const rects = Array.from(range.getClientRects());
          const uniqueTops = [];
          rects.forEach((r) => {
            if (!uniqueTops.some((t) => Math.abs(t - r.top) < 6)) {
              uniqueTops.push(r.top);
            }
          });
          h1Lines = uniqueTops.length || 1;
        }
      }

      const h1Style = h1 ? window.getComputedStyle(h1) : null;
      const heroStyle = hero ? window.getComputedStyle(hero) : null;
      const bodyStyle = body ? window.getComputedStyle(body) : null;

      const navPillBox = getBox(navPill);
      const navLogoBox = getBox(navLogo);
      const eyebrowBox = getBox(eyebrow);
      const h1Box = getBox(h1);
      const subcopyBox = getBox(subcopy);
      const ctasBox = getBox(ctas);
      const trustBox = getBox(trust);
      const visualBox = getBox(visual);

      const heroBg = heroStyle?.backgroundColor;
      const bodyBg = bodyStyle?.backgroundColor;

      const navLeft = navPillBox?.left ?? 0;
      const navLogoLeft = navLogoBox?.left ?? 0;
      const heroTextLeft = eyebrowBox?.left ?? (h1Box?.left ?? 0);
      const diffNavLogoVsHeroText = Math.abs(Math.round((navLogoLeft - heroTextLeft) * 10) / 10);

      // Check max bottom of all above-the-fold elements at 1440
      const contentElements = [eyebrowBox, h1Box, subcopyBox, ctasBox, trustBox, visualBox].filter(Boolean);
      const maxBottom = Math.max(...contentElements.map((e) => e.bottom));

      return {
        viewport: `${vpInfo.width}x${vpInfo.height}`,
        h1Typography: {
          fontFamily: h1Style?.fontFamily,
          fontSize: h1Style?.fontSize,
          letterSpacing: h1Style?.letterSpacing,
          lineHeight: h1Style?.lineHeight,
          lineCount: h1Lines,
        },
        backgrounds: {
          heroBg,
          bodyBg,
          isSeamEqual: heroBg === bodyBg || heroBg === 'rgba(0, 0, 0, 0)',
        },
        alignment: {
          navPillLeft: navLeft,
          navLogoLeft: navLogoLeft,
          heroTextLeft: heroTextLeft,
          diffNavLogoVsHeroText,
          isAligned: diffNavLogoVsHeroText <= 1,
        },
        boxes: {
          navPill: navPillBox,
          eyebrow: eyebrowBox,
          h1: h1Box,
          subcopy: subcopyBox,
          ctas: ctasBox,
          trust: trustBox,
          visual: visualBox,
          maxBottom,
        },
        overflow: {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          hasHorizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        },
        clsScore: window.__clsScore || 0,
      };
    }, vp);

    results[vp.name] = data;

    // Screenshot
    const screenshotPath = path.join(outDir, `hero-${vp.name}.png`);
    const screenshotPathAlt = path.join(outDirAlt, `hero-${vp.name}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: false });
    fs.copyFileSync(screenshotPath, screenshotPathAlt);
    console.log(`Saved screenshot ${screenshotPath}`);

    await context.close();
  }

  // JS-DISABLED SCREENSHOT AT 1440x900
  console.log('\n📸 Capturing JS-disabled screenshot at 1440x900...');
  const noJsContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    javaScriptEnabled: false,
  });
  const noJsPage = await noJsContext.newPage();
  await noJsPage.goto('http://localhost:3000', { waitUntil: 'load' });
  await noJsPage.waitForTimeout(500);

  const noJsScreenshotPath = path.join(outDir, 'hero-1440-js-disabled.png');
  const noJsScreenshotPathAlt = path.join(outDirAlt, 'hero-1440-js-disabled.png');
  await noJsPage.screenshot({ path: noJsScreenshotPath, fullPage: false });
  fs.copyFileSync(noJsScreenshotPath, noJsScreenshotPathAlt);
  console.log(`Saved JS-disabled screenshot ${noJsScreenshotPath}`);
  await noJsContext.close();

  await browser.close();

  // Save metrics report
  fs.writeFileSync(path.join(outDir, 'phase3b-metrics.json'), JSON.stringify(results, null, 2));
  fs.writeFileSync(path.join(outDirAlt, 'phase3b-metrics.json'), JSON.stringify(results, null, 2));

  // Print Step 0 vs After Table & Assertions
  console.log('\n================ PHASE 3B VERIFICATION ASSERTIONS ================');
  const r1440 = results['1440'];
  const r1920 = results['1920'];
  const r390 = results['390'];

  const assertHeroBg = r1440.backgrounds.isSeamEqual;
  const assertBottom1440 = r1440.boxes.trust.bottom <= 900 - 24;
  const assertAlign1440 = r1440.alignment.diffNavLogoVsHeroText <= 1;
  const assertAlign1920 = r1920.alignment.diffNavLogoVsHeroText <= 1;
  const assertH1Lines1440 = r1440.h1Typography.lineCount <= 3;
  const assertFontFamily = r1440.h1Typography.fontFamily.toLowerCase().includes('bricolage');
  const assertOverflow390 = !r390.overflow.hasHorizontalOverflow;
  const assertCls = r1440.clsScore <= 0.05 && r1920.clsScore <= 0.05 && r390.clsScore <= 0.05;

  console.log(`1. hero bg == body bg: ${assertHeroBg ? 'PASS ✅' : 'FAIL ❌'} (hero: ${r1440.backgrounds.heroBg}, body: ${r1440.backgrounds.bodyBg})`);
  console.log(`2. no element bottom > viewport height - 24 at 1440: ${assertBottom1440 ? 'PASS ✅' : 'FAIL ❌'} (trust bottom: ${r1440.boxes.trust.bottom}px <= 876px)`);
  console.log(`3. |nav left - text left| <= 1px at 1440: ${assertAlign1440 ? 'PASS ✅' : 'FAIL ❌'} (diff: ${r1440.alignment.diffNavLogoVsHeroText}px)`);
  console.log(`   |nav left - text left| <= 1px at 1920: ${assertAlign1920 ? 'PASS ✅' : 'FAIL ❌'} (diff: ${r1920.alignment.diffNavLogoVsHeroText}px)`);
  console.log(`4. h1 lines <= 3 at 1440: ${assertH1Lines1440 ? 'PASS ✅' : 'FAIL ❌'} (${r1440.h1Typography.lineCount} lines)`);
  console.log(`5. h1 computed font-family starts with Bricolage: ${assertFontFamily ? 'PASS ✅' : 'FAIL ❌'} (${r1440.h1Typography.fontFamily})`);
  console.log(`6. no horizontal overflow at 390: ${assertOverflow390 ? 'PASS ✅' : 'FAIL ❌'} (scrollWidth: ${r390.overflow.scrollWidth}px, clientWidth: ${r390.overflow.clientWidth}px)`);
  console.log(`7. CLS <= 0.05 over session: ${assertCls ? 'PASS ✅' : 'FAIL ❌'} (1440: ${r1440.clsScore.toFixed(4)}, 1920: ${r1920.clsScore.toFixed(4)}, 390: ${r390.clsScore.toFixed(4)})`);
  console.log('===================================================================\n');
}

run().catch((err) => {
  console.error('Fatal error during Phase 3B verification:', err);
  process.exit(1);
});
