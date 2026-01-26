const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // 16:9 dimensions for presentations
  await page.setViewport({
    width: 1920,
    height: 1080,
    deviceScaleFactor: 2  // Retina quality
  });

  // Load the HTML file
  const htmlPath = path.join(__dirname, 'lageplan-2026-v2.html');
  await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

  // Wait for fonts to load
  await new Promise(r => setTimeout(r, 1500));

  // Export as PNG
  await page.screenshot({
    path: path.join(__dirname, 'lageplan-2026-v2.png'),
    type: 'png',
    fullPage: false
  });

  console.log('PNG exported: lageplan-2026-v2.png (3840x2160px)');
  await browser.close();
})();
