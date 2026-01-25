#!/usr/bin/env node
/**
 * Generate expedition logo as PNG for better PDF compatibility
 * SVG gradients don't always render correctly in Puppeteer PDFs
 */

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

async function generateExpeditionLogoPNG(assetsDir, outputDir, variant = 'gradient-x') {
  const variantNames = {
    'gradient-x': 'gradient-x',
    'dark': 'dark',
    'white': 'white'
  };
  const variantName = variantNames[variant] || 'gradient-x';
  console.log(`Generating expedition logo PNG (${variantName})...`);

  // Load the SVG based on variant
  const svgFilenames = {
    'gradient-x': 'expedition-logo-gradient-x.svg',
    'dark': 'expedition-logo-gradient-x-dark.svg',
    'white': 'expedition-logo-white.svg'
  };
  const svgPath = path.join(assetsDir, 'logos', svgFilenames[variant] || svgFilenames['gradient-x']);
  if (!fs.existsSync(svgPath)) {
    console.error('SVG not found:', svgPath);
    return null;
  }

  const svgContent = fs.readFileSync(svgPath, 'utf8');

  // Fixed dimensions for the logo (220x60 viewBox, scaled 4x)
  const pngWidth = 880;
  const pngHeight = 240;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    * { margin: 0; padding: 0; }
    body {
      width: ${pngWidth}px;
      height: ${pngHeight}px;
      background: transparent;
    }
    svg {
      width: 100%;
      height: 100%;
    }
  </style>
</head>
<body>
  ${svgContent}
</body>
</html>`;

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({
    width: pngWidth,
    height: pngHeight,
    deviceScaleFactor: 1
  });

  await page.setContent(html, { waitUntil: 'networkidle0' });

  const imageBuffer = await page.screenshot({
    type: 'png',
    omitBackground: true
  });

  await browser.close();

  // Filename based on variant
  const filenames = {
    'gradient-x': 'expedition-logo-gradient-x',
    'dark': 'expedition-logo-dark',
    'white': 'expedition-logo-white'
  };
  const filename = filenames[variant] || 'expedition-logo-gradient-x';

  // Save PNG
  const pngPath = path.join(outputDir, `${filename}.png`);
  fs.writeFileSync(pngPath, imageBuffer);

  // Save as base64
  const base64 = imageBuffer.toString('base64');
  const b64Path = path.join(outputDir, `${filename}.b64`);
  fs.writeFileSync(b64Path, base64);

  // Also save to assets/logos for reuse
  const assetsLogosDir = path.join(assetsDir, 'logos');
  fs.writeFileSync(path.join(assetsLogosDir, `${filename}.png`), imageBuffer);
  fs.writeFileSync(path.join(assetsLogosDir, `${filename}.b64`), base64);

  console.log(`✓ Expedition logo PNG generated (${variantName})`);
  console.log(`  ${pngPath}`);

  return `data:image/png;base64,${base64}`;
}

// Run if called directly
if (require.main === module) {
  const assetsDir = path.join(__dirname, '..', 'assets');
  const outputDir = process.argv[2] || path.join(__dirname, '..', 'releases', 'v1-expedition-2026');

  async function generateAll() {
    // Gradient-X version (white text + gradient X, for dark backgrounds)
    await generateExpeditionLogoPNG(assetsDir, outputDir, 'gradient-x');
    // Dark text version (for white/light backgrounds)
    await generateExpeditionLogoPNG(assetsDir, outputDir, 'dark');
    // All-white version (for red/gradient backgrounds)
    await generateExpeditionLogoPNG(assetsDir, outputDir, 'white');
  }

  generateAll().catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
}

module.exports = { generateExpeditionLogoPNG };
