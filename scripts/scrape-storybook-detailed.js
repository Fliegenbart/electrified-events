/**
 * E.ON Storybook Detailed Scraper
 * Takes screenshots and extracts rendered content
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://storybook.web-ui.eon.com/eon/master/';
const OUTPUT_DIR = '/Users/jbc/eon-design-machine/scraped/storybook';

// Priority pages to scrape in detail
const PRIORITY_PAGES = [
  { path: '?path=/docs/intro--docs', name: 'intro' },
  { path: '?path=/docs/documentation-consumer-documentation-colors-schemes--docs', name: 'colors-schemes' },
  { path: '?path=/docs/documentation-consumer-documentation-web-components--docs', name: 'web-components' },
  { path: '?path=/docs/documentation-developer-documentation-development-standards-features-colorable-components--docs', name: 'colorable-components' },
  { path: '?path=/docs/navigation-button--docs', name: 'button' },
  { path: '?path=/docs/content-headline--docs', name: 'headline' },
  { path: '?path=/docs/content-headline-brand--docs', name: 'headline-brand' },
  { path: '?path=/docs/content-text--docs', name: 'text' },
  { path: '?path=/docs/page-structure-grid-control--docs', name: 'grid' },
  { path: '?path=/docs/page-structure-section--docs', name: 'section' },
  { path: '?path=/docs/page-structure-spacer--docs', name: 'spacer' },
  { path: '?path=/docs/form-form--docs', name: 'form' },
  { path: '?path=/docs/media-icon--docs', name: 'icon' },
  { path: '?path=/docs/media-pictogram--docs', name: 'pictogram' },
  { path: '?path=/docs/stages-hero-section--docs', name: 'hero-section' },
  { path: '?path=/docs/teaser-card-teaser--docs', name: 'card-teaser' },
  { path: '?path=/docs/dialogues-modal--docs', name: 'modal' },
];

async function main() {
  console.log('🎨 E.ON Storybook Detailed Scraper\n');

  const screenshotsDir = path.join(OUTPUT_DIR, 'screenshots');
  const htmlDir = path.join(OUTPUT_DIR, 'html');

  if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true });
  if (!fs.existsSync(htmlDir)) fs.mkdirSync(htmlDir, { recursive: true });

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({ viewport: { width: 1400, height: 900 } });
  const page = await context.newPage();

  const results = [];

  for (let i = 0; i < PRIORITY_PAGES.length; i++) {
    const { path: pagePath, name } = PRIORITY_PAGES[i];
    console.log(`[${i + 1}/${PRIORITY_PAGES.length}] ${name}...`);

    try {
      await page.goto(BASE_URL + pagePath, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(3000);

      // Take screenshot
      await page.screenshot({
        path: path.join(screenshotsDir, `${name}.png`),
        fullPage: true
      });

      // Try to get iframe content (Storybook renders docs in iframe)
      let content = null;
      try {
        const iframe = await page.$('#storybook-preview-iframe');
        if (iframe) {
          const frame = await iframe.contentFrame();
          if (frame) {
            content = await frame.evaluate(() => {
              return {
                html: document.body.innerHTML,
                text: document.body.innerText,
                styles: Array.from(document.styleSheets).map(ss => {
                  try {
                    return Array.from(ss.cssRules).map(r => r.cssText).join('\n');
                  } catch (e) { return ''; }
                }).join('\n')
              };
            });
          }
        }
      } catch (e) {
        console.log(`  ⚠️ Iframe error: ${e.message.slice(0, 50)}`);
      }

      // Fallback: get main page content
      if (!content || !content.text) {
        content = await page.evaluate(() => {
          const main = document.querySelector('.sbdocs-wrapper, .sbdocs, #docs-root, #storybook-docs');
          return {
            html: main?.innerHTML || document.body.innerHTML,
            text: main?.innerText || document.body.innerText,
            styles: ''
          };
        });
      }

      // Extract CSS variables from page
      const cssVars = await page.evaluate(() => {
        const vars = [];
        const computed = getComputedStyle(document.documentElement);
        // Try to get all CSS custom properties
        for (let i = 0; i < computed.length; i++) {
          const prop = computed[i];
          if (prop.startsWith('--')) {
            vars.push({ name: prop, value: computed.getPropertyValue(prop) });
          }
        }
        return vars;
      });

      // Save HTML
      fs.writeFileSync(
        path.join(htmlDir, `${name}.html`),
        `<!DOCTYPE html><html><head><style>${content.styles}</style></head><body>${content.html}</body></html>`
      );

      // Save extracted data
      const data = {
        name,
        url: BASE_URL + pagePath,
        textContent: content.text?.slice(0, 50000),
        cssVariables: cssVars
      };

      fs.writeFileSync(
        path.join(OUTPUT_DIR, `detail-${name}.json`),
        JSON.stringify(data, null, 2)
      );

      results.push(data);
      console.log(`  ✓ Screenshot + content saved`);

    } catch (e) {
      console.log(`  ✗ Error: ${e.message.slice(0, 80)}`);
    }
  }

  // Consolidate findings
  console.log('\n📊 Consolidating extracted data...\n');

  const consolidated = {
    extractedAt: new Date().toISOString(),
    source: 'storybook.web-ui.eon.com',
    cssVariables: {},
    textExtracts: {}
  };

  for (const result of results) {
    if (result.cssVariables) {
      for (const v of result.cssVariables) {
        consolidated.cssVariables[v.name] = v.value;
      }
    }
    if (result.textContent) {
      consolidated.textExtracts[result.name] = result.textContent.slice(0, 5000);
    }
  }

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'consolidated.json'),
    JSON.stringify(consolidated, null, 2)
  );

  console.log('✅ Detailed scraping complete!');
  console.log(`\nOutput:`);
  console.log(`  - Screenshots: ${screenshotsDir}`);
  console.log(`  - HTML files: ${htmlDir}`);
  console.log(`  - Consolidated data: ${path.join(OUTPUT_DIR, 'consolidated.json')}`);
  console.log(`  - CSS variables found: ${Object.keys(consolidated.cssVariables).length}`);

  await browser.close();
}

main().catch(console.error);
