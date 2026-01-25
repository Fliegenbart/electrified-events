/**
 * E.ON Storybook Scraper v2
 * Extracts design tokens, components, and documentation from E.ON Web UI Storybook
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://storybook.web-ui.eon.com/eon/master/';
const OUTPUT_DIR = '/Users/jbc/eon-design-machine/scraped/storybook';

// Known documentation paths to scrape
const DOCS_TO_SCRAPE = [
  '?path=/docs/intro--docs',
  '?path=/docs/getting-started--docs',
  '?path=/docs/design-tokens--docs',
  '?path=/docs/colors--docs',
  '?path=/docs/typography--docs',
  '?path=/docs/spacing--docs',
  '?path=/docs/icons--docs',
  '?path=/docs/layout--docs',
  '?path=/docs/grid--docs',
  '?path=/docs/components--docs',
  '?path=/docs/button--docs',
  '?path=/docs/input--docs',
  '?path=/docs/card--docs',
  '?path=/docs/modal--docs',
  '?path=/docs/navigation--docs',
  '?path=/docs/forms--docs',
  '?path=/docs/accordion--docs',
  '?path=/docs/tabs--docs',
  '?path=/docs/table--docs',
  '?path=/docs/tooltip--docs',
  '?path=/docs/badge--docs',
  '?path=/docs/alert--docs',
  '?path=/docs/checkbox--docs',
  '?path=/docs/radio--docs',
  '?path=/docs/select--docs',
  '?path=/docs/slider--docs',
  '?path=/docs/switch--docs',
  '?path=/docs/textarea--docs',
  '?path=/docs/link--docs',
  '?path=/docs/heading--docs',
  '?path=/docs/paragraph--docs',
  '?path=/docs/list--docs',
  '?path=/docs/divider--docs',
  '?path=/docs/avatar--docs',
  '?path=/docs/skeleton--docs',
  '?path=/docs/spinner--docs',
  '?path=/docs/progress--docs',
];

async function main() {
  console.log('🎨 E.ON Storybook Scraper v2\n');

  // Create output directory
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // First, get the full navigation structure
  console.log('Opening Storybook to scan navigation...');
  await page.goto(BASE_URL + '?path=/docs/intro--docs', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);

  // Click all expand buttons in sidebar
  console.log('Expanding sidebar navigation...');
  let expandCount = 0;
  while (true) {
    const btn = await page.$('button[aria-expanded="false"]');
    if (!btn) break;
    try {
      await btn.click();
      await page.waitForTimeout(100);
      expandCount++;
      if (expandCount > 100) break; // Safety limit
    } catch (e) { break; }
  }
  console.log(`Expanded ${expandCount} sections`);

  await page.waitForTimeout(1000);

  // Get all links from sidebar
  console.log('\nScanning for all documentation links...');
  const allLinks = await page.evaluate(() => {
    const links = [];
    document.querySelectorAll('a[href*="path=/docs/"], a[href*="path=/story/"]').forEach(a => {
      const href = a.getAttribute('href');
      const text = a.textContent?.trim();
      if (href && text && !links.some(l => l.href === href)) {
        links.push({ href, text });
      }
    });
    return links;
  });

  console.log(`Found ${allLinks.length} documentation links`);

  // Save navigation
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'navigation.json'),
    JSON.stringify(allLinks, null, 2)
  );

  // Scrape each page
  const scrapedDocs = [];
  const linksToScrape = allLinks.filter(l => l.href.includes('/docs/'));

  console.log(`\n📝 Scraping ${linksToScrape.length} documentation pages...\n`);

  for (let i = 0; i < linksToScrape.length; i++) {
    const link = linksToScrape[i];
    const fullUrl = BASE_URL + link.href.replace(/^[.\/\?]+/, '?');

    process.stdout.write(`[${i + 1}/${linksToScrape.length}] ${link.text.padEnd(40).slice(0, 40)}... `);

    try {
      await page.goto(fullUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await page.waitForTimeout(1500);

      // Extract content
      const content = await page.evaluate(() => {
        // Find the docs content area
        const docsRoot = document.querySelector('.sbdocs-wrapper, .sbdocs, #storybook-docs, [class*="DocsWrapper"]');
        if (!docsRoot) {
          // Try the iframe
          const iframe = document.querySelector('#storybook-preview-iframe');
          if (iframe && iframe.contentDocument) {
            const iframeDoc = iframe.contentDocument;
            const content = iframeDoc.body?.innerText;
            return { textContent: content, source: 'iframe' };
          }
          return { textContent: document.body?.innerText?.slice(0, 10000), source: 'fallback' };
        }

        // Get text content
        const textContent = docsRoot.innerText;

        // Get code blocks
        const codeBlocks = [];
        docsRoot.querySelectorAll('pre, code, [class*="Source"]').forEach(el => {
          const text = el.textContent?.trim();
          if (text && text.length > 10) codeBlocks.push(text);
        });

        // Get tables
        const tables = [];
        docsRoot.querySelectorAll('table').forEach(table => {
          const rows = [];
          table.querySelectorAll('tr').forEach(tr => {
            const cells = [];
            tr.querySelectorAll('td, th').forEach(cell => {
              cells.push(cell.textContent?.trim());
            });
            if (cells.length) rows.push(cells);
          });
          if (rows.length) tables.push(rows);
        });

        // Get prop tables (common in Storybook)
        const propTables = [];
        docsRoot.querySelectorAll('[class*="ArgTypes"], [class*="PropsTable"]').forEach(table => {
          propTables.push(table.innerText);
        });

        // Get CSS from style tags or displayed CSS
        const cssContent = [];
        docsRoot.querySelectorAll('[class*="css"], [class*="style"]').forEach(el => {
          const text = el.textContent;
          if (text && text.includes(':') && text.includes('{')) {
            cssContent.push(text);
          }
        });

        // Look for color swatches
        const colors = [];
        docsRoot.querySelectorAll('[class*="color"], [class*="swatch"], [style*="background"]').forEach(el => {
          const style = window.getComputedStyle(el);
          const bg = style.backgroundColor;
          const label = el.textContent?.trim()?.slice(0, 100);
          if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
            colors.push({ bg, label });
          }
        });

        return {
          textContent: textContent?.slice(0, 30000),
          codeBlocks: codeBlocks.slice(0, 20),
          tables,
          propTables,
          cssContent,
          colors: colors.slice(0, 50),
          source: 'docs'
        };
      });

      if (content && content.textContent) {
        scrapedDocs.push({
          title: link.text,
          url: fullUrl,
          ...content
        });

        // Save individual doc
        const safeName = link.text.replace(/[^a-z0-9]/gi, '-').toLowerCase();
        fs.writeFileSync(
          path.join(OUTPUT_DIR, `doc-${safeName}.json`),
          JSON.stringify({ title: link.text, url: fullUrl, ...content }, null, 2)
        );

        console.log('✓');
      } else {
        console.log('⚠️ no content');
      }
    } catch (e) {
      console.log(`✗ ${e.message.slice(0, 50)}`);
    }
  }

  // Save all docs
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'all-docs.json'),
    JSON.stringify(scrapedDocs, null, 2)
  );

  // Create consolidated design tokens
  console.log('\n\n🎯 Consolidating design tokens...');

  const tokens = {
    extractedAt: new Date().toISOString(),
    source: 'storybook.web-ui.eon.com',
    colors: {},
    typography: {},
    spacing: {},
    components: {},
    cssVariables: [],
    rawCodeBlocks: []
  };

  for (const doc of scrapedDocs) {
    const titleLower = doc.title.toLowerCase();

    // Collect all colors
    if (doc.colors) {
      for (const color of doc.colors) {
        if (color.label && color.bg) {
          tokens.colors[color.label] = color.bg;
        }
      }
    }

    // Collect code blocks
    if (doc.codeBlocks) {
      tokens.rawCodeBlocks.push(...doc.codeBlocks.map(code => ({
        source: doc.title,
        code
      })));
    }

    // Extract CSS variables from text
    if (doc.textContent) {
      const varMatches = doc.textContent.match(/--[\w-]+:\s*[^;\n]+/g);
      if (varMatches) {
        tokens.cssVariables.push(...varMatches.map(v => ({ source: doc.title, variable: v })));
      }
    }

    // Categorize content
    if (titleLower.includes('color')) {
      tokens.colors._rawDocs = tokens.colors._rawDocs || [];
      tokens.colors._rawDocs.push({ title: doc.title, content: doc.textContent?.slice(0, 5000) });
    }
    if (titleLower.includes('typography') || titleLower.includes('font') || titleLower.includes('text')) {
      tokens.typography._rawDocs = tokens.typography._rawDocs || [];
      tokens.typography._rawDocs.push({ title: doc.title, content: doc.textContent?.slice(0, 5000) });
    }
    if (titleLower.includes('spacing') || titleLower.includes('layout') || titleLower.includes('grid')) {
      tokens.spacing._rawDocs = tokens.spacing._rawDocs || [];
      tokens.spacing._rawDocs.push({ title: doc.title, content: doc.textContent?.slice(0, 5000) });
    }

    // Components
    if (doc.propTables && doc.propTables.length) {
      tokens.components[doc.title] = {
        props: doc.propTables,
        tables: doc.tables
      };
    }
  }

  // Remove duplicates from CSS variables
  tokens.cssVariables = [...new Map(tokens.cssVariables.map(v => [v.variable, v])).values()];

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'design-tokens.json'),
    JSON.stringify(tokens, null, 2)
  );

  // Create summary
  const summary = {
    totalPages: scrapedDocs.length,
    pagesWithColors: scrapedDocs.filter(d => d.colors?.length).length,
    pagesWithCode: scrapedDocs.filter(d => d.codeBlocks?.length).length,
    pagesWithTables: scrapedDocs.filter(d => d.tables?.length).length,
    cssVariablesFound: tokens.cssVariables.length,
    uniqueColors: Object.keys(tokens.colors).length,
    components: Object.keys(tokens.components).length,
    pages: scrapedDocs.map(d => d.title)
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'summary.json'),
    JSON.stringify(summary, null, 2)
  );

  console.log('\n✅ Scraping complete!');
  console.log(`\nSummary:`);
  console.log(`  - Total pages scraped: ${summary.totalPages}`);
  console.log(`  - Pages with colors: ${summary.pagesWithColors}`);
  console.log(`  - Pages with code: ${summary.pagesWithCode}`);
  console.log(`  - CSS variables found: ${summary.cssVariablesFound}`);
  console.log(`  - Components documented: ${summary.components}`);
  console.log(`\nOutput saved to: ${OUTPUT_DIR}`);

  await browser.close();
}

main().catch(e => {
  console.error('Error:', e);
  process.exit(1);
});
