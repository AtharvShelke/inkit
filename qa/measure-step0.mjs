import { chromium } from 'playwright';

async function measure() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const viewports = [
    { name: '1440', width: 1440, height: 900 },
    { name: '1920', width: 1920, height: 1080 },
    { name: '390', width: 390, height: 844 },
  ];

  const results = {};

  for (const vp of viewports) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    const data = await page.evaluate((vp) => {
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

      // Accurate line count via Range getClientRects
      let h1Lines = 0;
      if (h1) {
        const range = document.createRange();
        range.selectNodeContents(h1);
        const rects = Array.from(range.getClientRects());
        // Deduplicate rects that share approx same top
        const uniqueTops = [];
        rects.forEach(r => {
          if (!uniqueTops.some(t => Math.abs(t - r.top) < 6)) {
            uniqueTops.push(r.top);
          }
        });
        h1Lines = uniqueTops.length || 1;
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
      const diffNavLeft = Math.round((navLeft - heroTextLeft) * 10) / 10;
      const diffNavLogoLeft = Math.round((navLogoLeft - heroTextLeft) * 10) / 10;

      return {
        viewport: `${vp.width}x${vp.height}`,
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
          isSeamPresent: heroBg !== bodyBg,
        },
        alignment: {
          navPillLeft: navLeft,
          navLogoLeft: navLogoLeft,
          heroTextLeft: heroTextLeft,
          diffNavPillVsHeroText: diffNavLeft,
          diffNavLogoVsHeroText: diffNavLogoLeft,
        },
        boxes: {
          navPill: navPillBox,
          eyebrow: eyebrowBox,
          h1: h1Box,
          subcopy: subcopyBox,
          ctas: ctasBox,
          trust: trustBox,
          visual: visualBox,
        },
        overflow: {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          hasHorizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        }
      };
    }, vp.height);

    results[vp.name] = data;
    await page.close();
  }

  await browser.close();
  console.log(JSON.stringify(results, null, 2));
}

measure().catch(console.error);
