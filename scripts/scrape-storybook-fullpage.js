/**
 * E.ON Storybook Full-Page Scraper
 * Takes full-page screenshots of all documentation pages
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://storybook.web-ui.eon.com/eon/master/';
const OUTPUT_DIR = '/Users/jbc/eon-design-machine/scraped/storybook/screenshots';

async function main() {
  console.log('🎨 E.ON Storybook Full-Page Scraper\n');

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1600, height: 900 }
  });
  const page = await context.newPage();

  // Load navigation from previous scan
  const navPath = '/Users/jbc/eon-design-machine/scraped/storybook/navigation.json';
  let links = [];

  if (fs.existsSync(navPath)) {
    links = JSON.parse(fs.readFileSync(navPath, 'utf8'));
    console.log(`Loaded ${links.length} links from navigation.json`);
  } else {
    console.log('No navigation.json found, scanning...');
    await page.goto(BASE_URL + '?path=/docs/intro--docs', { waitUntil: 'networkidle' });
    await page.waitForTimeout(5000);

    // Expand all
    let count = 0;
    while (count < 50) {
      const btn = await page.$('button[aria-expanded="false"]');
      if (!btn) break;
      await btn.click().catch(() => {});
      await page.waitForTimeout(150);
      count++;
    }

    await page.waitForTimeout(2000);

    links = await page.evaluate(() => {
      const items = [];
      document.querySelectorAll('a[href*="path=/docs/"]').forEach(a => {
        const href = a.getAttribute('href');
        const text = a.textContent?.trim();
        if (href && text && !items.some(i => i.href === href)) {
          items.push({ href, text });
        }
      });
      return items;
    });

    fs.writeFileSync(navPath, JSON.stringify(links, null, 2));
  }

  // Filter to docs only
  const docsLinks = links.filter(l => l.href.includes('/docs/'));
  console.log(`\n📸 Taking full-page screenshots of ${docsLinks.length} pages...\n`);

  for (let i = 0; i < docsLinks.length; i++) {
    const link = docsLinks[i];
    const safeName = String(i).padStart(3, '0') + '_' + link.href
      .replace(/.*path=\/docs\//, '')
      .replace(/--docs$/, '')
      .replace(/[^a-z0-9-]/gi, '_')
      .slice(0, 60);

    process.stdout.write(`[${i + 1}/${docsLinks.length}] ${link.text.slice(0, 35).padEnd(35)}... `);

    try {
      const fullUrl = BASE_URL + link.href.replace(/^[^?]*/, '');
      await page.goto(fullUrl, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(2000);

      // Wait for content to render
      await page.waitForSelector('.sbdocs, #storybook-docs, [class*="DocsWrapper"]', { timeout: 10000 }).catch(() => {});
      await page.waitForTimeout(1000);

      // Full page screenshot
      await page.screenshot({
        path: path.join(OUTPUT_DIR, `${safeName}.png`),
        fullPage: true
      });

      console.log('✓');
    } catch (e) {
      console.log(`✗ ${e.message.slice(0, 40)}`);
    }
  }

  console.log(`\n✅ Done! Screenshots saved to: ${OUTPUT_DIR}`);
  await browser.close();
}

main().catch(console.error);
