/**
 * PDF Generator for E.ON Invitations
 * Format: DIN lang quer (210mm × 99mm) - Wickelfalz
 */

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const InvitationCompiler = require('./invitation-4page.js');

const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 99;
const SPREAD_WIDTH = PAGE_WIDTH * 2;
const BLEED = 3;

const eventData = {
  title: 'Einladung zur E.ON eXPEDITION 2026',
  event: {
    type: 'Einladung',
    headline: 'eXPEDITION 2026',
    venue: 'E.ON TestingLab',
    date: '22. April 2026',
    address: 'Daniel-Eckhardt-Straße 5, 45356 Essen',
    einlass: '12:30 Uhr',
    programm: '13:00–21:00 Uhr',
    cta: 'eon-drive.de/expedition2026'
  },
  letter: {
    salutation: 'Sehr geehrte Damen und Herren,',
    intro: 'die Energiewelt verändert sich rasant – und wir bei E.ON gestalten diese Transformation aktiv mit. Wir laden Sie herzlich ein, Teil unserer E.ON eXPEDITION 2026 zu sein: ein Tag voller Inspiration, Innovation und echtem Austausch.',
    highlight: 'Exklusive Einblicke in unser integriertes Energie-Ökosystem, Live-Demonstrationen zukunftsweisender Technologien, inspirierende Keynotes von Branchenpionieren und ein direkter Dialog mit unseren Experten.',
    closing: 'Selbstverständlich ist die Teilnahme für Sie kostenfrei – it\'s on us. Wir freuen uns darauf, Sie persönlich in Essen begrüßen zu dürfen.',
    senderName: 'Ihr E.ON Team',
    senderTitle: ''
  },
  brand: {
    statement: "it's on us",
    tagline: 'Erleben Sie die Zukunft der Energie & Mobilität'
  }
};

async function generatePDFs(outputDir) {
  const compiler = new InvitationCompiler('./assets');
  const browser = await puppeteer.launch({ headless: 'new' });

  // ============================================
  // 1. STANDARD PDF
  // ============================================
  console.log('Generating standard PDF...');

  const htmlStandard = compiler.compilePrint(eventData, 0);
  const page1 = await browser.newPage();

  await page1.setContent(htmlStandard, { waitUntil: 'networkidle0' });

  await page1.pdf({
    path: path.join(outputDir, 'einladung-expedition-2026.pdf'),
    width: `${SPREAD_WIDTH}mm`,
    height: `${PAGE_HEIGHT}mm`,
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 }
  });

  await page1.close();
  console.log(`✓ Standard PDF (${SPREAD_WIDTH} × ${PAGE_HEIGHT} mm)`);

  // ============================================
  // 2. PRINT PDF with Bleed
  // ============================================
  console.log('Generating print PDF with bleed...');

  const htmlPrint = compiler.compilePrint(eventData, BLEED);
  const page2 = await browser.newPage();

  await page2.setContent(htmlPrint, { waitUntil: 'networkidle0' });

  const bleedWidth = SPREAD_WIDTH + (BLEED * 2);
  const bleedHeight = PAGE_HEIGHT + (BLEED * 2);

  await page2.pdf({
    path: path.join(outputDir, 'einladung-expedition-2026-DRUCK.pdf'),
    width: `${bleedWidth}mm`,
    height: `${bleedHeight}mm`,
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 }
  });

  await page2.close();
  console.log(`✓ Print PDF with ${BLEED}mm bleed (${bleedWidth} × ${bleedHeight} mm)`);

  await browser.close();
  console.log('\n✓ PDFs saved to:', outputDir);
}

const outputDir = process.argv[2] || './releases/v1-expedition-2026';
generatePDFs(outputDir).catch(console.error);
