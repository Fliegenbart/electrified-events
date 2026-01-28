const pptxgen = require('pptxgenjs');
const path = require('path');
const fs = require('fs');

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_16x9';
pptx.author = 'E.ON Design Machine';
pptx.title = 'E.ON Explorers – Elevator Pitch';
pptx.subject = 'Pitch für Leo Birnbaum & Marc Spieker';

// E.ON Colors
const RED = 'EA1B0A';
const DARK_RED = 'B81702';
const BRIGHT_RED = 'FF2511';
const WHITE = 'FFFFFF';
const BLACK = '1A1A1A';
const GRAY100 = 'F5F5F5';
const GRAY200 = 'E8E8E8';
const GRAY600 = '737373';
const GRAY800 = '404040';

// E.ON Brand Fonts (installed on system → correct rendering)
// Fallback: Georgia (display), Arial (body)
const BRIX_HEAD = 'EON Brix Head';
const BRIX_SANS = 'EON Brix Sans';
const HEAD_FALLBACK = 'Georgia';
const SANS_FALLBACK = 'Arial';

// Asset paths
const assetsDir = path.join(__dirname, '..', 'brands', 'eon', 'assets');
const logosDir = path.join(assetsDir, 'logos');
const imagesDir = path.join(assetsDir, 'images');

// ============================================================
// SLIDE 1: Title – Cinematic Hero with Image
// ============================================================
const s1 = pptx.addSlide();

// Full-bleed background image (stationen-46 = interactive hands-on TestingLab)
const heroImg = path.join(imagesDir, 'stationen-46.jpg');
if (fs.existsSync(heroImg)) {
  s1.addImage({
    path: heroImg,
    x: 0, y: 0, w: 10, h: 5.625,
    sizing: { type: 'cover', w: 10, h: 5.625 }
  });
}

// Dark gradient overlay for text readability
s1.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 5.625,
  fill: { color: BLACK, transparency: 40 }
});

// Stronger overlay left side for text
s1.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 0, w: 6, h: 5.625,
  fill: { color: BLACK, transparency: 30 }
});

// Bottom red accent bar
s1.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 5.15, w: 10, h: 0.475,
  fill: { color: RED }
});

// E.ON Logo white (top left)
const eonLogoWhite = path.join(logosDir, 'expedition-logo-white.png');
if (fs.existsSync(eonLogoWhite)) {
  s1.addImage({ path: eonLogoWhite, x: 0.6, y: 0.45, h: 0.4 });
}

// Overline
s1.addText('ELEVATOR PITCH', {
  x: 0.6, y: 1.4, w: 5, h: 0.3,
  fontSize: 11, fontFace: BRIX_SANS, color: RED,
  bold: true, letterSpacing: 4
});

// Main Title – EON Brix Head Italic
s1.addText('E.ON Explorers', {
  x: 0.6, y: 1.75, w: 7, h: 1.1,
  fontSize: 52, fontFace: BRIX_HEAD, color: WHITE,
  italic: true, bold: false
});

// Subtitle – EON Brix Sans Bold
s1.addText('Energie erleben.\nFlexibility ist kinderleicht!', {
  x: 0.6, y: 2.8, w: 6.5, h: 0.9,
  fontSize: 24, fontFace: BRIX_SANS, color: WHITE,
  bold: true, lineSpacingMultiple: 1.35
});

// One-Liner – elegant italic
s1.addText([
  { text: '»', options: { fontSize: 16, color: RED, bold: true } },
  { text: ' Nächste Generation trifft nächstes Geschäft.\n  Kinder verstehen die Zukunft in 10 Minuten.\n  Entscheider verstehen, warum E.ON der Betreiber dieser Zukunft ist.', options: { fontSize: 13, color: WHITE, italic: true } }
], {
  x: 0.6, y: 3.85, w: 7.5, h: 1.0,
  fontFace: BRIX_HEAD, lineSpacingMultiple: 1.45
});

// Bottom bar text
s1.addText('Für Leo Birnbaum & Marc Spieker', {
  x: 0.6, y: 5.15, w: 5, h: 0.475,
  fontSize: 12, fontFace: BRIX_SANS, color: WHITE, bold: true, valign: 'middle'
});

s1.addText('Vertraulich · Januar 2026', {
  x: 7, y: 5.15, w: 2.5, h: 0.475,
  fontSize: 11, fontFace: BRIX_SANS, color: WHITE, align: 'right', valign: 'middle'
});

// Placeholder note for kids image
s1.addText('[ Bildvorschlag: Foto mit Kindern im TestingLab einsetzen ]', {
  x: 6.0, y: 0.2, w: 3.7, h: 0.35,
  fontSize: 8, fontFace: BRIX_SANS, color: 'FFCC00', italic: true, align: 'right'
});

// ============================================================
// SLIDE 2: Warum + Business Impact (Elegantes Split-Layout)
// ============================================================
const s2 = pptx.addSlide();

// Thin top accent
s2.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.06,
  fill: { color: RED }
});

// Section Title
s2.addText('Warum das stark ist', {
  x: 0.6, y: 0.3, w: 9, h: 0.55,
  fontSize: 30, fontFace: BRIX_HEAD, color: RED, italic: true
});

// Die große Idee – Highlight Box
s2.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
  x: 0.6, y: 1.0, w: 8.8, h: 0.65,
  fill: { color: GRAY100 }, rectRadius: 0.04
});
s2.addShape(pptx.shapes.RECTANGLE, {
  x: 0.6, y: 1.0, w: 0.05, h: 0.65,
  fill: { color: RED }
});
s2.addText([
  { text: 'Die große Idee  ', options: { bold: true, color: RED, fontSize: 11, fontFace: BRIX_SANS } },
  { text: 'Ein eintägiges Leuchtturm-Event im TestingLab Essen – familienfreundliches Discovery-Festival trifft vertriebsfähigen Customer Showcase. Gleiche Inhalte, zwei Perspektiven: ', options: { color: GRAY800, fontSize: 11, fontFace: BRIX_SANS } },
  { text: 'Kinder spielen – Entscheider kaufen.', options: { bold: true, color: BLACK, fontSize: 11, fontFace: BRIX_SANS } }
], {
  x: 0.85, y: 1.0, w: 8.35, h: 0.65,
  valign: 'middle', lineSpacingMultiple: 1.25
});

// Vertical divider
s2.addShape(pptx.shapes.RECTANGLE, {
  x: 5.15, y: 1.9, w: 0.015, h: 3.3,
  fill: { color: GRAY200 }
});

// LEFT COLUMN: 5 Argumente
const reasons = [
  { title: 'Strategie sichtbar machen', text: 'Flexibility und Energiewende als „Hands-on"-Story – ohne PowerPoint, mit echten Lösungen.' },
  { title: 'Vertrieblichen Impact erzeugen', text: 'Kuratierte Einladungen, Sales-Lounge und Cases schaffen warme Leads und Cross-Unit Upsell.' },
  { title: 'Partnerschaften stärken', text: 'Gemeinsame Erlebnisse mit Partnern (PV, HEMS, Charging, Speicher, Grid Services).' },
  { title: 'Earned Media Potenzial', text: 'Familien-Partner (TOGGO, KiKA, Maus) erhöhen Reichweite und Glaubwürdigkeit.' },
  { title: 'Employer Brand mit Substanz', text: 'Familien erleben E.ON als Unternehmen, das Zukunft baut.' }
];

let yPos = 1.95;
reasons.forEach((r, i) => {
  // Numbered circle
  s2.addShape(pptx.shapes.OVAL, {
    x: 0.6, y: yPos + 0.03, w: 0.26, h: 0.26,
    fill: { color: RED }
  });
  s2.addText(`${i + 1}`, {
    x: 0.6, y: yPos + 0.03, w: 0.26, h: 0.26,
    fontSize: 9, fontFace: BRIX_SANS, color: WHITE, bold: true, align: 'center', valign: 'middle'
  });
  s2.addText([
    { text: r.title, options: { bold: true, fontSize: 10.5, color: BLACK, fontFace: BRIX_SANS } },
    { text: '\n' + r.text, options: { fontSize: 9.5, color: GRAY600, fontFace: BRIX_SANS } }
  ], {
    x: 1.0, y: yPos, w: 3.95, h: 0.58,
    valign: 'top', lineSpacingMultiple: 1.2
  });
  yPos += 0.62;
});

// RIGHT COLUMN: Was E.ON davon hat
s2.addText('Was E.ON davon hat', {
  x: 5.45, y: 1.95, w: 4, h: 0.35,
  fontSize: 15, fontFace: BRIX_SANS, color: RED, bold: true
});

const benefits = [
  { icon: '◆', title: 'Brand & Public Value', text: 'Menschlicher Proof für E.ONs Transformationsrolle – starke interne und externe Story.' },
  { icon: '◆', title: 'Sales & Pipeline', text: 'Kuratierte Customer Journey, Conversion-Momente, strukturiertes Follow-up für mehrere Units.' },
  { icon: '◆', title: 'Cross-Unit Alignment', text: 'Gemeinsame Bühne für Drive, Infrastructure Solutions, Germany, Innovation, Comms.' },
  { icon: '◆', title: 'Content Engine', text: 'Eventfilm, Social Cutdowns, Case-Onepager – nutzbar über Monate in Vertrieb und Kommunikation.' }
];

let bY = 2.45;
benefits.forEach((b) => {
  s2.addText([
    { text: b.icon + ' ', options: { fontSize: 7, color: RED } },
    { text: b.title, options: { bold: true, fontSize: 10.5, color: BLACK, fontFace: BRIX_SANS } },
    { text: '\n   ' + b.text, options: { fontSize: 9.5, color: GRAY600, fontFace: BRIX_SANS } }
  ], {
    x: 5.45, y: bY, w: 4.15, h: 0.68,
    valign: 'top', lineSpacingMultiple: 1.2
  });
  bY += 0.72;
});

// Bottom accent
s2.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 5.565, w: 10, h: 0.06,
  fill: { color: RED }
});

// ============================================================
// SLIDE 3: Event-Architektur – elegantes Card Layout
// ============================================================
const s3 = pptx.addSlide();

// Top accent
s3.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.06,
  fill: { color: RED }
});

// Section Title
s3.addText('Wie es funktioniert', {
  x: 0.6, y: 0.3, w: 9, h: 0.55,
  fontSize: 30, fontFace: BRIX_HEAD, color: RED, italic: true
});

s3.addText('Ein einfaches Operating Model: klare Zonen, klare Rollen, klare Conversion Points.', {
  x: 0.6, y: 0.85, w: 8.5, h: 0.3,
  fontSize: 12, fontFace: BRIX_SANS, color: GRAY600
});

// 4 Zone Cards – refined
const zones = [
  {
    num: '01',
    title: 'Flexibility\nStage',
    text: 'Kurze Experimente +\nKundencases (je 10–12 Min.)\nmit Host und E.ON Expert:innen.',
    accent: RED
  },
  {
    num: '02',
    title: 'Explorer\nZones',
    text: 'Mitmach-Stationen:\nNetz, Speicher, HEMS,\nCharging, Mobility.',
    accent: DARK_RED
  },
  {
    num: '03',
    title: 'Sales & Partner\nLounge',
    text: 'Geführte Demos, kuratierte\nIntroductions, Mini-Meetings,\nFollow-up-Capture.',
    accent: BRIGHT_RED
  },
  {
    num: '04',
    title: 'Family\nExperience',
    text: 'Kids-Area, Musik und Food –\ndamit der Tag „flowt" und\nGespräche entstehen.',
    accent: RED
  }
];

const cW = 2.15;
const cH = 2.2;
const cGap = 0.13;
const cStartX = 0.6;
const cY = 1.35;

zones.forEach((z, i) => {
  const cx = cStartX + i * (cW + cGap);

  // Card bg
  s3.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: cx, y: cY, w: cW, h: cH,
    fill: { color: WHITE },
    shadow: { type: 'outer', blur: 6, offset: 2, color: '000000', opacity: 0.08 },
    rectRadius: 0.06
  });

  // Top accent bar
  s3.addShape(pptx.shapes.RECTANGLE, {
    x: cx, y: cY, w: cW, h: 0.05,
    fill: { color: z.accent }
  });

  // Number
  s3.addText(z.num, {
    x: cx + 0.15, y: cY + 0.2, w: 0.5, h: 0.25,
    fontSize: 10, fontFace: BRIX_SANS, color: z.accent, bold: true
  });

  // Title
  s3.addText(z.title, {
    x: cx + 0.15, y: cY + 0.45, w: cW - 0.3, h: 0.55,
    fontSize: 13, fontFace: BRIX_SANS, color: BLACK, bold: true, valign: 'top', lineSpacingMultiple: 1.15
  });

  // Description
  s3.addText(z.text, {
    x: cx + 0.15, y: cY + 1.05, w: cW - 0.3, h: 1.0,
    fontSize: 9.5, fontFace: BRIX_SANS, color: GRAY600, valign: 'top', lineSpacingMultiple: 1.4
  });
});

// Divider
s3.addShape(pptx.shapes.RECTANGLE, {
  x: 0.6, y: 3.8, w: 8.8, h: 0.015,
  fill: { color: GRAY200 }
});

// Media Partnerships
s3.addText('Medien- & Kids-Partnerships (Optionen)', {
  x: 0.6, y: 3.95, w: 9, h: 0.3,
  fontSize: 12, fontFace: BRIX_SANS, color: GRAY800, bold: true
});

const partners = [
  { name: 'TOGGO (Super RTL)', desc: 'Host-Präsenz, Challenge-Format\nReichweite 6–12 Jahre' },
  { name: 'WDR / KiKA', desc: 'Education-first Segment\nPublic-Value-Story' },
  { name: 'Sendung mit der Maus', desc: 'Premium-Vertrauen\n„Wie funktioniert Flexibility?"' },
  { name: 'Nickelodeon', desc: 'Spielerische Aktivierung\nSocial-Amplification' }
];

partners.forEach((p, i) => {
  const px = 0.6 + i * 2.3;
  // Dot
  s3.addText('●', {
    x: px, y: 4.3, w: 0.15, h: 0.15,
    fontSize: 6, color: RED
  });
  s3.addText([
    { text: p.name + '\n', options: { bold: true, fontSize: 9.5, color: BLACK, fontFace: BRIX_SANS } },
    { text: p.desc, options: { fontSize: 8.5, color: GRAY600, fontFace: BRIX_SANS } }
  ], {
    x: px + 0.15, y: 4.28, w: 2.0, h: 0.65,
    valign: 'top', lineSpacingMultiple: 1.3
  });
});

// Bottom bar – Nächster Schritt
s3.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 5.1, w: 10, h: 0.525,
  fill: { color: RED }
});

s3.addText([
  { text: 'Nächster Schritt  ', options: { bold: true, fontSize: 12, color: WHITE, fontFace: BRIX_SANS } },
  { text: 'Freigabe Konzept  →  Detailplanung  →  Partner-Sondierung  →  Save-the-Date Q2 2026', options: { fontSize: 11, color: WHITE, fontFace: BRIX_SANS } }
], {
  x: 0.6, y: 5.1, w: 8.8, h: 0.525,
  valign: 'middle'
});

// Save
const outputPath = path.join(__dirname, 'EON-Explorers-Pitch.pptx');
pptx.writeFile({ fileName: outputPath })
  .then(fileName => {
    console.log(`PowerPoint created: ${fileName}`);
  })
  .catch(err => {
    console.error('Error creating PowerPoint:', err);
  });
