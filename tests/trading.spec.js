const { test, expect } = require('@playwright/test');

const EXPLORE_URL = 'https://mb.io/en/explore';

const EXPECTED_TRADING_PAIRS = [
  { symbol: 'MBG', name: 'MultiBank Group' },
  { symbol: 'BTC', name: 'Bitcoin' },
  { symbol: 'ETH', name: 'Ethereum' },
  { symbol: 'SOL', name: 'Solana' },
  { symbol: 'XRP', name: 'XRP' },
  { symbol: 'DOGE', name: 'Dogecoin' },
  { symbol: 'ADA', name: 'Cardano' },
  { symbol: 'TRX', name: 'TRON' },
  { symbol: 'LINK', name: 'Chainlink' },
  { symbol: 'BCH', name: 'Bitcoin Cash' },
  { symbol: 'AVAX', name: 'Avalanche' },
  { symbol: 'LTC', name: 'Litecoin' },
];

const CATEGORY_TABS = ['Hot', 'Gainers', 'Losers'];

test.describe('Trading Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(EXPLORE_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);
  });

  test('Spot trading section is visible with correct heading', async ({ page }) => {
    const spotHeading = page.locator('h2:has-text("Spot market")');
    await expect(spotHeading).toBeVisible();

    const subHeading = page.locator('h3:has-text("Today\'s top crypto prices")');
    await expect(subHeading).toBeVisible();
  });

  test('Trading category tabs (Hot, Gainers, Losers) are displayed', async ({ page }) => {
    for (const tab of CATEGORY_TABS) {
      const tabButton = page.locator(`button:has-text("${tab}")`).first();
      await expect(tabButton, `Tab "${tab}" should be visible`).toBeVisible();
    }
  });

  test('Trading pairs are displayed in the spot market section', async ({ page }) => {
    for (const pair of EXPECTED_TRADING_PAIRS) {
      const pairLink = page.locator(`a[href="/explore/${pair.symbol}"]`).first();
      await expect(pairLink, `Trading pair ${pair.symbol} should be present`).toBeAttached();
    }
  });

  test('Each trading pair shows symbol, name, and links to detail page', async ({ page }) => {
    for (const pair of EXPECTED_TRADING_PAIRS.slice(0, 5)) {
      const pairLink = page.locator(`a[href="/explore/${pair.symbol}"]`).first();
      const text = await pairLink.textContent();
      expect(text, `${pair.symbol} should display its symbol`).toContain(pair.symbol);
      expect(text, `${pair.symbol} should display its name`).toContain(pair.name);

      const href = await pairLink.getAttribute('href');
      expect(href).toBe(`/explore/${pair.symbol}`);
    }
  });

  test('Trading pair displays price data (dollar amount)', async ({ page }) => {
    const spotSection = page.locator('section:has(h2:has-text("Spot market"))');

    const pricePattern = /\$[\d,]+\.?\d*/;
    const sectionText = await spotSection.textContent();
    expect(sectionText).toMatch(pricePattern);
  });

  test('Switching category tabs updates the view', async ({ page }) => {
    const gainersTab = page.locator('button:has-text("Gainers")').first();
    await gainersTab.click();
    await page.waitForTimeout(1000);

    const pairLinks = page.locator('a[href^="/explore/"]');
    const count = await pairLinks.count();
    expect(count, 'Gainers tab should display trading pairs').toBeGreaterThan(0);

    const losersTab = page.locator('button:has-text("Losers")').first();
    await losersTab.click();
    await page.waitForTimeout(1000);

    const loserCount = await pairLinks.count();
    expect(loserCount, 'Losers tab should display trading pairs').toBeGreaterThan(0);
  });

  test('Market sentiment section is displayed', async ({ page }) => {
    const sentiment = page.locator('h3:has-text("Market sentiment")');
    await expect(sentiment).toBeVisible();
  });
});
