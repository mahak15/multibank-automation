const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://mb.io/en';

const EXPECTED_NAV_ITEMS = [
  { text: 'Explore', href: '/en/explore' },
  { text: 'Features', href: '/en/features' },
  { text: 'Company', href: '/en/company' },
  { text: '$MBG', href: 'https://token.multibankgroup.com/en' },
  { text: 'Sign in', href: 'https://trade.mb.io/login' },
  { text: 'Sign up', href: 'https://trade.mb.io/register' },
];

async function dismissOverlays(page) {
  await page.evaluate(() => {
    const moePush = document.getElementById('moe-push-div');
    if (moePush) moePush.remove();
    document.querySelectorAll('[class*="moe-"]').forEach(el => el.remove());
  });
}

test.describe('Navigation & Layout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);
    await dismissOverlays(page);
  });

  test('Top navigation menu displays correctly with all expected options', async ({ page }) => {
    const header = page.locator('header').first();
    await expect(header).toBeVisible();

    for (const item of EXPECTED_NAV_ITEMS) {
      const link = header.locator(`a:has-text("${item.text}")`).first();
      await expect(link, `Nav item "${item.text}" should be present`).toBeAttached();
    }
  });

  test('Navigation items link to appropriate destinations', async ({ page }) => {
    const header = page.locator('header').first();

    for (const item of EXPECTED_NAV_ITEMS) {
      const link = header.locator(`a:has-text("${item.text}")`).first();
      const href = await link.getAttribute('href');
      expect(href, `"${item.text}" should link to ${item.href}`).toBe(item.href);
    }
  });

  test('Explore link navigates to the Explore page', async ({ page }) => {
    await page.click('header a:has-text("Explore")');
    await page.waitForURL('**/explore**');
    await expect(page.locator('h1')).toContainText('Markets at your fingertips');
  });

  test('Features link navigates to the Features page', async ({ page }) => {
    await page.click('header a:has-text("Features")');
    await page.waitForURL('**/features**');
    await expect(page.locator('h1')).toBeVisible();
  });

  test('Company link navigates to the Company page', async ({ page }) => {
    await page.click('header a:has-text("Company")');
    await page.waitForURL('**/company**');
    await expect(page.locator('h1')).toContainText('Why MultiBank Group');
  });

});
