const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const briefe = [
  'brief-edg-bestandskunden',
  'brief-edg-neukunden',
  'brief-eon-drive',
  'brief-eon-innovation',
  'brief-eon-infrastructure'
];

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  for (const brief of briefe) {
    const htmlPath = path.join(__dirname, `${brief}.html`);
    const pdfPath = path.join(__dirname, `${brief}.pdf`);

    await page.goto(`file://${htmlPath}`, {
      waitUntil: 'networkidle0'
    });

    // Wait for fonts to load
    await page.evaluateHandle('document.fonts.ready');
    await new Promise(r => setTimeout(r, 500));

    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 }
    });

    console.log(`Created: ${brief}.pdf`);
  }

  await browser.close();
  console.log('All PDFs created!');
})();
