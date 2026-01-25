const pptxgen = require('pptxgenjs');
const path = require('path');
const fs = require('fs');

// Create presentation
const pptx = new pptxgen();

// Set 16:9 layout
pptx.layout = 'LAYOUT_16x9';
pptx.author = 'E.ON Design Machine';
pptx.title = 'E.ON eXPEDITION 2026 - Einladung';
pptx.subject = 'Event Teaser Slide';

// Add slide
const slide = pptx.addSlide();

// E.ON Colors
const EON_RED = 'EA1B0A';
const EON_PURPLE = '6B2D5B';
const EON_WHITE = 'FFFFFF';
const EON_BLACK = '1A1A1A';

// Left column - Red gradient background (29% width = ~2.9 inches of 10")
slide.addShape(pptx.shapes.RECTANGLE, {
  x: 0,
  y: 0,
  w: 2.9,
  h: 5.625,
  fill: { color: EON_RED }
});

// Purple corner accent (bottom-left)
slide.addShape(pptx.shapes.RECTANGLE, {
  x: 0,
  y: 4.5,
  w: 1.5,
  h: 1.125,
  fill: {
    type: 'solid',
    color: EON_PURPLE
  },
  // Note: pptxgenjs doesn't support complex gradients well, using solid color
});

// Expedition Logo (placeholder text - replace with actual image if available)
const expLogoPath = path.join(__dirname, '../../00_Brand-Assets/logos/expedition-logo-white.png');
if (fs.existsSync(expLogoPath)) {
  slide.addImage({
    path: expLogoPath,
    x: 0.33,
    y: 0.33,
    h: 0.5
  });
} else {
  slide.addText('eXPEDITION 2026', {
    x: 0.33,
    y: 0.33,
    w: 2.2,
    h: 0.5,
    fontSize: 18,
    fontFace: 'Arial',
    color: EON_WHITE,
    bold: true
  });
}

// Event Date
slide.addText('22. April 2026', {
  x: 0.33,
  y: 3.8,
  w: 2.2,
  h: 0.5,
  fontSize: 28,
  fontFace: 'Arial',
  color: EON_WHITE,
  bold: true
});

// Event Location
slide.addText('E.ON TestingLab, Essen', {
  x: 0.33,
  y: 4.25,
  w: 2.2,
  h: 0.3,
  fontSize: 14,
  fontFace: 'Arial',
  color: EON_WHITE
});

// Teilnahme kostenfrei
slide.addText('TEILNAHME KOSTENFREI', {
  x: 0.33,
  y: 4.65,
  w: 2.2,
  h: 0.25,
  fontSize: 10,
  fontFace: 'Arial',
  color: EON_WHITE,
  bold: true
});

// CTA Button
slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
  x: 0.33,
  y: 5.0,
  w: 1.5,
  h: 0.4,
  fill: { color: EON_WHITE },
  rectRadius: 0.05
});

slide.addText('Jetzt anmelden', {
  x: 0.33,
  y: 5.0,
  w: 1.5,
  h: 0.4,
  fontSize: 11,
  fontFace: 'Arial',
  color: EON_RED,
  bold: true,
  align: 'center',
  valign: 'middle'
});

// E.ON Logo (right side)
const eonLogoPath = path.join(__dirname, '../../00_Brand-Assets/logos/eon-logo-red.svg');
// SVG not directly supported, use PNG if available or text fallback
slide.addText('e·on', {
  x: 9.0,
  y: 0.33,
  w: 0.7,
  h: 0.35,
  fontSize: 24,
  fontFace: 'Georgia',
  color: EON_RED,
  italic: true
});

// Headline
slide.addText('Erleben Sie die Zukunft der Energie & Mobilität', {
  x: 3.1,
  y: 0.8,
  w: 6.5,
  h: 0.9,
  fontSize: 32,
  fontFace: 'Georgia',
  color: EON_BLACK,
  valign: 'top'
});

// Subline
slide.addText('Ein Tag voller Innovation, Austausch und exklusiver Einblicke in Europas größtes TestingLab.', {
  x: 3.1,
  y: 1.7,
  w: 6.5,
  h: 0.5,
  fontSize: 14,
  fontFace: 'Arial',
  color: '666666'
});

// 4 Highlight Images
const imageWidth = 1.55;
const imageHeight = 2.8;
const imageY = 2.3;
const imageStartX = 3.1;
const imageGap = 0.15;

const highlights = [
  { file: 'touren.jpg', label: 'Exklusive Touren' },
  { file: 'workshops.jpg', label: 'Praxis-Workshops' },
  { file: 'keynotes.jpg', label: 'Keynotes & Panels' },
  { file: 'networking.jpg', label: 'Networking Dinner' }
];

highlights.forEach((item, index) => {
  const x = imageStartX + (index * (imageWidth + imageGap));
  const imagePath = path.join(__dirname, 'images', item.file);

  // Add image
  if (fs.existsSync(imagePath)) {
    slide.addImage({
      path: imagePath,
      x: x,
      y: imageY,
      w: imageWidth,
      h: imageHeight,
      rounding: true
    });
  } else {
    // Placeholder if image not found
    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: x,
      y: imageY,
      w: imageWidth,
      h: imageHeight,
      fill: { color: 'F5F5F5' },
      rectRadius: 0.1
    });
  }

  // Dark overlay at bottom (semi-transparent rectangle)
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: x,
    y: imageY + imageHeight - 0.7,
    w: imageWidth,
    h: 0.7,
    fill: { color: '000000', transparency: 50 }
  });

  // Label
  slide.addText(item.label, {
    x: x + 0.1,
    y: imageY + imageHeight - 0.5,
    w: imageWidth - 0.2,
    h: 0.4,
    fontSize: 12,
    fontFace: 'Arial',
    color: EON_WHITE,
    bold: true,
    valign: 'middle'
  });
});

// Bottom bar - Hashtag
slide.addText('#EONeXPEDITION2026', {
  x: 3.1,
  y: 5.3,
  w: 3,
  h: 0.25,
  fontSize: 10,
  fontFace: 'Georgia',
  color: '999999',
  italic: true
});

// Bottom bar - Website
slide.addText('eon-drive.de/expedition2026', {
  x: 7.5,
  y: 5.3,
  w: 2.2,
  h: 0.25,
  fontSize: 10,
  fontFace: 'Arial',
  color: EON_RED,
  bold: true,
  align: 'right'
});

// Save the presentation
const outputPath = path.join(__dirname, 'eXPEDITION-2026-Teaser.pptx');
pptx.writeFile({ fileName: outputPath })
  .then(fileName => {
    console.log(`PowerPoint created: ${fileName}`);
  })
  .catch(err => {
    console.error('Error creating PowerPoint:', err);
  });
