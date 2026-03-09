const { test, expect } = require('@playwright/test');

const HOME_URL = 'https://mb.io/en';
const EXPLORE_URL = 'https://mb.io/en/explore';
const COMPANY_URL = 'https://mb.io/en/company';

test.describe('Content Validation - Marketing Banners', () => {
  test('Homepage hero banner section is displayed', async ({ page }) => {
    await page.goto(HOME_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);

    const heroHeading = page.locator('h3:has-text("Crypto for everyone")');
    await expect(heroHeading).toBeVisible();

    const heroSubtext = page.getByText('Simple, secure and speedy');
    await expect(heroSubtext).toBeVisible();
  });

  test('Khabib promotional banner is displayed on homepage', async ({ page }) => {
    await page.goto(HOME_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);

    const khabibSection = page.locator('section:has(h3:has-text("Unblemished. Unstoppable. United."))');
    await khabibSection.scrollIntoViewIfNeeded();
    await expect(khabibSection).toBeVisible();

    const bannerText = await khabibSection.textContent();
    expect(bannerText).toContain('$MBG Token');
  });

  test('Homepage displays "Catch your next trade" marketing section with categories', async ({ page }) => {
    await page.goto(HOME_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);

    const tradeSection = page.locator('section:has(h3:has-text("Catch your next trade"))');
    await expect(tradeSection).toBeAttached();

    const topGainers = tradeSection.locator('h2:has-text("Top Gainers")');
    await expect(topGainers).toBeAttached();

    const trendingNow = tradeSection.locator('h2:has-text("Trending Now")');
    await expect(trendingNow).toBeAttached();

    const topLosers = tradeSection.locator('h2:has-text("Top Losers")');
    await expect(topLosers).toBeAttached();
  });

  test('Explore page displays promotional banners at the top', async ({ page }) => {
    await page.goto(EXPLORE_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);

    const earnBanner = page.locator('img[alt="Earn rewards"]');
    await expect(earnBanner).toBeAttached();

    const instantBuyBanner = page.locator('img[alt="Instant buy crypto"]');
    await expect(instantBuyBanner).toBeAttached();

    const depositBanner = page.locator('img[alt="Deposit funds"]');
    await expect(depositBanner).toBeAttached();
  });
});

test.describe('Content Validation - Download Section', () => {
  test('Homepage has a Download the app link', async ({ page }) => {
    await page.goto(HOME_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);

    const downloadLink = page.locator('a:has-text("Download the app")').first();
    await expect(downloadLink).toBeVisible();

    const href = await downloadLink.getAttribute('href');
    expect(href).toContain('mbio.go.link');
  });

  test('Explore page has a Download the app link in the trading section', async ({ page }) => {
    await page.goto(EXPLORE_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);

    const downloadLink = page.locator('a:has-text("Download the app")').first();
    await expect(downloadLink).toBeAttached();

    const href = await downloadLink.getAttribute('href');
    expect(href).toContain('mbio.go.link');
  });

  test('Download link resolves to a valid app store redirect', async ({ request }) => {
    const response = await request.get('https://mbio.go.link/6OW91', {
      maxRedirects: 0,
    });
    const status = response.status();
    expect([200, 301, 302, 303, 307, 308]).toContain(status);
  });
});

test.describe('Content Validation - About Us / Why MultiBank Group', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(COMPANY_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);
  });

  test('Company page renders with correct main heading', async ({ page }) => {
    const mainHeading = page.locator('h1:has-text("Why MultiBank Group")');
    await expect(mainHeading).toBeVisible();
  });

  test('Company page displays key statistics', async ({ page }) => {
    const pageText = await page.textContent('body');

    expect(pageText).toContain('$2 trillion');
    expect(pageText).toContain('Annual turnover');

    expect(pageText).toContain('2,000,000+');
    expect(pageText).toContain('Customers worldwide');

    expect(pageText).toContain('25+');
    expect(pageText).toContain('Offices globally');
  });

  test('Company page renders "A tradition of global leadership" section', async ({ page }) => {
    const heading = page.locator('h2:has-text("A tradition of global leadership")');
    await expect(heading).toBeVisible();

    const paragraph = page.getByText('Founded in 2005');
    await expect(paragraph).toBeAttached();
  });

  test('Company page renders "Innovation with purpose" section', async ({ page }) => {
    const heading = page.locator('h2:has-text("Innovation with purpose")');
    await expect(heading).toBeVisible();

    const paragraph = page.getByText('technology should simplify finance');
    await expect(paragraph).toBeAttached();
  });

  test('Company page renders "Integrity built into every decision" section', async ({ page }) => {
    const heading = page.locator('h2:has-text("Integrity built into every decision")');
    await expect(heading).toBeVisible();

    const paragraph = page.getByText('Trust is earned through consistent action');
    await expect(paragraph).toBeAttached();
  });

  test('Company page renders "The strength behind MultiBank Group" section', async ({ page }) => {
    const heading = page.locator('h3:has-text("The strength behind MultiBank Group")');
    await expect(heading).toBeVisible();

    const pageText = await page.textContent('body');
    expect(pageText).toContain('Regulation at our core');
    expect(pageText).toContain('Proven track record');
    expect(pageText).toContain('Secure & trusted');
  });

  test('Company page renders "Community & Media" section', async ({ page }) => {
    const heading = page.locator('h3:has-text("Community & Media")');
    await expect(heading).toBeVisible();

    const subHeading = page.locator('h2:has-text("The latest news and discussions")');
    await expect(subHeading).toBeAttached();
  });

});
