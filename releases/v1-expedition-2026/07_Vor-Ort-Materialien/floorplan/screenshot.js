const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 2 });

  await page.goto('file:///Users/jbc/eon-design-machine/releases/v1-expedition-2026/07_Vor-Ort-Materialien/floorplan/lageplan-2026-final-v3.html', {
    waitUntil: 'networkidle0'
  });

  // Wait for fonts to load
  await page.evaluateHandle('document.fonts.ready');
  await new Promise(r => setTimeout(r, 1500));

  await page.screenshot({
    path: '/Users/jbc/eon-design-machine/releases/v1-expedition-2026/07_Vor-Ort-Materialien/floorplan/lageplan-2026-final-v3.png',
    type: 'png',
    clip: { x: 0, y: 0, width: 1920, height: 1080 }
  });

  await browser.close();
  console.log('Screenshot saved!');
})();
