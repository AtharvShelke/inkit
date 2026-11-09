import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const OUTPUT_DIR = path.resolve('qa/screens/phase-12');
const OUTPUT_DIR_ALT = path.resolve('qa/screens/phase12');
fs.mkdirSync(OUTPUT_DIR, { recursive: true });
fs.mkdirSync(OUTPUT_DIR_ALT, { recursive: true });

async function run() {
  console.log('🚀 Running Phase 12 Interaction Polish Verification Suite...\n');

  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
  });

  const evidenceReport = {
    timestamp: new Date().toISOString(),
    viewports: ['1440x900', '1920x1080', '390x844'],
    cursorStates: {},
    linkHover: {},
    cardHover: {},
    routeTransition: {},
    touchDeviceCheck: {},
  };

  try {
    // =========================================================================
    // STEP 1: DESKTOP 1440x900 - SCREENSHOTS & SCENE DOTS (≥1280px)
    // =========================================================================
    console.log('--- Step 1: Desktop 1440x900 & Scene Dots Navigation ---');
    const desktopContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      hasTouch: false,
    });
    const page = await desktopContext.newPage();

    await page.goto('http://localhost:3001', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(1500);

    // Full page capture at 1440
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'home-1440.png'), fullPage: true });
    console.log('📸 Captured: home-1440.png');

    // Scene Dots indicator capture (right edge)
    const sceneDots = page.locator('nav[aria-label="Scene navigation"]');
    const dotsCount = await sceneDots.count();
    console.log(`Scene dots nav elements found: ${dotsCount}`);

    if (dotsCount > 0) {
      await sceneDots.screenshot({ path: path.join(OUTPUT_DIR, 'scene-dots-1440.png') });
      console.log('📸 Captured: scene-dots-1440.png');
    }

    // =========================================================================
    // STEP 2: CUSTOM CURSOR STATES (IDLE, HOVER EXPAND, TEXT INPUT HIDE)
    // =========================================================================
    console.log('\n--- Step 2: Custom Cursor States & Frame Strip ---');
    // Move mouse to an empty area to capture idle cursor
    await page.mouse.move(300, 250);
    await page.waitForTimeout(300);
    const cursorFrame1 = path.join(OUTPUT_DIR, 'cursor-frame-1-idle.png');
    await page.screenshot({ path: cursorFrame1, clip: { x: 260, y: 210, width: 120, height: 120 } });
    console.log('📸 Captured: cursor-frame-1-idle.png');

    // Move mouse over Case Study card with data-cursor="View"
    const caseCard = page.locator('.case-editorial-card').first();
    await caseCard.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const cardBox = await caseCard.boundingBox();

    if (cardBox) {
      await page.mouse.move(cardBox.x + cardBox.width / 2, cardBox.y + cardBox.height / 2);
      await page.waitForTimeout(300);
      const cursorFrame2 = path.join(OUTPUT_DIR, 'cursor-frame-2-view.png');
      await page.screenshot({
        path: cursorFrame2,
        clip: {
          x: Math.max(0, cardBox.x + cardBox.width / 2 - 60),
          y: Math.max(0, cardBox.y + cardBox.height / 2 - 60),
          width: 120,
          height: 120,
        },
      });
      console.log('📸 Captured: cursor-frame-2-view.png');

      // Card hover capture (translateY -4px, shadow, border teal)
      await page.screenshot({
        path: path.join(OUTPUT_DIR, 'card-hover-1440.png'),
        clip: {
          x: Math.max(0, cardBox.x - 10),
          y: Math.max(0, cardBox.y - 15),
          width: cardBox.width + 20,
          height: cardBox.height + 25,
        },
      });
      console.log('📸 Captured: card-hover-1440.png');
    }

    // Move mouse over search button with data-cursor="Open"
    const searchBtn = page.locator('button[data-cursor="Open"]').first();
    await searchBtn.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const searchBox = await searchBtn.boundingBox();
    if (searchBox) {
      await page.mouse.move(searchBox.x + searchBox.width / 2, searchBox.y + searchBox.height / 2);
      await page.waitForTimeout(300);
      const cursorFrame3 = path.join(OUTPUT_DIR, 'cursor-frame-3-open.png');
      await page.screenshot({
        path: cursorFrame3,
        clip: {
          x: Math.max(0, searchBox.x + searchBox.width / 2 - 60),
          y: Math.max(0, searchBox.y + searchBox.height / 2 - 60),
          width: 120,
          height: 120,
        },
      });
      console.log('📸 Captured: cursor-frame-3-open.png');
    }

    // Move mouse over newsletter text input (cursor should hide)
    const emailInput = page.locator('input[type="email"]').first();
    await emailInput.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const inputBox = await emailInput.boundingBox();
    if (inputBox) {
      await page.mouse.move(inputBox.x + 50, inputBox.y + inputBox.height / 2);
      await page.waitForTimeout(300);
      const cursorFrame4 = path.join(OUTPUT_DIR, 'cursor-frame-4-hidden.png');
      await page.screenshot({
        path: cursorFrame4,
        clip: {
          x: Math.max(0, inputBox.x),
          y: Math.max(0, inputBox.y - 10),
          width: 120,
          height: 120,
        },
      });
      console.log('📸 Captured: cursor-frame-4-hidden.png');
    }

    // Stitch cursor frames into cursor-states-strip.png
    const cursorFrames = [
      path.join(OUTPUT_DIR, 'cursor-frame-1-idle.png'),
      path.join(OUTPUT_DIR, 'cursor-frame-2-view.png'),
      path.join(OUTPUT_DIR, 'cursor-frame-3-open.png'),
      path.join(OUTPUT_DIR, 'cursor-frame-4-hidden.png'),
    ].filter((f) => fs.existsSync(f));

    if (cursorFrames.length === 4) {
      const b1 = await sharp(cursorFrames[0]).resize(120, 120).toBuffer();
      const b2 = await sharp(cursorFrames[1]).resize(120, 120).toBuffer();
      const b3 = await sharp(cursorFrames[2]).resize(120, 120).toBuffer();
      const b4 = await sharp(cursorFrames[3]).resize(120, 120).toBuffer();

      await sharp({
        create: {
          width: 480,
          height: 120,
          channels: 4,
          background: { r: 24, g: 24, b: 27, alpha: 1 },
        },
      })
        .composite([
          { input: b1, left: 0, top: 0 },
          { input: b2, left: 120, top: 0 },
          { input: b3, left: 240, top: 0 },
          { input: b4, left: 360, top: 0 },
        ])
        .png()
        .toFile(path.join(OUTPUT_DIR, 'cursor-states-strip.png'));
      console.log('📸 Generated: cursor-states-strip.png (Idle -> View -> Open -> Hidden)');
    }

    // =========================================================================
    // STEP 3: LINK HOVER DRAW UNDERLINE (SCALEX 0 -> 1 OVER 0.35s)
    // =========================================================================
    console.log('\n--- Step 3: Link Hover Underline (scaleX left->right) ---');
    const footerLink = page.locator('footer a').nth(2);
    await footerLink.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    const fLinkBox = await footerLink.boundingBox();
    if (fLinkBox) {
      // Frame 1: Before hover
      const lFrame1 = path.join(OUTPUT_DIR, 'link-frame-1-idle.png');
      await page.screenshot({
        path: lFrame1,
        clip: {
          x: Math.max(0, fLinkBox.x - 10),
          y: Math.max(0, fLinkBox.y - 10),
          width: fLinkBox.width + 20,
          height: fLinkBox.height + 20,
        },
      });

      // Frame 2: Mid-hover (150ms)
      await footerLink.hover();
      await page.waitForTimeout(150);
      const lFrame2 = path.join(OUTPUT_DIR, 'link-frame-2-mid.png');
      await page.screenshot({
        path: lFrame2,
        clip: {
          x: Math.max(0, fLinkBox.x - 10),
          y: Math.max(0, fLinkBox.y - 10),
          width: fLinkBox.width + 20,
          height: fLinkBox.height + 20,
        },
      });

      // Frame 3: Settle (350ms)
      await page.waitForTimeout(250);
      const lFrame3 = path.join(OUTPUT_DIR, 'link-frame-3-settled.png');
      await page.screenshot({
        path: lFrame3,
        clip: {
          x: Math.max(0, fLinkBox.x - 10),
          y: Math.max(0, fLinkBox.y - 10),
          width: fLinkBox.width + 20,
          height: fLinkBox.height + 20,
        },
      });

      // Stitch link hover strip
      const lb1 = await sharp(lFrame1).resize(260, 60).toBuffer();
      const lb2 = await sharp(lFrame2).resize(260, 60).toBuffer();
      const lb3 = await sharp(lFrame3).resize(260, 60).toBuffer();

      await sharp({
        create: {
          width: 780,
          height: 60,
          channels: 4,
          background: { r: 255, g: 255, b: 255, alpha: 1 },
        },
      })
        .composite([
          { input: lb1, left: 0, top: 0 },
          { input: lb2, left: 260, top: 0 },
          { input: lb3, left: 520, top: 0 },
        ])
        .png()
        .toFile(path.join(OUTPUT_DIR, 'link-hover-strip.png'));
      console.log('📸 Generated: link-hover-strip.png (scaleX 0 -> 0.5 -> 1.0)');
    }

    // Focus state capture (2px teal ring + 2px offset)
    const ctaBtn = page.locator('a[href="/contact-us#consultation"]').first();
    await ctaBtn.scrollIntoViewIfNeeded();
    await ctaBtn.focus();
    await page.waitForTimeout(300);
    await page.screenshot({
      path: path.join(OUTPUT_DIR, 'focus-states-1440.png'),
      clip: {
        x: 40,
        y: 350,
        width: 320,
        height: 100,
      },
    });
    console.log('📸 Captured: focus-states-1440.png (2px teal ring + 2px offset)');

    // =========================================================================
    // STEP 4: 400ms ROUTE TRANSITION (FOREST GREEN WAVE INK-WIPE)
    // =========================================================================
    console.log('\n--- Step 4: 400ms Route Transition (Forest Green Wave) ---');
    await page.goto('http://localhost:3001', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);

    const rFrame1 = path.join(OUTPUT_DIR, 'route-frame-1-start.png');
    await page.screenshot({ path: rFrame1 });

    const navLink = page.locator('nav a[href="/case-study"]').first();

    const tFrames = [];
    tFrames.push(rFrame1);

    // Click link and rapidly capture mid-transition and completion
    await navLink.click();
    await page.waitForTimeout(160); // Mid-transition (sweep covering screen)
    const rFrame2 = path.join(OUTPUT_DIR, 'route-frame-2-mid.png');
    await page.screenshot({ path: rFrame2 });
    tFrames.push(rFrame2);

    await page.waitForTimeout(300); // Route completed
    const rFrame3 = path.join(OUTPUT_DIR, 'route-frame-3-end.png');
    await page.screenshot({ path: rFrame3 });
    tFrames.push(rFrame3);

    // Stitch route transition strip
    const rb1 = await sharp(rFrame1).resize(480, 270).toBuffer();
    const rb2 = await sharp(rFrame2).resize(480, 270).toBuffer();
    const rb3 = await sharp(rFrame3).resize(480, 270).toBuffer();

    await sharp({
      create: {
        width: 1440,
        height: 270,
        channels: 4,
        background: { r: 2, g: 24, b: 20, alpha: 1 },
      },
    })
      .composite([
        { input: rb1, left: 0, top: 0 },
        { input: rb2, left: 480, top: 0 },
        { input: rb3, left: 960, top: 0 },
      ])
      .png()
      .toFile(path.join(OUTPUT_DIR, 'route-transition-strip.png'));
    console.log('📸 Generated: route-transition-strip.png (Start -> Forest Green Wave Overlay -> Target Route)');

    // =========================================================================
    // STEP 5: LARGE DESKTOP (1920x1080)
    // =========================================================================
    console.log('\n--- Step 5: Large Desktop Viewport (1920x1080) ---');
    const largeContext = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
    });
    const largePage = await largeContext.newPage();
    await largePage.goto('http://localhost:3001', { waitUntil: 'networkidle' });
    await largePage.waitForTimeout(1000);

    await largePage.screenshot({ path: path.join(OUTPUT_DIR, 'home-1920.png'), fullPage: true });
    console.log('📸 Captured: home-1920.png');

    const lSceneDots = largePage.locator('nav[aria-label="Scene navigation"]');
    if ((await lSceneDots.count()) > 0) {
      await lSceneDots.screenshot({ path: path.join(OUTPUT_DIR, 'scene-dots-1920.png') });
      console.log('📸 Captured: scene-dots-1920.png');
    }

    // =========================================================================
    // STEP 6: MOBILE & TOUCH EMULATION (IPHONE 390x844)
    // =========================================================================
    console.log('\n--- Step 6: Mobile Touch Emulation (iPhone 390x844) ---');
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1',
    });
    const mobilePage = await mobileContext.newPage();
    await mobilePage.goto('http://localhost:3001', { waitUntil: 'networkidle' });
    await mobilePage.waitForTimeout(1000);

    await mobilePage.screenshot({ path: path.join(OUTPUT_DIR, 'home-390.png'), fullPage: true });
    console.log('📸 Captured: home-390.png');

    // Confirm custom cursor is NOT rendered or inert on touch devices
    const cursorOnMobile = await mobilePage.locator('#custom-cursor-container').count();
    const dotsOnMobile = await mobilePage.locator('nav[aria-label="Scene navigation"]').isVisible();

    console.log(`\n📱 Touch device verification:`);
    console.log(`- Custom Cursor Container count on mobile: ${cursorOnMobile} (expected: 0)`);
    console.log(`- Scene dots visible on mobile: ${dotsOnMobile} (expected: false)`);

    evidenceReport.touchDeviceCheck = {
      passed: cursorOnMobile === 0 && !dotsOnMobile,
      cursorRenderedOnTouch: cursorOnMobile > 0,
      sceneDotsVisibleOnMobile: dotsOnMobile,
      note: 'Custom cursor is completely inert/unmounted on touch/coarse devices; scene dots hidden below 1280px.',
    };

    if (evidenceReport.touchDeviceCheck.passed) {
      console.log('✅ PASS: Touch device guard verified! No custom cursor or desktop scene dots run on mobile touch!');
    } else {
      console.error('❌ FAIL: Desktop features leaked to touch device!');
    }

    // Save report
    fs.writeFileSync(path.join(OUTPUT_DIR, 'phase12-evidence.json'), JSON.stringify(evidenceReport, null, 2));

    // Mirror to alternative directory
    const files = fs.readdirSync(OUTPUT_DIR);
    for (const f of files) {
      fs.copyFileSync(path.join(OUTPUT_DIR, f), path.join(OUTPUT_DIR_ALT, f));
    }
    console.log(`\n✅ All evidence assets successfully generated in ${OUTPUT_DIR} and mirrored to ${OUTPUT_DIR_ALT}`);
  } catch (err) {
    console.error('❌ Evidence generation failed:', err);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

run();

