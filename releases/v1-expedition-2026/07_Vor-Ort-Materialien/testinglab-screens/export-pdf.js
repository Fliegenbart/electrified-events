const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // Wide viewport for grid layout (4 screens nebeneinander)
  await page.setViewport({ width: 2400, height: 1350 });

  // Load the HTML file
  const htmlPath = path.join(__dirname, 'testinglab-screens.html');
  await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

  // Wait for images to load
  await new Promise(r => setTimeout(r, 3000));

  // Export as PDF - 16:9 landscape pages
  await page.pdf({
    path: path.join(__dirname, 'TestingLab-Screens-Export.pdf'),
    width: '2400px',
    height: '1350px',
    printBackground: true,
    margin: { top: '20px', bottom: '20px', left: '20px', right: '20px' }
  });

  console.log('PDF exported: TestingLab-Screens-Export.pdf (16:9 Grid)');
  await browser.close();
})();
