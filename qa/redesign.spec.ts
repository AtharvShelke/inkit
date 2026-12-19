import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = [
  '/', '/services', '/services/sap-s-4-hana', '/products', '/products/chatink',
  '/products/sapblox', '/about-us', '/our-story', '/gcc', '/case-study',
  '/case-study/sunshine-coast-university-case-study', '/blog',
  '/blog/maximizing-performance-a-guide-to-implementing-an-effective-performance-management-system',
  '/careers', '/life-at-inkit', '/gallery', '/contact-us', '/privacy-policy',
  '/terms-and-conditions', '/docs', '/docs/chatink', '/docs/chatink/getting-started',
  '/docs/chatink/architecture', '/docs/chatink/configuration', '/docs/chatink/api-reference',
  '/docs/sapblox', '/docs/sapblox/getting-started', '/docs/sapblox/architecture',
  '/docs/sapblox/configuration', '/docs/sapblox/api-reference',
];
const sizes = [360, 390, 768, 1024, 1440, 1920];

test.use({ reducedMotion: 'reduce' });

test('public pages remain readable at six viewport widths', async ({ page }) => {
  test.setTimeout(240_000);
  const failures: string[] = [];
  for (const route of routes) {
    const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
    if (!response?.ok()) failures.push(route + ' HTTP ' + response?.status());
    await page.locator('h1').first().waitFor({ state: 'visible', timeout: 15000 }).catch(() => failures.push(route + ' missing visible heading'));
    for (const width of sizes) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2);
      if (overflow) failures.push(route + ' overflow at ' + width);
    }
  }
  expect(failures).toEqual([]);
});

test('menu, keyboard, and connected capability exploration', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open Navigation Menu' }).click();
  await expect(page.getByRole('dialog', { name: 'Navigation Menu' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Navigation Menu' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Open Navigation Menu' })).toBeFocused();
  await page.locator('.ecosystem-network button').nth(1).click();
  await expect(page.locator('.ecosystem-detail h3')).toHaveText('Core ERP & Platform');
  await expect(page.locator('.ecosystem-network button').nth(1)).toHaveAttribute('aria-pressed', 'true');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.getByRole('button', { name: 'Services', exact: true }).click();
  await expect(page.getByRole('link', { name: 'ERP and Finance' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Services', exact: true })).toBeFocused();
});

test('consultation and newsletter use existing API request contracts', async ({ page }) => {
  await page.goto('/contact-us?mode=consultation');
  await page.getByRole('tab', { name: 'Book Consultation' }).click();
  await page.locator('#consult-name').fill('QA Enterprise Contact');
  await page.locator('#consult-email').fill('qa@example.com');
  await page.locator('#consult-company').fill('QA Enterprise');
  await page.route('**/api/consultation', async (route) => {
    expect(route.request().method()).toBe('POST');
    expect(route.request().postDataJSON()).toMatchObject({ name: 'QA Enterprise Contact', email: 'qa@example.com', company: 'QA Enterprise' });
    await route.fulfill({ json: { message: 'Consultation verified' } });
  });
  await page.getByRole('button', { name: 'Request Consultation' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Consultation verified' })).toBeVisible();
  await page.route('**/api/newsletter', async (route) => {
    expect(route.request().method()).toBe('POST');
    expect(route.request().postDataJSON()).toMatchObject({ email: 'qa@example.com', source: 'footer' });
    await route.fulfill({ json: { message: 'Subscription verified' } });
  });
  await page.locator('#footer-newsletter-email').fill('qa@example.com');
  await page.getByRole('button', { name: 'Subscribe', exact: true }).click();
  await expect(page.locator('#footer-newsletter-feedback')).toHaveText('Subscription verified');
});

test('hero has accessible heading, mobile fallback and crawlable actions', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Engineering the future of enterprise.' })).toBeVisible();
  await expect(page.locator('#webgl')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Explore solutions' })).toHaveAttribute('href', '/services');
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(result.violations).toEqual([]);
});


test('lead and career endpoints reject missing required fields', async ({ request }) => {
  for (const endpoint of ['/api/contact', '/api/consultation', '/api/newsletter', '/api/careers']) {
    const response = await request.post(endpoint, { data: {} });
    expect(response.status(), endpoint).toBe(400);
    expect(await response.json()).toHaveProperty('error');
  }
});

test('core marketing pages pass automated contrast checks', async ({ page }) => {
  for (const route of ['/services', '/contact-us', '/blog', '/about-us', '/products/chatink']) {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    await page.locator('h1').first().waitFor();
    if (route === '/services') await expect(page.getByRole('link', { name: 'Open Full Service Blueprint' })).toBeVisible();
    const result = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
    expect(result.violations.map((violation) => violation.nodes.map((node) => node.target)), route).toEqual([]);
  }
});
