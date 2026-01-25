/**
 * PDF Generator - Single Pages (vertical layout)
 * Format: DIN lang quer (210mm × 99mm) - einzelne Seiten
 */

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const InvitationCompiler = require('./invitation-4page.js');
const { PDFDocument } = require('pdf-lib');

const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 99;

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

async function generateSinglePagePDF(browser, compiler, pageHtml, pageName) {
  const page = await browser.newPage();

  // Set viewport to exact dimensions (mm to pixels at 96 DPI: 1mm = 3.7795px)
  const widthPx = Math.round(PAGE_WIDTH * 3.7795);
  const heightPx = Math.round(PAGE_HEIGHT * 3.7795);

  await page.setViewport({
    width: widthPx,
    height: heightPx,
    deviceScaleFactor: 1
  });

  await page.setContent(pageHtml, { waitUntil: 'networkidle0' });

  const pdfBuffer = await page.pdf({
    width: `${PAGE_WIDTH}mm`,
    height: `${PAGE_HEIGHT}mm`,
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    preferCSSPageSize: false,
    scale: 1
  });

  await page.close();
  return pdfBuffer;
}

function wrapPage(compiler, pageContent) {
  // Calculate pixel dimensions (at 96 DPI: 1mm = 3.7795px)
  const widthPx = Math.round(PAGE_WIDTH * 3.7795);
  const heightPx = Math.round(PAGE_HEIGHT * 3.7795);

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <style>
${compiler.generateCSS()}
@page { size: ${PAGE_WIDTH}mm ${PAGE_HEIGHT}mm; margin: 0 !important; padding: 0 !important; }
@media print {
  html, body { margin: 0 !important; padding: 0 !important; }
  .page { margin: 0 !important; }
}
* { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; margin: 0; padding: 0; box-sizing: border-box; }
html, body {
  margin: 0 !important;
  padding: 0 !important;
  width: ${widthPx}px;
  height: ${heightPx}px;
  overflow: hidden;
  background: transparent;
}
.page {
  width: ${widthPx}px !important;
  height: ${heightPx}px !important;
  min-width: ${widthPx}px !important;
  min-height: ${heightPx}px !important;
  max-width: ${widthPx}px !important;
  max-height: ${heightPx}px !important;
  margin: 0 !important;
  padding: 0 !important;
  position: absolute;
  top: 0;
  left: 0;
  transform-origin: top left;
}
  </style>
</head>
<body>${pageContent}</body>
</html>`;
}

async function generateSinglePagesPDF(outputDir) {
  const compiler = new InvitationCompiler('./assets');
  const browser = await puppeteer.launch({ headless: 'new' });

  console.log('Generating single-pages PDF...');

  // Generate each page separately
  const pages = [
    { name: 'cover', html: wrapPage(compiler, compiler.renderCover(eventData)) },
    { name: 'letter', html: wrapPage(compiler, compiler.renderLetter(eventData)) },
    { name: 'details', html: wrapPage(compiler, compiler.renderDetails(eventData)) },
    { name: 'back', html: wrapPage(compiler, compiler.renderBack(eventData)) }
  ];

  // Generate individual PDFs
  const pdfBuffers = [];
  for (const p of pages) {
    console.log(`  Generating ${p.name}...`);
    const buffer = await generateSinglePagePDF(browser, compiler, p.html, p.name);
    pdfBuffers.push(buffer);
  }

  await browser.close();

  // Merge PDFs using pdf-lib
  const mergedPdf = await PDFDocument.create();

  for (const buffer of pdfBuffers) {
    const pdf = await PDFDocument.load(buffer);
    const [page] = await mergedPdf.copyPages(pdf, [0]);
    mergedPdf.addPage(page);
  }

  const mergedPdfBytes = await mergedPdf.save();
  fs.writeFileSync(
    path.join(outputDir, 'einladung-expedition-2026-EINZELSEITEN.pdf'),
    mergedPdfBytes
  );

  console.log(`✓ Single-pages PDF saved (${PAGE_WIDTH} × ${PAGE_HEIGHT} mm per page, 4 pages)`);
}

const outputDir = process.argv[2] || './releases/v1-expedition-2026';
generateSinglePagesPDF(outputDir).catch(console.error);
