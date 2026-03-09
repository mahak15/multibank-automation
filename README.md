# MultiBank Automation - Playwright Test Suite

Automated UI tests for [https://trade.multibank.io](https://trade.multibank.io/) (mb.io) using Playwright with JavaScript.

## Prerequisites

- **Node.js** v18 or higher — [Download](https://nodejs.org/)
- **npm** (comes bundled with Node.js)

Verify your installation:

```bash
node -v
npm -v
```

## Setup

1. **Clone or navigate to the project directory:**

   ```bash
   cd MultiBank-Automation
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Install Playwright browsers:**

   ```bash
   npx playwright install chromium
   ```

## Running Tests

**Run all tests (headless):**

```bash
npm test
```

**Run with detailed list output:**

```bash
npx playwright test --reporter=list
```

**Run a specific test file:**

```bash
npx playwright test tests/url-check.spec.js
npx playwright test tests/navigation.spec.js
npx playwright test tests/trading.spec.js
npx playwright test tests/content-validation.spec.js
```

**Run tests in headed mode (opens browser UI):**

```bash
npx playwright test --headed
```

**Run with Playwright UI mode (interactive):**

```bash
npx playwright test --ui
```

## Test Suite Overview

| File | Area | What It Covers |
|------|------|----------------|
| `url-check.spec.js` | Smoke Test | Verifies `https://trade.multibank.io/` is accessible and returns HTTP 200 |
| `navigation.spec.js` | Navigation & Layout | Top nav menu items (Explore, Features, Company, $MBG, Sign in, Sign up) are present, correctly linked, and navigate to the right pages |
| `trading.spec.js` | Trading Functionality | Spot market section, category tabs (Hot/Gainers/Losers), trading pairs (BTC, ETH, SOL, etc.), price data, and market sentiment |
| `content-validation.spec.js` | Content Validation | Marketing banners (hero, Khabib promo, Catch your next trade), promotional banners on Explore page, download app links, and the full "Why MultiBank Group" company page |

### Test Counts

- **Smoke Test (URL Check)** — 1 test
- **Navigation & Layout** — 5 tests
- **Trading Functionality** — 7 tests
- **Content Validation** — 14 tests
- **Total** — 27 tests

### Detailed Test List

#### `url-check.spec.js` (1 test)
- Verify `https://trade.multibank.io/` is accessible

#### `navigation.spec.js` (5 tests)
- Top navigation menu displays correctly with all expected options
- Navigation items are functional and link to appropriate destinations
- Explore link navigates to the Explore page
- Features link navigates to the Features page
- Company link navigates to the Company page

#### `trading.spec.js` (7 tests)
- Spot trading section is visible with correct heading
- Trading category tabs (Hot, Gainers, Losers) are displayed
- Trading pairs are displayed in the spot market section
- Each trading pair shows symbol, name, and links to detail page
- Trading pair displays price data (dollar amount)
- Switching category tabs updates the view
- Market sentiment section is displayed

#### `content-validation.spec.js` (14 tests)
- Homepage hero banner section is displayed
- Khabib promotional banner is displayed on homepage
- Homepage displays "Catch your next trade" marketing section with categories
- Explore page displays promotional banners at the top
- Homepage has a Download the app link
- Explore page has a Download the app link in the trading section
- Download link resolves to a valid app store redirect
- Company page renders with correct main heading
- Company page displays key statistics ($2 trillion, 2,000,000+, 25+)
- Company page renders "A tradition of global leadership" section
- Company page renders "Innovation with purpose" section
- Company page renders "Integrity built into every decision" section
- Company page renders "The strength behind MultiBank Group" section
- Company page renders "Community & Media" section

## Project Structure

```
MultiBank-Automation/
├── README.md
├── package.json
├── playwright.config.js
└── tests/
    ├── url-check.spec.js
    ├── navigation.spec.js
    ├── trading.spec.js
    └── content-validation.spec.js
```

## Configuration

The Playwright configuration is defined in `playwright.config.js`:

- **Browser:** Chromium
- **Headless:** Yes (default)
- **Viewport:** 1440 x 900
- **Timeout:** 60 seconds per test
- **Retries:** 1 (handles occasional network flakiness)
- **Screenshots:** Captured on failure

## Viewing Test Reports

After a test run, generate and open the HTML report:

```bash
npx playwright show-report
```

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `Executable doesn't exist` error | Run `npx playwright install chromium` |
| Tests timing out | Check your internet connection; the site is live and requires network access |
| `PLAYWRIGHT_BROWSERS_PATH` conflict | Run `unset PLAYWRIGHT_BROWSERS_PATH` before tests |
| MoEngage popup blocking clicks | Already handled in test code; overlay is dismissed automatically |
