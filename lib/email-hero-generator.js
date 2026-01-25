#!/usr/bin/env node
/**
 * E.ON Email Hero Image Generator
 * Generates a hero header image with proper E.ON Brix Head typography
 * For use in HTML emails where custom fonts aren't supported
 */

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const { generateFontFaceCSS } = require('./font-embedder');

const HERO_WIDTH = 600;
const HERO_HEIGHT = 280;

async function generateHeroImage(assetsDir, outputDir, options = {}) {
  console.log('Generating E.ON Email Hero Image...');

  const year = options.year || '2026';

  // Load fonts
  const fontsDir = path.join(assetsDir, 'fonts');
  const fontCSS = fs.existsSync(fontsDir) ? generateFontFaceCSS(fontsDir) : '';

  // Load background image
  const imagesDir = path.join(assetsDir, 'images');
  let bgImage = '';
  const bgFile = path.join(imagesDir, 'stationen-2.b64');
  if (fs.existsSync(bgFile)) {
    const b64 = fs.readFileSync(bgFile, 'utf8').trim();
    bgImage = `data:image/jpeg;base64,${b64}`;
  }

  // Load expedition logo SVG with gradient X
  const logosDir = path.join(assetsDir, 'logos');
  let expeditionLogoSVG = '';
  const expeditionLogoPath = path.join(logosDir, 'expedition-logo-gradient-x.svg');
  if (fs.existsSync(expeditionLogoPath)) {
    expeditionLogoSVG = fs.readFileSync(expeditionLogoPath, 'utf8');
  }

  // E.ON Logo white
  const logoWhite = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="24" fill="none" viewBox="0 0 103 30"><path fill="#FFFFFF" d="M102.303 11.1c0 3.431-4.078 15.178-4.747 16.94-.44 1.159-1.283 1.323-2.374 1.323-1.976 0-3.466-.471-4.193-1.053a.66.66 0 0 1-.21-.754c.742-2.215 3.562-10.192 3.562-11.916 0-.943-.28-1.652-1.22-1.652-5.707 0-16.19 12.184-18.137 14.362-.637.712-1.57.862-2.66.862-1.35 0-2.787-.716-2.924-.787-.427-.22-.447-.465-.32-.98l.358-1.457c.655-2.668 4.052-12.539 6.407-17.888.1-.226.198-.414.71-.494.237-.037 1.016-.219 2.101-.219.796 0 2.343.057 3.118.473 0 0 .006-.012.006 1.29 0 .563.062 2.475 1.86 2.475 3.035 0 8.544-5.213 13.415-5.213 4.283 0 5.248 2.645 5.248 4.689m-60.595 4.313c0 .712-.83 2.672-.946 2.962-.746 1.84-2.7 2.138-4.076 2.138-2.064 0-2.773-.742-2.773-1.913 0-.905.762-2.47.862-2.7.93-2.13 2.593-2.362 4.234-2.362 1.392 0 2.699.58 2.699 1.875m-17.65-4.5c0-1.357-.064-3.3-1.124-3.3-3.45 0-9.51 5.28-10.118 5.887-.45.45-.114.412.487.412h7.757c2.748 0 2.998-.462 2.998-3m8.281.712c0 6.647-4.086 8.025-8.619 8.025h-3.184c-3.184 0-9.594-.188-9.594-.188-.514-.01-.9-.112-.9.188 0 2.168 2.451 5.438 6.184 5.438 2.94 0 4.834-1.838 5.246-2.273 0 0 3.378-.39 5.546-.39 2.105 0 5.209.337 5.209 1.537 0 2.342-7.6 6.038-13.977 6.038C8.648 30 0 24.78 0 18.488 0 7.943 20.337 0 26.269 0c5.342 0 6.07 8.514 6.07 11.625m25.482-.225c-.723 0-1.798.113-2.286.787-1.826 2.53-3.035 8.854-3.035 10.613 0 1.201.834 1.125 1.948 1.125.649 0 1.695.016 2.286-.6 1.604-1.671 2.988-9.247 2.988-10.615 0-.973-.07-1.31-1.9-1.31m12.066-.338c0 2.888-2.849 9.227-3.764 10.988-3.827 7.362-8.939 7.313-14.71 7.313-2.82 0-9.106.032-9.106-5.25 0-2.363 2.057-6.694 3.747-10.8.719-1.746 3.78-7.613 14.203-7.613 4.299 0 9.63.675 9.63 5.362"/></svg>`;

  const tagline = options.tagline || 'Erleben Sie die Zukunft der Energie & Mobilität';

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    ${fontCSS}

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      width: ${HERO_WIDTH}px;
      height: ${HERO_HEIGHT}px;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
    }

    .hero {
      width: ${HERO_WIDTH}px;
      height: ${HERO_HEIGHT}px;
      position: relative;
      background-color: #1a1a1a;
      background-image: url('${bgImage}');
      background-size: cover;
      background-position: center;
    }

    .overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.75) 100%);
    }

    .content {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      padding: 24px 32px;
    }

    .logo {
      position: absolute;
      top: 24px;
      right: 32px;
    }

    .logo svg {
      height: 24px;
      width: auto;
    }

    .center {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
    }

    .overline {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: #FFFFFF;
      opacity: 0.9;
      margin-bottom: 12px;
    }

    .expedition-logo {
      width: 380px;
      height: auto;
    }

    .expedition-logo svg {
      width: 100%;
      height: auto;
      display: block;
    }

    .bottom {
      text-align: center;
    }

    .tagline {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: 17px;
      font-weight: 400;
      color: #FFFFFF;
      opacity: 0.95;
    }
  </style>
</head>
<body>
  <div class="hero">
    <div class="overlay"></div>
    <div class="content">
      <div class="logo">${logoWhite}</div>
      <div class="center">
        <p class="overline">Einladung</p>
        <div class="expedition-logo">${expeditionLogoSVG}</div>
      </div>
      <div class="bottom">
        <p class="tagline">${tagline}</p>
      </div>
    </div>
  </div>
</body>
</html>`;

  // Generate image with Puppeteer
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({
    width: HERO_WIDTH,
    height: HERO_HEIGHT,
    deviceScaleFactor: 2  // High resolution
  });

  await page.setContent(html, { waitUntil: 'networkidle0' });

  // Screenshot as PNG
  const imageBuffer = await page.screenshot({
    type: 'png',
    omitBackground: false
  });

  await browser.close();

  // Save as base64
  const base64 = imageBuffer.toString('base64');
  const b64Path = path.join(outputDir, 'email-hero.b64');
  fs.writeFileSync(b64Path, base64);

  // Also save PNG for preview
  const pngPath = path.join(outputDir, 'email-hero.png');
  fs.writeFileSync(pngPath, imageBuffer);

  console.log('✓ Hero image generated');
  console.log(`  ${pngPath}`);
  console.log(`  ${b64Path}`);

  return `data:image/png;base64,${base64}`;
}

/**
 * Generate section header image with correct Brix Head Italic typography
 * For "Das erwartet Sie" and similar section headers in emails
 */
async function generateSectionHeader(assetsDir, outputDir, options = {}) {
  const text = options.text || 'Das erwartet Sie';
  const filename = options.filename || 'email-section-header';
  const width = options.width || 504;  // 600 - 48*2 padding
  const height = options.height || 36;

  console.log(`Generating section header: "${text}"...`);

  // Load fonts
  const fontsDir = path.join(assetsDir, 'fonts');
  const fontCSS = fs.existsSync(fontsDir) ? generateFontFaceCSS(fontsDir) : '';

  // E.ON Red
  const eonRed = '#EA1B0A';

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    ${fontCSS}

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      width: ${width}px;
      height: ${height}px;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
      background: transparent;
    }

    .header {
      font-family: 'EON Brix Head', Georgia, serif;
      font-size: 20px;
      font-style: italic;
      font-weight: 400;
      color: ${eonRed};
      line-height: ${height}px;
    }
  </style>
</head>
<body>
  <p class="header">${text}</p>
</body>
</html>`;

  // Generate image with Puppeteer
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({
    width: width,
    height: height,
    deviceScaleFactor: 2  // High resolution
  });

  await page.setContent(html, { waitUntil: 'networkidle0' });

  // Screenshot as PNG with transparency
  const imageBuffer = await page.screenshot({
    type: 'png',
    omitBackground: true
  });

  await browser.close();

  // Save as base64
  const base64 = imageBuffer.toString('base64');
  const b64Path = path.join(outputDir, `${filename}.b64`);
  fs.writeFileSync(b64Path, base64);

  // Also save PNG for preview
  const pngPath = path.join(outputDir, `${filename}.png`);
  fs.writeFileSync(pngPath, imageBuffer);

  console.log(`✓ Section header generated: ${filename}`);

  return `data:image/png;base64,${base64}`;
}

/**
 * Generate all email images
 */
async function generateAllEmailImages(assetsDir, outputDir) {
  // Generate hero
  await generateHeroImage(assetsDir, outputDir);

  // Generate section headers
  await generateSectionHeader(assetsDir, outputDir, {
    text: 'Das erwartet Sie',
    filename: 'email-section-header'
  });

  console.log('');
  console.log('✓ All email images generated');
}

// Run if called directly
if (require.main === module) {
  const assetsDir = path.join(__dirname, '..', 'assets');
  const outputDir = process.argv[2] || path.join(__dirname, '..', 'releases', 'v1-expedition-2026');

  generateAllEmailImages(assetsDir, outputDir).catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
}

module.exports = { generateHeroImage, generateSectionHeader, generateAllEmailImages };
