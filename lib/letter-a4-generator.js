#!/usr/bin/env node
/**
 * A4 Business Letter PDF Generator
 * Generates a DIN 5008 compliant letter (210mm × 297mm)
 * Optimized for postal mail with window envelopes
 */

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const LetterA4Compiler = require('./letter-a4');

// A4 dimensions in pixels at 96 DPI
const A4_WIDTH = 794;  // 210mm
const A4_HEIGHT = 1123; // 297mm

async function generateLetter(outputDir) {
  console.log('Generating A4 Business Letter...');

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
  const compiler = new LetterA4Compiler(assetsDir);
  const html = compiler.compile(data);

  // Save HTML
  const htmlPath = path.join(outputDir, 'brief-expedition-2026.html');
  fs.writeFileSync(htmlPath, html);
  console.log('  HTML saved');

  // Generate PDF
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  await page.setViewport({
    width: A4_WIDTH,
    height: A4_HEIGHT,
    deviceScaleFactor: 2  // High resolution
  });

  await page.setContent(html, { waitUntil: 'networkidle0' });

  // Generate PDF with A4 dimensions
  const pdfPath = path.join(outputDir, 'brief-expedition-2026.pdf');
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    preferCSSPageSize: false
  });

  await browser.close();

  console.log('✓ A4 Business Letter saved (DIN 5008 compliant)');
  console.log(`  ${pdfPath}`);
}

// Run
const outputDir = process.argv[2] || './releases/v1-expedition-2026';
generateLetter(path.resolve(outputDir)).catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
