import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'fs';
import path from 'path';

const routes = [
  '/',
  '/services',
  '/case-study',
  '/about-us',
  '/contact-us'
];

async function runMultiRouteAxe() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const results = {};
  let totalSeriousOrCritical = 0;

  for (const route of routes) {
    console.log(`Auditing ${route}...`);
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto(`http://localhost:3001${route}`, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(1000);

    const axeResult = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    const seriousCritical = axeResult.violations.filter(v => v.impact === 'critical' || v.impact === 'serious');
    totalSeriousOrCritical += seriousCritical.length;

    results[route] = {
      totalViolations: axeResult.violations.length,
      seriousOrCritical: seriousCritical.length,
      violations: axeResult.violations.map(v => ({
        id: v.id,
        impact: v.impact,
        description: v.description,
        helpUrl: v.helpUrl,
        nodesCount: v.nodes.length,
        targets: v.nodes.slice(0, 3).map(n => n.target)
      }))
    };

    console.log(`  -> ${route}: ${axeResult.violations.length} total violations, ${seriousCritical.length} critical/serious`);
    await context.close();
  }

  await browser.close();

  fs.mkdirSync('qa/screens/phase-14', { recursive: true });
  fs.mkdirSync('qa/screens/phase14', { recursive: true });
  fs.writeFileSync('qa/screens/phase-14/axe-report.json', JSON.stringify(results, null, 2));
  fs.writeFileSync('qa/screens/phase14/axe-report.json', JSON.stringify(results, null, 2));

  console.log(`\nCompleted axe-core audit across ${routes.length} routes.`);
  console.log(`Total critical/serious violations: ${totalSeriousOrCritical}`);
}

runMultiRouteAxe().catch(console.error);
