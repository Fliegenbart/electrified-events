#!/usr/bin/env node
/**
 * LinkedIn Carousel PDF Generator
 * Generates a 6-page PDF carousel (1080 × 1350px per slide)
 */

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const LinkedInCarouselCompiler = require('./linkedin-carousel');

const SLIDE_WIDTH = 1080;
const SLIDE_HEIGHT = 1350;

async function generateCarousel(outputDir) {
  console.log('Generating LinkedIn Carousel...');

  // Load event data
  const dataPath = path.join(outputDir, 'event-data.json');
  if (!fs.existsSync(dataPath)) {
    console.error('Error: event-data.json not found in', outputDir);
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

  // Find assets directory
  const assetsDir = path.join(path.dirname(__dirname), 'assets');
  if (!fs.existsSync(assetsDir)) {
    console.error('Error: assets directory not found');
    process.exit(1);
  }

  // Compile HTML
  const compiler = new LinkedInCarouselCompiler(assetsDir);
  const html = compiler.compile(data);

  // Save HTML
  const htmlPath = path.join(outputDir, 'linkedin-carousel.html');
  fs.writeFileSync(htmlPath, html);
  console.log('  HTML saved');

  // Generate PDF
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  await page.setViewport({
    width: SLIDE_WIDTH,
    height: SLIDE_HEIGHT,
    deviceScaleFactor: 2  // High resolution for crisp text
  });

  await page.setContent(html, { waitUntil: 'networkidle0' });

  // Generate PDF with exact dimensions
  const pdfPath = path.join(outputDir, 'linkedin-carousel.pdf');
  await page.pdf({
    path: pdfPath,
    width: `${SLIDE_WIDTH}px`,
    height: `${SLIDE_HEIGHT}px`,
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    preferCSSPageSize: false
  });

  await browser.close();

  console.log(`✓ LinkedIn Carousel saved (${SLIDE_WIDTH} × ${SLIDE_HEIGHT}px, 6 slides)`);
  console.log(`  ${pdfPath}`);
}

// Run
const outputDir = process.argv[2] || './releases/v1-expedition-2026';
generateCarousel(path.resolve(outputDir)).catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
