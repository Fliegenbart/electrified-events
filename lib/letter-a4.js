/**
 * E.ON A4 Business Letter Compiler
 * DIN 5008 compliant - optimized for postal mail with window envelopes
 * 100% Brand Compliant - Based on E.ON Brand Hub Guidelines
 *
 * Format: DIN A4 (210mm × 297mm)
 * Typography: EON Brix Sans (body), EON Brix Head (accents)
 */

const fs = require('fs');
const path = require('path');
const { generateFontFaceCSS } = require('./font-embedder');

class LetterA4Compiler {
  constructor(assetsDir) {
    this.assetsDir = assetsDir;
    this.fontCSS = this.loadFonts();
    this.logoSvg = this.loadLogo();
    this.icons = this.loadIcons();
  }

  loadFonts() {
    const fontsDir = path.join(this.assetsDir, 'fonts');
    if (fs.existsSync(fontsDir)) {
      return generateFontFaceCSS(fontsDir);
    }
    return '';
  }

  loadLogo() {
    return {
      red: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 103 30"><path fill="#EA1B0A" d="M102.303 11.1c0 3.431-4.078 15.178-4.747 16.94-.44 1.159-1.283 1.323-2.374 1.323-1.976 0-3.466-.471-4.193-1.053a.66.66 0 0 1-.21-.754c.742-2.215 3.562-10.192 3.562-11.916 0-.943-.28-1.652-1.22-1.652-5.707 0-16.19 12.184-18.137 14.362-.637.712-1.57.862-2.66.862-1.35 0-2.787-.716-2.924-.787-.427-.22-.447-.465-.32-.98l.358-1.457c.655-2.668 4.052-12.539 6.407-17.888.1-.226.198-.414.71-.494.237-.037 1.016-.219 2.101-.219.796 0 2.343.057 3.118.473 0 0 .006-.012.006 1.29 0 .563.062 2.475 1.86 2.475 3.035 0 8.544-5.213 13.415-5.213 4.283 0 5.248 2.645 5.248 4.689m-60.595 4.313c0 .712-.83 2.672-.946 2.962-.746 1.84-2.7 2.138-4.076 2.138-2.064 0-2.773-.742-2.773-1.913 0-.905.762-2.47.862-2.7.93-2.13 2.593-2.362 4.234-2.362 1.392 0 2.699.58 2.699 1.875m-17.65-4.5c0-1.357-.064-3.3-1.124-3.3-3.45 0-9.51 5.28-10.118 5.887-.45.45-.114.412.487.412h7.757c2.748 0 2.998-.462 2.998-3m8.281.712c0 6.647-4.086 8.025-8.619 8.025h-3.184c-3.184 0-9.594-.188-9.594-.188-.514-.01-.9-.112-.9.188 0 2.168 2.451 5.438 6.184 5.438 2.94 0 4.834-1.838 5.246-2.273 0 0 3.378-.39 5.546-.39 2.105 0 5.209.337 5.209 1.537 0 2.342-7.6 6.038-13.977 6.038C8.648 30 0 24.78 0 18.488 0 7.943 20.337 0 26.269 0c5.342 0 6.07 8.514 6.07 11.625m25.482-.225c-.723 0-1.798.113-2.286.787-1.826 2.53-3.035 8.854-3.035 10.613 0 1.201.834 1.125 1.948 1.125.649 0 1.695.016 2.286-.6 1.604-1.671 2.988-9.247 2.988-10.615 0-.973-.07-1.31-1.9-1.31m12.066-.338c0 2.888-2.849 9.227-3.764 10.988-3.827 7.362-8.939 7.313-14.71 7.313-2.82 0-9.106.032-9.106-5.25 0-2.363 2.057-6.694 3.747-10.8.719-1.746 3.78-7.613 14.203-7.613 4.299 0 9.63.675 9.63 5.362"/></svg>`
    };
  }

  loadIcons() {
    const iconsDir = path.join(this.assetsDir, 'icons');
    const icons = {};
    if (fs.existsSync(iconsDir)) {
      const files = fs.readdirSync(iconsDir).filter(f => f.endsWith('.svg'));
      for (const file of files) {
        const name = path.basename(file, '.svg');
        const content = fs.readFileSync(path.join(iconsDir, file), 'utf8');
        icons[name] = content;
      }
    }
    return icons;
  }

  generateCSS() {
    return `
/*
 * E.ON Business Letter CSS
 * DIN 5008 Form B compliant - One-Page Optimized
 * 100% Brand compliant
 */

${this.fontCSS}

:root {
  /* === E.ON BRAND COLORS === */
  --eon-red: #EA1B0A;
  --eon-dark-red: #B81702;
  --white: #FFFFFF;
  --black: #000000;
  --warm-gray-100: #F5F5F5;
  --warm-gray-600: #737373;
  --warm-gray-800: #404040;

  /* === E.ON TYPOGRAPHY === */
  --font-head: 'EON Brix Head', Georgia, serif;
  --font-sans: 'EON Brix Sans', Arial, sans-serif;

  /* === DIN 5008 MEASUREMENTS === */
  --page-width: 210mm;
  --page-height: 297mm;
  --margin-left: 25mm;
  --margin-right: 15mm;
  --margin-top: 20mm;
  --margin-bottom: 20mm;

  /* Fold marks */
  --fold-mark-1: 105mm;
  --fold-mark-2: 210mm;
  --punch-mark: 148.5mm;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

@page {
  size: A4;
  margin: 0;
}

body {
  font-family: var(--font-sans);
  font-size: 10pt;
  line-height: 1.45;
  color: var(--black);
  background: white;
  -webkit-font-smoothing: antialiased;
}

.letter {
  width: var(--page-width);
  height: var(--page-height);
  position: relative;
  background: white;
  padding: var(--margin-top) var(--margin-right) var(--margin-bottom) var(--margin-left);
  overflow: hidden;
}

/* === FOLD & PUNCH MARKS === */
.fold-marks {
  position: absolute;
  left: 0;
  top: 0;
  width: 10mm;
  height: 100%;
  pointer-events: none;
}

.fold-mark {
  position: absolute;
  left: 5mm;
  width: 5mm;
  height: 0;
  border-top: 0.5pt solid var(--warm-gray-600);
}

.fold-mark--1 { top: var(--fold-mark-1); }
.fold-mark--2 { top: var(--fold-mark-2); }
.fold-mark--punch { top: var(--punch-mark); }

/* === HEADER / LETTERHEAD === */
.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12mm;
}

.logo {
  height: 22px;
  width: auto;
}

.logo svg {
  height: 22px;
  width: auto;
}

.header-info {
  text-align: right;
  font-size: 8pt;
  color: var(--warm-gray-600);
  line-height: 1.3;
}

.header-info strong {
  color: var(--eon-red);
  font-weight: 700;
}

/* === RETURN ADDRESS === */
.return-address {
  font-size: 7pt;
  color: var(--warm-gray-600);
  margin-bottom: 2mm;
}

/* === RECIPIENT ADDRESS === */
.address-block {
  min-height: 27mm;
  margin-bottom: 5mm;
  font-size: 10pt;
  line-height: 1.35;
}

.address-block .company:not(.placeholder) { font-weight: 700; }
.address-block .name:not(.placeholder) { font-weight: 700; }

/* === INFO LINE === */
.info-line {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 6mm;
  font-size: 9pt;
  color: var(--warm-gray-800);
}

/* === SUBJECT LINE === */
.subject {
  font-family: var(--font-sans);
  font-size: 11pt;
  font-weight: 700;
  color: var(--black);
  margin-bottom: 5mm;
}

.subject .event-name {
  color: var(--eon-red);
}

/* === SALUTATION === */
.salutation {
  margin-bottom: 3mm;
}

/* === BODY TEXT === */
.body {
  margin-bottom: 4mm;
}

.body p {
  margin-bottom: 2mm;
  text-align: justify;
  hyphens: auto;
}

.body p:last-child {
  margin-bottom: 0;
}

/* === EVENT INFO BOX === */
.event-box {
  background: var(--warm-gray-100);
  padding: 4mm;
  margin: 4mm 0;
  border-left: 2pt solid var(--eon-red);
}

.event-box-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 4mm;
}

.event-box-title {
  font-family: var(--font-head);
  font-size: 12pt;
  font-style: italic;
  color: var(--eon-red);
}

.event-box-details {
  font-size: 9pt;
  text-align: right;
  line-height: 1.35;
}

.event-box-details strong {
  color: var(--black);
  display: block;
}

/* === HIGHLIGHTS GRID === */
.highlights-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2mm 4mm;
}

.highlight-item {
  display: flex;
  align-items: flex-start;
  gap: 2mm;
  padding: 2mm;
  background: white;
}

.highlight-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  margin-top: 1px;
}

.highlight-icon svg {
  width: 100%;
  height: 100%;
}

.highlight-content {
  flex: 1;
}

.highlight-title {
  font-size: 8pt;
  font-weight: 700;
  color: var(--warm-gray-800);
  margin-bottom: 0.5mm;
}

.highlight-text {
  font-size: 7.5pt;
  color: var(--warm-gray-600);
  line-height: 1.3;
}

/* === CTA STRIP === */
.cta-strip {
  background: var(--eon-red);
  color: white;
  padding: 2.5mm 4mm;
  margin-top: 3mm;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 9pt;
}

.cta-strip strong {
  font-weight: 700;
}

.cta-strip .cta-url {
  font-weight: 700;
  background: rgba(255,255,255,0.15);
  padding: 1.5mm 3mm;
}

/* === CLOSING === */
.closing {
  margin-top: 4mm;
  margin-bottom: 8mm;
}

/* === SIGNATURE === */
.signature {
  margin-bottom: 4mm;
}

.signature .name {
  font-weight: 700;
  color: var(--eon-red);
}

.signature .title {
  font-size: 9pt;
  color: var(--warm-gray-600);
}

/* === FOOTER === */
.footer {
  position: absolute;
  bottom: 12mm;
  left: var(--margin-left);
  right: var(--margin-right);
  font-size: 6.5pt;
  color: var(--warm-gray-600);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 3mm;
}

.footer-col strong {
  display: block;
  font-weight: 700;
  color: var(--warm-gray-800);
  margin-bottom: 0.5mm;
}

/* === MAIL MERGE PLACEHOLDERS === */
.placeholder {
  color: var(--black);
  font-weight: 400;
  font-style: normal;
}

/* === PRINT === */
@media print {
  body { background: white; }
  .letter {
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
}
`;
  }

  compile(data, options = {}) {
    const e = data.event || {};
    const l = data.letter || {};

    // Icons aus assets/icons (gleiche wie in invitation-4page.js)
    const expeditionIcon = this.icons['target-flag'] || '';
    const workshopIcon = this.icons['laptop-chart'] || '';
    const stageIcon = this.icons['world'] || '';
    const networkIcon = this.icons['shaking'] || '';
    const expertIcon = this.icons['check-circle'] || '';
    const energyIcon = this.icons['generate-renewable-energy'] || '';
    const sender = data.sender || {
      company: 'E.ON Energie Deutschland GmbH',
      department: 'E.ON Drive',
      street: 'Arnulfstraße 203',
      city: '80634 München',
      country: 'Deutschland',
      phone: '+49 89 1254-0',
      email: 'info@eon.de',
      web: 'www.eon.de'
    };

    // Mail merge placeholders or actual values
    const recipient = options.recipient || {
      company: '{{Firma}}',
      title: '{{Anrede}}',
      firstName: '{{Vorname}}',
      lastName: '{{Nachname}}',
      street: '{{Straße}}',
      zip: '{{PLZ}}',
      city: '{{Ort}}'
    };

    const salutation = options.salutation || '{{Anrede}} {{Titel}} {{Nachname}}';
    const date = options.date || this.formatDate(new Date());
    const location = options.location || 'München';

    return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>E.ON Einladung - ${this.escapeHtml(e.headline || 'eXPEDITION 2026')}</title>
  <style>${this.generateCSS()}</style>
</head>
<body>
  <div class="letter">
    <!-- Fold marks for window envelope -->
    <div class="fold-marks">
      <div class="fold-mark fold-mark--1"></div>
      <div class="fold-mark fold-mark--2"></div>
      <div class="fold-mark fold-mark--punch"></div>
    </div>

    <!-- Header with logo -->
    <div class="header">
      <div class="logo">${this.logoSvg.red}</div>
      <div class="header-info">
        <strong>${this.escapeHtml(sender.department)}</strong><br>
        ${this.escapeHtml(sender.company)}
      </div>
    </div>

    <!-- Return address line -->
    <div class="return-address">
      ${this.escapeHtml(sender.company)} · ${this.escapeHtml(sender.street)} · ${this.escapeHtml(sender.city)}
    </div>

    <!-- Recipient address block -->
    <div class="address-block">
      ${recipient.company !== '{{Firma}}' ? `<div class="company">${this.escapeHtml(recipient.company)}</div>` : `<div class="company placeholder">${recipient.company}</div>`}
      <div class="name ${recipient.firstName === '{{Vorname}}' ? 'placeholder' : ''}">${recipient.title} ${recipient.firstName} ${recipient.lastName}</div>
      <div class="${recipient.street === '{{Straße}}' ? 'placeholder' : ''}">${recipient.street}</div>
      <div class="${recipient.zip === '{{PLZ}}' ? 'placeholder' : ''}">${recipient.zip} ${recipient.city}</div>
    </div>

    <!-- Date and location -->
    <div class="info-line">
      <div class="location-date">${this.escapeHtml(location)}, ${this.escapeHtml(date)}</div>
    </div>

    <!-- Subject line -->
    <div class="subject">
      Einladung zur <span class="event-name">${this.escapeHtml(e.headline || 'E.ON eXPEDITION 2026')}</span>
    </div>

    <!-- Salutation -->
    <div class="salutation">
      ${salutation === '{{Anrede}} {{Titel}} {{Nachname}}' ? `<span class="placeholder">${salutation}</span>,` : `${this.escapeHtml(salutation)},`}
    </div>

    <!-- Body text -->
    <div class="body">
      <p>die Energiewelt verändert sich rasant – und wir bei E.ON gestalten diese Transformation aktiv mit. Wir laden Sie herzlich ein, Teil unserer E.ON eXPEDITION 2026 zu sein: ein exklusiver Tag voller Inspiration, Innovation und echtem Austausch im E.ON TestingLab in Essen.</p>
    </div>

    <!-- Event Info Box with all details -->
    <div class="event-box">
      <div class="event-box-header">
        <div class="event-box-title">E.ON eXPEDITION 2026</div>
        <div class="event-box-details">
          <strong>${this.escapeHtml(e.date || '22. April 2026')} · ${this.escapeHtml(e.programm || '13:00–21:00 Uhr')}</strong>
          ${this.escapeHtml(e.venue || 'E.ON TestingLab')} · ${this.escapeHtml(e.address || 'Daniel-Eckhardt-Straße 5, 45356 Essen')}
        </div>
      </div>

      <!-- 6 Highlights Grid -->
      <div class="highlights-grid">
        <div class="highlight-item">
          <div class="highlight-icon">${expeditionIcon}</div>
          <div class="highlight-content">
            <div class="highlight-title">eXPEDITION Touren</div>
            <div class="highlight-text">Geführte Rundgänge durch Europas größtes TestingLab mit Live-Demonstrationen.</div>
          </div>
        </div>
        <div class="highlight-item">
          <div class="highlight-icon">${workshopIcon}</div>
          <div class="highlight-content">
            <div class="highlight-title">Workshops</div>
            <div class="highlight-text">Praxisorientierte Sessions zu aktuellen Herausforderungen in Energie und Mobilität.</div>
          </div>
        </div>
        <div class="highlight-item">
          <div class="highlight-icon">${stageIcon}</div>
          <div class="highlight-content">
            <div class="highlight-title">Bühnenprogramm</div>
            <div class="highlight-text">Keynotes und Panels mit Branchenexperten und Innovationsführern.</div>
          </div>
        </div>
        <div class="highlight-item">
          <div class="highlight-icon">${networkIcon}</div>
          <div class="highlight-content">
            <div class="highlight-title">Networking</div>
            <div class="highlight-text">Vernetzen Sie sich mit Gleichgesinnten und knüpfen Sie wertvolle Kontakte.</div>
          </div>
        </div>
        <div class="highlight-item">
          <div class="highlight-icon">${expertIcon}</div>
          <div class="highlight-content">
            <div class="highlight-title">Expertenberatung</div>
            <div class="highlight-text">Individuelle Gespräche mit unseren Spezialisten zu Ihren Anforderungen.</div>
          </div>
        </div>
        <div class="highlight-item">
          <div class="highlight-icon">${energyIcon}</div>
          <div class="highlight-content">
            <div class="highlight-title">Live erleben</div>
            <div class="highlight-text">Testen Sie neueste Ladetechnologien und Energielösungen im Praxiseinsatz.</div>
          </div>
        </div>
      </div>

      <!-- CTA Strip -->
      <div class="cta-strip">
        <div><strong>Jetzt anmelden</strong> – Ihr Anmeldecode: expedition26</div>
        <div class="cta-url">${this.escapeHtml(e.cta || 'eon-drive.de/expedition2026')}</div>
      </div>
    </div>

    <!-- Closing text -->
    <div class="body">
      <p>Die Teilnahme ist für Sie selbstverständlich kostenfrei – it's on us. Wir freuen uns darauf, Sie persönlich in Essen begrüßen zu dürfen.</p>
    </div>

    <!-- Closing -->
    <div class="closing">
      Mit freundlichen Grüßen
    </div>

    <!-- Signature -->
    <div class="signature">
      <div class="name">${this.escapeHtml(l.senderName || 'Ihr E.ON Drive Team')}</div>
      ${l.senderTitle ? `<div class="title">${this.escapeHtml(l.senderTitle)}</div>` : ''}
    </div>

    <!-- Footer -->
    <div class="footer">
      <div class="footer-col">
        <strong>E.ON Energie Deutschland GmbH</strong>
        Arnulfstraße 203<br>
        80634 München
      </div>
      <div class="footer-col">
        <strong>Kontakt</strong>
        Tel: +49 89 1254-0<br>
        info@eon.de
      </div>
      <div class="footer-col">
        <strong>Geschäftsführung</strong>
        Filip Thon (Vors.)<br>
        Victoria Ossadnik
      </div>
      <div class="footer-col">
        <strong>Registergericht</strong>
        München HRB 129115<br>
        USt-IdNr. DE811154058
      </div>
    </div>
  </div>
</body>
</html>`;
  }

  formatDate(date) {
    const months = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
                    'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
    return `${date.getDate()}. ${months[date.getMonth()]} ${date.getFullYear()}`;
  }

  escapeHtml(text) {
    if (!text) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}

module.exports = LetterA4Compiler;
