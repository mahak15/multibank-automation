const { test, expect } = require('@playwright/test');

test('Verify https://trade.multibank.io/ is accessible', async ({ page }) => {
  const response = await page.goto('https://trade.multibank.io/', {
    waitUntil: 'domcontentloaded',
    timeout: 15000,
  });

  expect(response).not.toBeNull();
  expect(response.status()).toBe(200);

  const title = await page.title();
  console.log(`Page title: "${title}"`);
  console.log(`Response status: ${response.status()}`);
  console.log(`URL after navigation: ${page.url()}`);

  expect(page.url()).toContain('mb.io');
});
