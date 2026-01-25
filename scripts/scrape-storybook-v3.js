/**
 * E.ON Storybook Scraper v3
 * Loads the full Storybook page and extracts content from the docs panel
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://storybook.web-ui.eon.com/eon/master/';
const OUTPUT_DIR = '/Users/jbc/eon-design-machine/scraped/storybook';

async function main() {
  console.log('🎨 E.ON Storybook Scraper v3\n');

  const screenshotsDir = path.join(OUTPUT_DIR, 'screenshots');
  const contentDir = path.join(OUTPUT_DIR, 'content');

  if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true });
  if (!fs.existsSync(contentDir)) fs.mkdirSync(contentDir, { recursive: true });

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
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
      // Load the full Storybook page with the docs path
      const fullUrl = BASE_URL + link.href.replace(/^[^?]*/, '');
      await page.goto(fullUrl, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(3000);

      // Wait for the docs content to load in the iframe
      const iframeHandle = await page.$('iframe#storybook-preview-iframe');

      let content = null;

      if (iframeHandle) {
        const frame = await iframeHandle.contentFrame();
        if (frame) {
          // Wait for content in iframe
          await frame.waitForSelector('body', { timeout: 5000 }).catch(() => {});
          await page.waitForTimeout(1000);

          content = await frame.evaluate(() => {
            const body = document.body;

            // Check if it's an error page
            if (body.innerText.includes('does not exist') || body.innerText.includes('No Preview')) {
              return { error: true, text: body.innerText };
            }

            // Get all text
            const textContent = body.innerText;

            // Get headings
            const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4')).map(h => ({
              level: h.tagName,
              text: h.textContent?.trim()
            }));

            // Get code blocks
            const codeBlocks = Array.from(document.querySelectorAll('pre, code')).map(el =>
              el.textContent?.trim()
            ).filter(t => t && t.length > 20);

            // Get tables (props tables)
            const tables = Array.from(document.querySelectorAll('table')).map(table => {
              const rows = Array.from(table.querySelectorAll('tr')).map(tr =>
                Array.from(tr.querySelectorAll('td, th')).map(cell => cell.textContent?.trim())
              );
              return rows;
            });

            // Get links
            const docLinks = Array.from(document.querySelectorAll('a[href]')).map(a => ({
              text: a.textContent?.trim(),
              href: a.href
            })).slice(0, 20);

            return {
              textContent: textContent?.slice(0, 50000),
              headings,
              codeBlocks: codeBlocks.slice(0, 20),
              tables,
              links: docLinks
            };
          });
        }
      }

      // Fallback: try to get content from main page
      if (!content || content.error) {
        content = await page.evaluate(() => {
          // Try different selectors for the docs content
          const selectors = [
            '.sbdocs-wrapper',
            '.sbdocs',
            '#storybook-docs',
            '.docs-story',
            '[class*="DocsWrapper"]'
          ];

          let container = null;
          for (const sel of selectors) {
            container = document.querySelector(sel);
            if (container) break;
          }

          if (!container) {
            return { error: true, text: document.body.innerText?.slice(0, 1000) };
          }

          return {
            textContent: container.innerText?.slice(0, 50000),
            html: container.innerHTML?.slice(0, 30000)
          };
        });
      }

      // Take full page screenshot
      await page.screenshot({
        path: path.join(screenshotsDir, `${safeName}.png`),
        fullPage: true
      });

      // Save content
      const docData = {
        title: link.text,
        href: link.href,
        url: fullUrl,
        ...content
      };

      fs.writeFileSync(
        path.join(contentDir, `${safeName}.json`),
        JSON.stringify(docData, null, 2)
      );

      if (content.error) {
        console.log('⚠️');
      } else {
        allContent.push(docData);
        console.log('✓');
      }

    } catch (e) {
      console.log(`✗ ${e.message.slice(0, 40)}`);
    }
  }

  // Save consolidated content
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'all-content.json'),
    JSON.stringify(allContent, null, 2)
  );

  console.log(`\n\n✅ Done! Scraped ${allContent.length} pages successfully.`);
  console.log(`Screenshots: ${screenshotsDir}`);

  await browser.close();
}

main().catch(console.error);
