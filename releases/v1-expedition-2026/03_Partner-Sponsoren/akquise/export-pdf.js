const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // A4 dimensions
  await page.setViewport({ width: 794, height: 1123 });

  // Load the HTML file
  const htmlPath = path.join(__dirname, 'sponsor-broschuere.html');
  await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

  // Wait for fonts and images to load
  await new Promise(r => setTimeout(r, 2000));

  // Export as PDF
  await page.pdf({
    path: path.join(__dirname, 'sponsor-broschuere.pdf'),
    format: 'A4',
    printBackground: true,
    margin: { top: 0, bottom: 0, left: 0, right: 0 }
  });

  console.log('PDF exported: sponsor-broschuere.pdf');
  await browser.close();
})();
