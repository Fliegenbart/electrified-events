const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // 16:9 at 2x resolution for crisp output
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 2 });

  // Load the HTML file
  const htmlPath = path.join(__dirname, 'einladung-slide-16x9.html');
  await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

  // Wait for fonts and images to load
  await new Promise(r => setTimeout(r, 2000));

  // Export as PNG
  await page.screenshot({
    path: path.join(__dirname, 'eXPEDITION-2026-Teaser.png'),
    type: 'png',
    fullPage: false
  });

  console.log('PNG exported: eXPEDITION-2026-Teaser.png (1920x1080 @2x)');
  await browser.close();
})();
