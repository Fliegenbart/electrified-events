const pptxgen = require('pptxgenjs');
const path = require('path');
const fs = require('fs');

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

// E.ON Brand Fonts (theme uses EON Brix Sans for both major/minor)
const BRIX_HEAD = 'EON Brix Sans';
const BRIX_SANS = 'EON Brix Sans';

// Asset paths
const assetsDir = path.join(__dirname, '../brands/eon/assets');
const logosDir = path.join(assetsDir, 'logos');
const imagesDir = path.join(assetsDir, 'images');

// Hero image for title slide (from template: right-side full-bleed image)
const heroImagePath = path.join(imagesDir, 'stationen-2.jpg');

// ============================================================
// UNIT DEFINITIONS
// ============================================================
const units = [
  {
    id: 'energy-retail',
    name: 'Energy Retail',
    subtitle: 'Customer Solutions & EIS',
    lead: 'Davide Villa',
    fileName: 'NeX26-Pitch-Energy-Retail.pptx',
    hook: 'NeX26 ist Eure Bühne für\nkunden-wirksame Transformation.',
    whyItMatters: 'Energy Retail steht im Zentrum der Energiewende – direkt am Kunden. NeX26 gibt Euch die Plattform, um Eure Lösungen auf europäischer Ebene sichtbar zu machen und echte Sales-Conversion zu erzeugen.',
    benefits: [
      { title: 'Sales Pipeline', text: 'Kuratierte Customer Journey mit strukturiertem Follow-up. Warme Leads aus einem Premium-Setting.' },
      { title: 'Cross-Selling', text: 'E.ON Drive, HEMS, PV, Speicher, dynamische Tarife – alle Produkte unter einem Dach, erlebbar statt erklärt.' },
      { title: 'Customer Storytelling', text: 'Echte Kundencases auf der Bühne. Entscheider sehen, was funktioniert – und kaufen.' },
      { title: 'Market Positioning', text: 'E.ON als Playmaker der Energiewende – nicht nur B2B, sondern im öffentlichen Diskurs verankert.' }
    ],
    yourRole: [
      'Content Lead für Flexibility Stage und Explorer Zones',
      'Kuratierung der Kundeneinladungen (Top 50 Accounts)',
      'Sales-Lounge Ownership: Demos, Mini-Meetings, Lead-Capture',
      'Customer Cases für Bühne und Content Engine'
    ],
    askTitle: 'Was wir brauchen',
    asks: [
      'Dedicated Content Lead (ab Q1 2026)',
      'Kundenliste Top 50 (bis März 2026)',
      '2–3 Case-Stories für Bühne + Film',
      'Freigabe Sales-Lounge Konzept'
    ]
  },
  {
    id: 'energy-networks',
    name: 'Energy Networks',
    subtitle: 'Grid Stability & Digital Resilience',
    lead: 'Bernd Böddeling',
    fileName: 'NeX26-Pitch-Energy-Networks.pptx',
    hook: 'Ohne Netz keine Wende.\nNeX26 macht Eure Rolle sichtbar.',
    whyItMatters: 'Energy Networks ist das Rückgrat der Energiewende. Aber die Komplexität von Netzausbau, Digitalisierung und Flexibility ist für Externe schwer greifbar. NeX26 übersetzt Eure Arbeit in eine Story, die Entscheider, Politik und Medien verstehen.',
    benefits: [
      { title: 'Public Narrative', text: 'Netzausbau und Grid Stability als europäisches Zukunftsthema positionieren – jenseits von Regulierung.' },
      { title: 'Political Relevance', text: 'Plattform für Dialog mit Entscheidern aus Politik und Wirtschaft. Sichtbarkeit für Eure Infrastruktur-Agenda.' },
      { title: 'Cross-Unit Integration', text: 'Flexibility, Charging, Speicher – alles hängt am Netz. NeX26 zeigt das Zusammenspiel.' },
      { title: 'Employer Brand', text: 'Ingenieure und Tech-Talente sehen: E.ON Networks baut die digitale Infrastruktur Europas.' }
    ],
    yourRole: [
      'Expert:innen für Grid-Station und Live-Demos',
      'Co-Ownership Flexibility Stage (Netz-Perspektive)',
      'Input für Political Affairs Sessions',
      'Netzausbau-Story für Content Engine'
    ],
    askTitle: 'Was wir brauchen',
    asks: [
      'Fachliche Ansprechpartner für Content (ab Q1)',
      'Demo-Konzept: Digitales Netz erleben',
      'Keynote-Speaker-Vorschlag (SLT-Level)',
      'Daten und Visuals für Netzausbau-Story'
    ]
  },
  {
    id: 'infrastructure-solutions',
    name: 'Energy Infrastructure Solutions',
    subtitle: 'Scalable Energy Solutions for Business',
    lead: 'Marten Bunnemann',
    fileName: 'NeX26-Pitch-Infrastructure-Solutions.pptx',
    hook: 'Vom Projekt zum Portfolio.\nNeX26 macht Eure Lösungen\nfür Entscheider erlebbar.',
    whyItMatters: 'EIS liefert die skalierbaren Lösungen, die Unternehmen und Kommunen für die Energiewende brauchen. NeX26 bringt Eure Projekte vor die richtigen Entscheider – in einem Setting, das Vertrauen und Conversion erzeugt.',
    benefits: [
      { title: 'B2B Pipeline', text: 'Kuratierte Einladungen von Industrie- und Immobilienentscheidern. Strukturierte Meetings in der Sales-Lounge.' },
      { title: 'Solution Showcase', text: 'PV, Speicher, Wärmepumpe, Quartierslösungen – live erlebbar statt als Slide-Deck.' },
      { title: 'Partner Activation', text: 'Gemeinsame Bühne mit Technologiepartnern. Joint Cases stärken Eure Marktposition.' },
      { title: 'Credibility', text: 'Elbphilharmonie + E.ON Board-Präsenz = Premium-Rahmen für Eure Kundenansprache.' }
    ],
    yourRole: [
      'Solution Showcase: Quartier, Industrie, Kommunal',
      'Sales-Lounge: Targeted Meetings mit Key Accounts',
      'Partner-Integration (Technologiepartner)',
      'Content Beitrag: 1–2 Customer Cases'
    ],
    askTitle: 'Was wir brauchen',
    asks: [
      'Key-Account-Liste (Top 30, bis März 2026)',
      'Demo-Konzept für Solution Showcase',
      '1–2 Referenzprojekte für Bühne/Film',
      'Ansprechpartner für Partner-Koordination'
    ]
  },
  {
    id: 'group-comms',
    name: 'Group Communications\n& Political Affairs',
    subtitle: 'Narrative, Media & Stakeholder Relations',
    lead: 'Lars Rosumek',
    fileName: 'NeX26-Pitch-Group-Comms.pptx',
    hook: 'NeX26 ist die Story.\nIhr macht sie groß.',
    whyItMatters: 'NeX26 liefert den Content, die Bilder und die Momente, die E.ONs Positionierung als European Energy Playmaker belegen. Für Comms ist das Event eine Content-Maschine – für Monate nutzbar in Earned, Owned und Paid.',
    benefits: [
      { title: 'Earned Media', text: 'Elbphilharmonie + Board + Top-Gäste = nachrichtenrelevantes Setting. Pressekonferenz und exklusive Interviews.' },
      { title: 'Content Engine', text: 'Eventfilm, Social Cutdowns, Foto-Assets, Case-Onepager – ein Tag, Monate an Content.' },
      { title: 'Political Positioning', text: 'Forum für Dialog mit Entscheidern aus Politik, Regulierung und Verbänden.' },
      { title: 'Internal Comms', text: 'NeX26 als Leuchtturm-Moment für 70.000+ Mitarbeitende. Stolz, Alignment, Purpose.' }
    ],
    yourRole: [
      'Ownership: Kommunikationsstrategie & Mediaplanung',
      'Pressekonferenz und VIP/Media-Einladungen',
      'Content-Produktion: Film, Social, Foto',
      'Political Affairs: Stakeholder-Einladungen & Sessions'
    ],
    askTitle: 'Was wir brauchen',
    asks: [
      'Kommunikationsleitung ab Q1 2026',
      'Mediabudget-Freigabe für Earned/Paid',
      'Presseverteiler und VIP-Liste',
      'Abstimmung: Key Messages und Narrative'
    ]
  },
  {
    id: 'digital-innovation',
    name: 'Digital & Innovation',
    subtitle: 'Technology, Data & New Business Models',
    lead: 'Stefan Padberg / Christopher d\'Arcy',
    fileName: 'NeX26-Pitch-Digital-Innovation.pptx',
    hook: 'Innovation braucht eine Bühne.\nNeX26 ist Eure.',
    whyItMatters: 'Digital & Innovation treibt die Technologie hinter E.ONs Transformation. NeX26 macht Eure Arbeit sichtbar – für Kunden, Partner und Talente. Und es zeigt: E.ON ist nicht nur Versorger, sondern Tech-Unternehmen.',
    benefits: [
      { title: 'Tech Showcase', text: 'KI, IoT, Plattformen, HEMS – live erlebbar. Kein Slide-Deck, sondern funktionierendes Produkt.' },
      { title: 'Talent Attraction', text: 'NeX26 als Recruiting-Magnet. Tech-Talente sehen: Hier wird Zukunft gebaut.' },
      { title: 'Partnership Signal', text: 'Joint Innovation mit Tech-Partnern auf der Bühne. Signal an den Markt: E.ON ist offen für Collaboration.' },
      { title: 'Startup Integration', text: 'Plattform für E.ON-backed Startups und Innovationsprojekte. Sichtbarkeit und Investor-Zugang.' }
    ],
    yourRole: [
      'Tech-Demos für Explorer Zones',
      'Innovation Showcase: Startups & Incubation',
      'Speaker für Flexibility Stage (Tech-Perspektive)',
      'Digital Experience Design (App, Live-Interaktion)'
    ],
    askTitle: 'Was wir brauchen',
    asks: [
      'Tech-Demo-Shortlist (bis März 2026)',
      'Startup-Auswahl für Showcase',
      'Speaker-Vorschlag (CTO-Level)',
      'Input für Digital Experience Konzept'
    ]
  },
  {
    id: 'cs-local-units',
    name: 'CS Local Units',
    subtitle: 'UK, Nordic, Netherlands, Italy, Czech, Poland, Hungary, Romania',
    lead: 'Filip Thon (DE), Chris Norbury (UK), et al.',
    fileName: 'NeX26-Pitch-CS-Local-Units.pptx',
    hook: 'Ein europäisches Event.\nEure lokale Wirkung.',
    whyItMatters: 'NeX26 ist E.ONs europäische Bühne. Für die Local Units bedeutet das: Zugang zu einem Premium-Setting, das lokal kaum replizierbar wäre. Kunden und Partner aus Euren Märkten erleben E.ON auf europäischem Top-Level.',
    benefits: [
      { title: 'European Visibility', text: 'Eure lokalen Erfolge auf der europäischen Bühne. Best Practices werden exportierbar.' },
      { title: 'Customer Access', text: 'Einladung Eurer Top-Kunden in ein Setting, das Commitment und Loyalty stärkt.' },
      { title: 'Cross-Market Learning', text: 'Was funktioniert in UK? Was in Nordics? NeX26 bringt die Learnings zusammen.' },
      { title: 'Content für lokale Märkte', text: 'Eventfilm, Cases, Social Content – adaptierbar für Eure lokalen Kanäle und Sprachen.' }
    ],
    yourRole: [
      'Kuratierung: Top 10–15 Kundeneinladungen pro Markt',
      'Lokale Best-Practice-Story für Content Engine',
      'Optional: Lokaler Speaker für Panel/Case',
      'Post-Event: Lokale Content-Adaption und Follow-up'
    ],
    askTitle: 'Was wir brauchen',
    asks: [
      'Kundenliste Top 10–15 pro Markt (bis April 2026)',
      'Ansprechpartner pro Unit für Koordination',
      '1 lokale Success Story für Content',
      'Commitment: Kundenbegleitung vor Ort'
    ]
  }
];

// ============================================================
// SHARED FOOTER (matches template)
// ============================================================
function addFooter(slide, pageNum) {
  slide.addShape('rect', {
    x: 0, y: 6.95, w: 10, h: 0.55,
    fill: { color: 'F5F5F5' }
  });
  slide.addText('E.ON New Energy Experience 2026 - Unit Pitch', {
    x: 0.5, y: 6.95, w: 7, h: 0.55,
    fontSize: 8, fontFace: BRIX_SANS, color: GRAY600, valign: 'middle'
  });
  slide.addText(pageNum, {
    x: 9.0, y: 6.95, w: 0.5, h: 0.55,
    fontSize: 8, fontFace: BRIX_SANS, color: GRAY600, valign: 'middle', align: 'right'
  });
}

// ============================================================
// GENERATE FUNCTION
// ============================================================
function generateUnitPitch(unit) {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'E.ON Design Machine';
  pptx.title = `NeX26 Unit Pitch – ${unit.name.replace('\n', ' ')}`;
  pptx.subject = `NeX26 Pitch for ${unit.name.replace('\n', ' ')}`;

  // ============================================================
  // SLIDE 1: Title (matches NeX26 Decision Paper template)
  // Template: dark left side with text, full-bleed image right
  // Footer bar with doc title + page number
  // ============================================================
  const s1 = pptx.addSlide();

  // Full dark background
  s1.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: 10, h: 7.5,
    fill: { color: BLACK }
  });

  // Right-side hero image (template: x=5.0, full height, ~8.3" wide)
  if (fs.existsSync(heroImagePath)) {
    s1.addImage({
      path: heroImagePath,
      x: 5.0, y: 0, w: 8.33, h: 7.5,
      sizing: { type: 'cover', w: 8.33, h: 7.5 }
    });
  } else {
    // Gradient fallback if no image
    s1.addShape(pptx.shapes.RECTANGLE, {
      x: 5.0, y: 0, w: 5.0, h: 7.5,
      fill: { color: DARK_RED }
    });
  }

  // Semi-transparent overlay on image for subtle blend
  s1.addShape(pptx.shapes.RECTANGLE, {
    x: 5.0, y: 0, w: 5.0, h: 7.5,
    fill: { color: BLACK, transparency: 70 }
  });

  // Left side: E.ON logo (white)
  const eonLogo = path.join(logosDir, 'eon-logo-white.png');
  if (fs.existsSync(eonLogo)) {
    s1.addImage({ path: eonLogo, x: 0.5, y: 0.5, h: 0.35 });
  } else {
    s1.addText('e.on', {
      x: 0.5, y: 0.45, w: 1.2, h: 0.4,
      fontSize: 24, fontFace: 'Georgia', color: WHITE, italic: true
    });
  }

  // Left side: "New Energy Experience 2026" title (like template slide 2)
  s1.addText('New Energy\nExperience 2026', {
    x: 0.5, y: 1.5, w: 4.0, h: 1.2,
    fontSize: 32, fontFace: BRIX_SANS, color: WHITE,
    bold: true, lineSpacingMultiple: 1.15
  });

  // Unit-specific subtitle block (bottom-left, like template)
  // Subtitle line 1: Unit name
  s1.addText(unit.name.replace('\n', ' '), {
    x: 0.5, y: 3.2, w: 4.0, h: 0.5,
    fontSize: 16, fontFace: BRIX_SANS, color: RED, bold: true
  });

  // Subtitle line 2: Role description
  s1.addText(unit.subtitle, {
    x: 0.5, y: 3.7, w: 4.0, h: 0.35,
    fontSize: 12, fontFace: BRIX_SANS, color: GRAY600
  });

  // Subtitle line 3: "Unit Pitch | January 2026"
  s1.addText('Unit Pitch | January 2026', {
    x: 0.5, y: 4.1, w: 4.0, h: 0.3,
    fontSize: 11, fontFace: BRIX_SANS, color: GRAY600
  });

  // Footer bar (dark, matching template)
  s1.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 6.95, w: 10, h: 0.55,
    fill: { color: '111111' }
  });

  // Footer text left: document title
  s1.addText('E.ON New Energy Experience 2026 - Unit Pitch', {
    x: 0.5, y: 6.95, w: 7, h: 0.55,
    fontSize: 8, fontFace: BRIX_SANS, color: GRAY600, valign: 'middle'
  });

  // Footer text right: page number
  s1.addText('1', {
    x: 9.0, y: 6.95, w: 0.5, h: 0.55,
    fontSize: 8, fontFace: BRIX_SANS, color: GRAY600, valign: 'middle', align: 'right'
  });

  // ============================================================
  // SLIDE 2: Warum NeX26 für Eure Unit
  // ============================================================
  const s2 = pptx.addSlide();

  // Top red accent line
  s2.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: 10, h: 0.05,
    fill: { color: RED }
  });

  // Section title
  s2.addText(`Warum NeX26 für ${unit.name.replace('\n', ' ')}`, {
    x: 0.5, y: 0.35, w: 9, h: 0.5,
    fontSize: 22, fontFace: BRIX_SANS, color: RED, bold: true
  });

  // Context paragraph
  s2.addText(unit.whyItMatters, {
    x: 0.5, y: 1.05, w: 9.0, h: 0.7,
    fontSize: 11, fontFace: BRIX_SANS, color: GRAY800,
    lineSpacingMultiple: 1.5
  });

  // 4 Benefit cards (2x2 grid)
  const cardW = 4.3;
  const cardH = 1.5;
  const cardGap = 0.3;
  const cardStartY = 2.0;

  unit.benefits.forEach((b, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cx = 0.5 + col * (cardW + cardGap);
    const cy = cardStartY + row * (cardH + 0.2);

    // Card bg
    s2.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: cx, y: cy, w: cardW, h: cardH,
      fill: { color: GRAY100 },
      rectRadius: 0.04
    });

    // Left accent
    s2.addShape(pptx.shapes.RECTANGLE, {
      x: cx, y: cy, w: 0.04, h: cardH,
      fill: { color: RED }
    });

    // Title
    s2.addText(b.title, {
      x: cx + 0.2, y: cy + 0.12, w: cardW - 0.4, h: 0.3,
      fontSize: 11, fontFace: BRIX_SANS, color: RED, bold: true
    });

    // Text
    s2.addText(b.text, {
      x: cx + 0.2, y: cy + 0.45, w: cardW - 0.4, h: 0.95,
      fontSize: 10, fontFace: BRIX_SANS, color: GRAY600,
      lineSpacingMultiple: 1.4, valign: 'top'
    });
  });

  // Footer bar
  addFooter(s2, '2');

  // ============================================================
  // SLIDE 3: Eure Rolle + Was wir brauchen
  // ============================================================
  const s3 = pptx.addSlide();

  // Top red accent line
  s3.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: 10, h: 0.05,
    fill: { color: RED }
  });

  // LEFT title
  s3.addText('Eure Rolle bei NeX26', {
    x: 0.5, y: 0.35, w: 4.3, h: 0.5,
    fontSize: 22, fontFace: BRIX_SANS, color: RED, bold: true
  });

  // RIGHT title
  s3.addText(unit.askTitle, {
    x: 5.3, y: 0.35, w: 4.2, h: 0.5,
    fontSize: 22, fontFace: BRIX_SANS, color: DARK_RED, bold: true
  });

  // Vertical divider
  s3.addShape(pptx.shapes.RECTANGLE, {
    x: 5.0, y: 1.0, w: 0.015, h: 4.5,
    fill: { color: GRAY200 }
  });

  // LEFT: Was Ihr beitragt
  s3.addText('Was Ihr beitragt', {
    x: 0.5, y: 1.0, w: 4.2, h: 0.35,
    fontSize: 12, fontFace: BRIX_SANS, color: BLACK, bold: true
  });

  let roleY = 1.5;
  unit.yourRole.forEach((r, i) => {
    s3.addShape(pptx.shapes.OVAL, {
      x: 0.5, y: roleY + 0.02, w: 0.24, h: 0.24,
      fill: { color: RED }
    });
    s3.addText(`${i + 1}`, {
      x: 0.5, y: roleY + 0.02, w: 0.24, h: 0.24,
      fontSize: 9, fontFace: BRIX_SANS, color: WHITE, bold: true,
      align: 'center', valign: 'middle'
    });
    s3.addText(r, {
      x: 0.9, y: roleY, w: 3.9, h: 0.5,
      fontSize: 10, fontFace: BRIX_SANS, color: GRAY800,
      lineSpacingMultiple: 1.3, valign: 'top'
    });
    roleY += 0.6;
  });

  // RIGHT: Was wir brauchen
  s3.addText('Für eine erfolgreiche Umsetzung brauchen wir:', {
    x: 5.3, y: 1.0, w: 4.2, h: 0.35,
    fontSize: 10, fontFace: BRIX_SANS, color: GRAY600
  });

  let askY = 1.5;
  unit.asks.forEach((a) => {
    s3.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: 5.3, y: askY + 0.05, w: 0.2, h: 0.2,
      line: { color: RED, width: 1.2 },
      fill: { color: WHITE },
      rectRadius: 0.03
    });
    s3.addText(a, {
      x: 5.65, y: askY, w: 3.9, h: 0.5,
      fontSize: 10, fontFace: BRIX_SANS, color: GRAY800,
      lineSpacingMultiple: 1.3, valign: 'top'
    });
    askY += 0.6;
  });

  // Nächster Schritt box (bottom)
  s3.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 0.5, y: 5.3, w: 9.0, h: 1.1,
    fill: { color: RED },
    rectRadius: 0.04
  });

  s3.addText('Nächster Schritt', {
    x: 0.7, y: 5.35, w: 3, h: 0.3,
    fontSize: 11, fontFace: BRIX_SANS, color: WHITE, bold: true
  });

  s3.addText(`Alignment-Call mit ${unit.lead} und NeX26 Core Team  →  Scope, Timeline und Ownership klären`, {
    x: 0.7, y: 5.65, w: 8.6, h: 0.6,
    fontSize: 10, fontFace: BRIX_SANS, color: WHITE,
    lineSpacingMultiple: 1.35
  });

  // Footer
  addFooter(s3, '3');

  // ============================================================
  // SLIDE 4: NeX26 auf einen Blick (Kontext-Slide)
  // ============================================================
  const s4 = pptx.addSlide();

  // Top red accent line
  s4.addShape(pptx.shapes.RECTANGLE, {
    x: 0, y: 0, w: 10, h: 0.05,
    fill: { color: RED }
  });

  s4.addText('NeX26 auf einen Blick', {
    x: 0.5, y: 0.35, w: 9, h: 0.5,
    fontSize: 22, fontFace: BRIX_SANS, color: RED, bold: true
  });

  // Key facts
  const facts = [
    { label: 'Event', value: 'E.ON New Energy Experience 2026' },
    { label: 'Datum', value: 'Mittwoch, 16. September 2026' },
    { label: 'Location', value: 'Elbphilharmonie, Hamburg (Großer Saal)' },
    { label: 'Format', value: 'Standalone E.ON Flagship Conference' },
    { label: 'Extension', value: 'NeX26 Satellite @ IAA Transportation, Hannover (14.–19.09.)' },
    { label: 'Audience', value: '~500 kuratierte Gäste: Kunden, Partner, Politik, Media, E.ON Leaders' },
    { label: 'Positionierung', value: 'E.ON als European Energy Playmaker – Owned Platform, Full Narrative Control' }
  ];

  let factY = 1.1;
  facts.forEach((f) => {
    s4.addText(f.label, {
      x: 0.5, y: factY, w: 1.8, h: 0.4,
      fontSize: 10, fontFace: BRIX_SANS, color: RED, bold: true, valign: 'top'
    });
    s4.addText(f.value, {
      x: 2.4, y: factY, w: 7.1, h: 0.4,
      fontSize: 10, fontFace: BRIX_SANS, color: GRAY800, valign: 'top'
    });
    s4.addShape(pptx.shapes.RECTANGLE, {
      x: 0.5, y: factY + 0.42, w: 9.0, h: 0.008,
      fill: { color: GRAY200 }
    });
    factY += 0.5;
  });

  // Event Zones
  s4.addText('Event-Architektur', {
    x: 0.5, y: factY + 0.1, w: 9, h: 0.35,
    fontSize: 12, fontFace: BRIX_SANS, color: BLACK, bold: true
  });

  const zones = [
    { name: 'Flexibility Stage', desc: 'Keynotes, Cases, Panels' },
    { name: 'Explorer Zones', desc: 'Mitmach-Stationen' },
    { name: 'Sales & Partner Lounge', desc: 'Meetings, Demos' },
    { name: 'Networking Experience', desc: 'Dinner, Music' }
  ];

  const zoneY = factY + 0.5;
  zones.forEach((z, i) => {
    const zx = 0.5 + i * 2.35;
    s4.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: zx, y: zoneY, w: 2.15, h: 0.65,
      fill: { color: GRAY100 },
      rectRadius: 0.04
    });
    s4.addShape(pptx.shapes.RECTANGLE, {
      x: zx, y: zoneY, w: 2.15, h: 0.04,
      fill: { color: RED }
    });
    s4.addText(z.name, {
      x: zx + 0.1, y: zoneY + 0.08, w: 1.95, h: 0.25,
      fontSize: 10, fontFace: BRIX_SANS, color: BLACK, bold: true
    });
    s4.addText(z.desc, {
      x: zx + 0.1, y: zoneY + 0.33, w: 1.95, h: 0.25,
      fontSize: 9, fontFace: BRIX_SANS, color: GRAY600
    });
  });

  // Contact info
  s4.addText('Kontakt: experience@eon.com  |  jonas.bohlender.external@eon.com', {
    x: 0.5, y: zoneY + 0.85, w: 9.0, h: 0.3,
    fontSize: 9, fontFace: BRIX_SANS, color: GRAY600
  });

  // Footer
  addFooter(s4, '4');

  // SAVE
  const outputPath = path.join(__dirname, unit.fileName);
  return pptx.writeFile({ fileName: outputPath })
    .then(() => {
      console.log(`✓ ${unit.fileName}`);
    });
}

// ============================================================
// RUN ALL
// ============================================================
console.log('Generating 6 NeX26 Unit Pitch Decks...\n');

Promise.all(units.map(u => generateUnitPitch(u)))
  .then(() => {
    console.log('\nAll 6 pitch decks generated successfully.');
  })
  .catch(err => {
    console.error('Error:', err);
  });
