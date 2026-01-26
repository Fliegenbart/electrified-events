const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // Wide viewport for full overview
  await page.setViewport({
    width: 1600,
    height: 2400,
    deviceScaleFactor: 2  // Retina quality
  });

  // Load the HTML file
  const htmlPath = path.join(__dirname, 'UEBERSICHT-OUTPUTS.html');
  await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

  // Wait for fonts to load
  await new Promise(r => setTimeout(r, 1000));

  // Export as PNG
  await page.screenshot({
    path: path.join(__dirname, 'UEBERSICHT-OUTPUTS.png'),
    type: 'png',
    fullPage: true
  });

  console.log('PNG exported: UEBERSICHT-OUTPUTS.png');
  await browser.close();
})();
