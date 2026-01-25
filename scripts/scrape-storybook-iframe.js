/**
 * E.ON Storybook Scraper - iframe extraction
 * Extracts content from Storybook's preview iframe
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://storybook.web-ui.eon.com/eon/master/';
const OUTPUT_DIR = '/Users/jbc/eon-design-machine/scraped/storybook';

async function main() {
  console.log('🎨 E.ON Storybook iframe Scraper\n');

  const screenshotsDir = path.join(OUTPUT_DIR, 'screenshots');
  const contentDir = path.join(OUTPUT_DIR, 'content');

  if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true });
  if (!fs.existsSync(contentDir)) fs.mkdirSync(contentDir, { recursive: true });

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({ viewport: { width: 1400, height: 900 } });
  const page = await context.newPage();

  // Load navigation
  const navPath = path.join(OUTPUT_DIR, 'navigation.json');
  const links = JSON.parse(fs.readFileSync(navPath, 'utf8'));
  const docsLinks = links.filter(l => l.href.includes('/docs/'));

  console.log(`Found ${docsLinks.length} documentation pages\n`);

  const allContent = [];

  for (let i = 0; i < docsLinks.length; i++) {
    const link = docsLinks[i];
    const safeName = String(i).padStart(3, '0') + '_' +
      link.href.replace(/.*path=\/docs\//, '').replace(/--docs$/, '').replace(/[^a-z0-9-]/gi, '_').slice(0, 50);

    process.stdout.write(`[${i + 1}/${docsLinks.length}] ${link.text.slice(0, 30).padEnd(30)} `);

    try {
      // Use iframe URL directly - Storybook docs iframe pattern
      const docsPath = link.href.replace('?path=/docs/', 'iframe.html?viewMode=docs&id=').replace('--docs', '');
      const iframeUrl = BASE_URL + docsPath;

      await page.goto(iframeUrl, { waitUntil: 'networkidle', timeout: 20000 });
      await page.waitForTimeout(2000);

      // Extract content directly from the docs page
      const content = await page.evaluate(() => {
        const body = document.body;

        // Get all text
        const textContent = body.innerText;

        // Get all headings
        const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4')).map(h => ({
          level: h.tagName,
          text: h.textContent?.trim()
        }));

        // Get code blocks
        const codeBlocks = Array.from(document.querySelectorAll('pre, code, [class*="Source"]')).map(el =>
          el.textContent?.trim()
        ).filter(t => t && t.length > 20);

        // Get tables
        const tables = Array.from(document.querySelectorAll('table')).map(table => {
          const rows = Array.from(table.querySelectorAll('tr')).map(tr =>
            Array.from(tr.querySelectorAll('td, th')).map(cell => cell.textContent?.trim())
          );
          return rows;
        });

        // Get computed styles for color extraction
        const colorElements = Array.from(document.querySelectorAll('[style*="background"], [class*="color"]'));
        const colors = colorElements.slice(0, 30).map(el => {
          const style = getComputedStyle(el);
          return {
            bg: style.backgroundColor,
            color: style.color,
            text: el.textContent?.trim()?.slice(0, 50)
          };
        }).filter(c => c.bg !== 'rgba(0, 0, 0, 0)');

        // Get CSS variables from :root
        const rootStyles = getComputedStyle(document.documentElement);
        const cssVars = {};
        for (const prop of rootStyles) {
          if (prop.startsWith('--')) {
            cssVars[prop] = rootStyles.getPropertyValue(prop).trim();
          }
        }

        return {
          textContent: textContent?.slice(0, 30000),
          headings,
          codeBlocks: codeBlocks.slice(0, 15),
          tables,
          colors,
          cssVars,
          html: body.innerHTML?.slice(0, 50000)
        };
      });

      // Take full page screenshot
      await page.screenshot({
        path: path.join(screenshotsDir, `${safeName}.png`),
        fullPage: true
      });

      // Save content
      const docData = {
        title: link.text,
        url: iframeUrl,
        ...content
      };

      fs.writeFileSync(
        path.join(contentDir, `${safeName}.json`),
        JSON.stringify(docData, null, 2)
      );

      allContent.push(docData);
      console.log('✓');

    } catch (e) {
      console.log(`✗ ${e.message.slice(0, 40)}`);
    }
  }

  // Save consolidated content
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'all-content.json'),
    JSON.stringify(allContent, null, 2)
  );

  // Extract and consolidate design tokens
  console.log('\n\n🎯 Consolidating design tokens...\n');

  const tokens = {
    extractedAt: new Date().toISOString(),
    cssVariables: {},
    colors: {},
    typography: {},
    components: {}
  };

  for (const doc of allContent) {
    // CSS Variables
    if (doc.cssVars) {
      Object.assign(tokens.cssVariables, doc.cssVars);
    }

    // Colors
    if (doc.colors) {
      for (const c of doc.colors) {
        if (c.text && c.bg) {
          tokens.colors[c.text] = c.bg;
        }
      }
    }

    // Categorize by title
    const title = doc.title.toLowerCase();
    if (title.includes('color')) {
      tokens.colors._docs = tokens.colors._docs || [];
      tokens.colors._docs.push({ title: doc.title, content: doc.textContent?.slice(0, 3000) });
    }
  }

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'extracted-tokens.json'),
    JSON.stringify(tokens, null, 2)
  );

  console.log('✅ Done!');
  console.log(`\nOutput:`);
  console.log(`  - Screenshots: ${screenshotsDir} (${allContent.length} files)`);
  console.log(`  - Content: ${contentDir}`);
  console.log(`  - CSS Variables: ${Object.keys(tokens.cssVariables).length}`);

  await browser.close();
}

main().catch(console.error);
