/**
 * E.ON 4-Page Invitation Compiler
 * 100% Brand Compliant - Based on E.ON Brand Hub Guidelines
 *
 * Format: DIN lang quer (210mm × 99mm) with Wickelfalz
 * Grid: 4 columns, 5mm gutter, 8mm margin
 * Typography: EON Brix Head (headlines, italic), EON Brix Sans (body)
 * Colors: E.ON Red #EA1B0A, gradients 135deg
 */

const fs = require('fs');
const path = require('path');
const { generateFontFaceCSS } = require('./font-embedder');

class Invitation4PageCompiler {
  constructor(assetsDir) {
    this.assetsDir = assetsDir;
    this.fontCSS = this.loadFonts();
    this.icons = this.loadIcons();
    this.logoSvg = this.loadLogo();
    this.eventLogo = this.loadEventLogo();
    this.images = this.loadImages();
  }

  loadImages() {
    const imagesDir = path.join(this.assetsDir, 'images');
    const images = {};
    if (fs.existsSync(imagesDir)) {
      const b64Files = fs.readdirSync(imagesDir).filter(f => f.endsWith('.b64'));
      for (const file of b64Files) {
        const name = file.replace('.b64', '');
        const content = fs.readFileSync(path.join(imagesDir, file), 'utf8').trim();
        images[name] = `data:image/jpeg;base64,${content}`;
      }
    }
    return images;
  }

  loadFonts() {
    const fontsDir = path.join(this.assetsDir, 'fonts');
    if (fs.existsSync(fontsDir)) {
      return generateFontFaceCSS(fontsDir);
    }
    return '';
  }

  loadIcons() {
    const iconsDir = path.join(this.assetsDir, 'icons');
    const icons = {};
    if (fs.existsSync(iconsDir)) {
      const files = fs.readdirSync(iconsDir).filter(f => f.endsWith('.svg'));
      for (const file of files) {
        const name = file.replace('.svg', '').toLowerCase().replace(/-/g, '_');
        const content = fs.readFileSync(path.join(iconsDir, file), 'utf8');
        icons[name] = content;
      }
    }
    return icons;
  }

  loadLogo() {
    return {
      white: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 103 30"><path fill="#FFFFFF" d="M102.303 11.1c0 3.431-4.078 15.178-4.747 16.94-.44 1.159-1.283 1.323-2.374 1.323-1.976 0-3.466-.471-4.193-1.053a.66.66 0 0 1-.21-.754c.742-2.215 3.562-10.192 3.562-11.916 0-.943-.28-1.652-1.22-1.652-5.707 0-16.19 12.184-18.137 14.362-.637.712-1.57.862-2.66.862-1.35 0-2.787-.716-2.924-.787-.427-.22-.447-.465-.32-.98l.358-1.457c.655-2.668 4.052-12.539 6.407-17.888.1-.226.198-.414.71-.494.237-.037 1.016-.219 2.101-.219.796 0 2.343.057 3.118.473 0 0 .006-.012.006 1.29 0 .563.062 2.475 1.86 2.475 3.035 0 8.544-5.213 13.415-5.213 4.283 0 5.248 2.645 5.248 4.689m-60.595 4.313c0 .712-.83 2.672-.946 2.962-.746 1.84-2.7 2.138-4.076 2.138-2.064 0-2.773-.742-2.773-1.913 0-.905.762-2.47.862-2.7.93-2.13 2.593-2.362 4.234-2.362 1.392 0 2.699.58 2.699 1.875m-17.65-4.5c0-1.357-.064-3.3-1.124-3.3-3.45 0-9.51 5.28-10.118 5.887-.45.45-.114.412.487.412h7.757c2.748 0 2.998-.462 2.998-3m8.281.712c0 6.647-4.086 8.025-8.619 8.025h-3.184c-3.184 0-9.594-.188-9.594-.188-.514-.01-.9-.112-.9.188 0 2.168 2.451 5.438 6.184 5.438 2.94 0 4.834-1.838 5.246-2.273 0 0 3.378-.39 5.546-.39 2.105 0 5.209.337 5.209 1.537 0 2.342-7.6 6.038-13.977 6.038C8.648 30 0 24.78 0 18.488 0 7.943 20.337 0 26.269 0c5.342 0 6.07 8.514 6.07 11.625m25.482-.225c-.723 0-1.798.113-2.286.787-1.826 2.53-3.035 8.854-3.035 10.613 0 1.201.834 1.125 1.948 1.125.649 0 1.695.016 2.286-.6 1.604-1.671 2.988-9.247 2.988-10.615 0-.973-.07-1.31-1.9-1.31m12.066-.338c0 2.888-2.849 9.227-3.764 10.988-3.827 7.362-8.939 7.313-14.71 7.313-2.82 0-9.106.032-9.106-5.25 0-2.363 2.057-6.694 3.747-10.8.719-1.746 3.78-7.613 14.203-7.613 4.299 0 9.63.675 9.63 5.362"/></svg>`,
      red: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 103 30"><path fill="#EA1B0A" d="M102.303 11.1c0 3.431-4.078 15.178-4.747 16.94-.44 1.159-1.283 1.323-2.374 1.323-1.976 0-3.466-.471-4.193-1.053a.66.66 0 0 1-.21-.754c.742-2.215 3.562-10.192 3.562-11.916 0-.943-.28-1.652-1.22-1.652-5.707 0-16.19 12.184-18.137 14.362-.637.712-1.57.862-2.66.862-1.35 0-2.787-.716-2.924-.787-.427-.22-.447-.465-.32-.98l.358-1.457c.655-2.668 4.052-12.539 6.407-17.888.1-.226.198-.414.71-.494.237-.037 1.016-.219 2.101-.219.796 0 2.343.057 3.118.473 0 0 .006-.012.006 1.29 0 .563.062 2.475 1.86 2.475 3.035 0 8.544-5.213 13.415-5.213 4.283 0 5.248 2.645 5.248 4.689m-60.595 4.313c0 .712-.83 2.672-.946 2.962-.746 1.84-2.7 2.138-4.076 2.138-2.064 0-2.773-.742-2.773-1.913 0-.905.762-2.47.862-2.7.93-2.13 2.593-2.362 4.234-2.362 1.392 0 2.699.58 2.699 1.875m-17.65-4.5c0-1.357-.064-3.3-1.124-3.3-3.45 0-9.51 5.28-10.118 5.887-.45.45-.114.412.487.412h7.757c2.748 0 2.998-.462 2.998-3m8.281.712c0 6.647-4.086 8.025-8.619 8.025h-3.184c-3.184 0-9.594-.188-9.594-.188-.514-.01-.9-.112-.9.188 0 2.168 2.451 5.438 6.184 5.438 2.94 0 4.834-1.838 5.246-2.273 0 0 3.378-.39 5.546-.39 2.105 0 5.209.337 5.209 1.537 0 2.342-7.6 6.038-13.977 6.038C8.648 30 0 24.78 0 18.488 0 7.943 20.337 0 26.269 0c5.342 0 6.07 8.514 6.07 11.625m25.482-.225c-.723 0-1.798.113-2.286.787-1.826 2.53-3.035 8.854-3.035 10.613 0 1.201.834 1.125 1.948 1.125.649 0 1.695.016 2.286-.6 1.604-1.671 2.988-9.247 2.988-10.615 0-.973-.07-1.31-1.9-1.31m12.066-.338c0 2.888-2.849 9.227-3.764 10.988-3.827 7.362-8.939 7.313-14.71 7.313-2.82 0-9.106.032-9.106-5.25 0-2.363 2.057-6.694 3.747-10.8.719-1.746 3.78-7.613 14.203-7.613 4.299 0 9.63.675 9.63 5.362"/></svg>`
    };
  }

  loadEventLogo() {
    // Use PNG for better PDF compatibility (SVG gradients can have rendering issues)
    const pngB64Path = path.join(this.assetsDir, 'logos', 'expedition-logo-gradient-x.b64');
    if (fs.existsSync(pngB64Path)) {
      const b64 = fs.readFileSync(pngB64Path, 'utf8').trim();
      return `<img src="data:image/png;base64,${b64}" alt="eXPEDITION 2026" style="width: 100%; height: auto;">`;
    }
    // Fallback to SVG
    const svgPath = path.join(this.assetsDir, 'logos', 'expedition-logo-gradient-x.svg');
    if (fs.existsSync(svgPath)) {
      return fs.readFileSync(svgPath, 'utf8');
    }
    return null;
  }

  generateCSS() {
    return `
/*
 * E.ON Brand Design System CSS
 * 100% compliant with Brand Hub Guidelines
 */

${this.fontCSS}

:root {
  /* === E.ON BRAND COLORS === */
  /* Primary */
  --eon-red: #EA1B0A;
  /* Secondary */
  --eon-dark-red: #B81702;
  --eon-bright-red: #FF2511;
  /* Neutral */
  --white: #FFFFFF;
  --black: #000000;
  --warm-gray-100: #F5F5F5;
  --warm-gray-200: #E8E8E8;
  --warm-gray-400: #BFBFBF;
  --warm-gray-600: #737373;
  --warm-gray-800: #404040;

  /* === E.ON GRADIENTS (135deg) === */
  --gradient-primary: linear-gradient(135deg, #FF2511 0%, #EA1B0A 50%, #B81702 100%);
  --gradient-subtle: linear-gradient(180deg, #EA1B0A 0%, #B81702 100%);
  /* Image overlay per Brand Guidelines */
  --overlay-gradient: linear-gradient(135deg, rgba(234, 27, 10, 0.8) 0%, rgba(139, 10, 74, 0.6) 100%);
  --overlay-dark: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.7) 100%);

  /* === E.ON TYPOGRAPHY === */
  --font-head: 'EON Brix Head', Georgia, serif;
  --font-sans: 'EON Brix Sans', Arial, sans-serif;
  --font-slab: 'EON Brix Slab', Georgia, serif;

  /* === E.ON 4-UNIT SPACING SYSTEM === */
  --unit: 4px;
  --space-xs: 4px;   /* 1 unit */
  --space-sm: 8px;   /* 2 units */
  --space-md: 16px;  /* 4 units */
  --space-lg: 24px;  /* 6 units */
  --space-xl: 32px;  /* 8 units */
  --space-2xl: 48px; /* 12 units */

  /* === PRINT LAYOUT (DIN lang quer) === */
  --page-width: 210mm;
  --page-height: 99mm;
  --bleed: 3mm;
  --safe-area: 5mm;
  --margin: 8mm;
  --gutter: 5mm;

  /* === COMPONENT SPECS === */
  --button-padding: 16px 40px;
  --button-radius: 0;
  --card-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  --card-radius: 0;
  --card-padding: 24px;

  /* === LOGO === */
  --logo-clearspace: 1.5; /* × logo height */
  --logo-min-width: 80px;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

@page {
  size: 420mm 99mm;
  margin: 0;
}

body {
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.6;
  color: var(--black);
  background: var(--warm-gray-200);
  -webkit-font-smoothing: antialiased;
}

/* === PREVIEW CONTAINER === */
.preview {
  display: flex;
  flex-direction: column;
  gap: var(--space-2xl);
  padding: var(--space-2xl);
  max-width: 1400px;
  margin: 0 auto;
}

.spread-wrap {
  background: var(--white);
  box-shadow: var(--card-shadow);
}

.spread-label {
  /* Overline style per Brand Guidelines */
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--warm-gray-600);
  margin-bottom: var(--space-md);
}

.spread {
  display: flex;
}

/* === PAGE BASE === */
.page {
  width: var(--page-width);
  height: var(--page-height);
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  background-clip: padding-box;
  isolation: isolate;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  transform: translateZ(0);
}

/* === PAGE 1: COVER ===
   Hero with image, gradient overlay, text bottom-left
   Per Brand Guidelines: heroHeadline in Brix Head Italic, white on gradient/image
*/
.page--cover {
  background-color: #1a1a1a;
  color: var(--white);
  z-index: 1;
}

.page--cover .cover-image {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
}

.page--cover .cover-overlay {
  position: absolute;
  inset: 0;
  background: var(--overlay-dark);
}

.page--cover .logo {
  position: absolute;
  top: var(--margin);
  right: var(--margin);
  height: 30px;
  z-index: 2;
}

.page--cover .logo svg {
  height: 30px;
  width: auto;
  display: block;
}

.page--cover .event-logo {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 360px;
  height: auto;
  z-index: 2;
}

.page--cover .event-logo svg {
  width: 100%;
  height: auto;
}

.page--cover .content {
  position: absolute;
  bottom: var(--margin);
  left: var(--margin);
  right: var(--margin);
  z-index: 2;
}

/* Overline style */
.page--cover .overline {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: var(--space-sm);
}

/* Hero Headline - Brix Head Italic per Brand */
.page--cover .headline {
  font-family: var(--font-head);
  font-size: 36px;
  font-style: italic;
  font-weight: 400;
  line-height: 1.1;
  margin-bottom: var(--space-sm);
}

/* Caption style */
.page--cover .subline {
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 400;
  line-height: 1.4;
}

/* === PAGE 2: LETTER ===
   60/40 split layout per Brand Guidelines
   Text left, image right with E.ON overlay
*/
.page--letter {
  background: var(--white);
  display: flex;
}

.page--letter .text-col {
  width: 60%;
  padding: var(--margin);
  display: flex;
  flex-direction: column;
}

.page--letter .image-col {
  width: 40%;
  position: relative;
  background-size: cover;
  background-position: center;
}

.page--letter .image-overlay {
  position: absolute;
  inset: 0;
  background: var(--overlay-gradient);
}

.page--letter .image-content {
  position: absolute;
  bottom: var(--space-lg);
  left: var(--space-lg);
  color: var(--white);
  z-index: 1;
}

.page--letter .image-tagline {
  font-family: var(--font-head);
  font-size: 22px;
  font-style: italic;
  font-weight: 400;
  line-height: 1.2;
}

/* Body text styles per Brand */
.page--letter .salutation {
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 700;
  color: var(--black);
  margin-bottom: var(--space-md);
}

.page--letter .body {
  font-family: var(--font-sans);
  font-size: 10px;
  font-weight: 400;
  line-height: 1.55;
  color: var(--warm-gray-800);
  flex: 1;
}

.page--letter .body p {
  margin-bottom: 10px;
}

/* Card component per Brand Guidelines */
.page--letter .highlight-card {
  background: var(--warm-gray-100);
  padding: 12px 14px;
  margin: 12px 0;
  border-left: 3px solid var(--eon-red);
}

.page--letter .highlight-card strong {
  font-family: var(--font-sans);
  font-size: 10px;
  font-weight: 700;
  color: var(--eon-red);
  display: block;
  margin-bottom: 4px;
}

.page--letter .highlight-card span {
  font-size: 9px;
  line-height: 1.5;
}

.page--letter .sender {
  margin-top: auto;
  padding-top: var(--space-sm);
}

.page--letter .sender-name {
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 700;
  color: var(--eon-red);
}

.page--letter .sender-title {
  font-family: var(--font-sans);
  font-size: 9px;
  font-weight: 400;
  color: var(--warm-gray-600);
}

/* === PAGE 3: DETAILS ===
   Two-column layout: left (info + CTA), right (highlights)
*/
.page--details {
  background: var(--warm-gray-100);
  padding: var(--margin);
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto 1fr;
  gap: var(--gutter);
}

.page--details .header {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

/* Page Title - Brix Head Italic, E.ON Red per Brand */
.page--details .title {
  font-family: var(--font-head);
  font-size: 24px;
  font-style: italic;
  font-weight: 400;
  color: var(--eon-red);
  line-height: 1.1;
}

.page--details .logo {
  height: 18px;
}

.page--details .logo svg {
  height: 18px;
  width: auto;
}

/* Left column - Event info + CTA */
.page--details .info-col {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

/* Info item with icon */
.page--details .info-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background: var(--white);
  padding: 10px;
}

.page--details .info-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

.page--details .info-icon svg {
  width: 100%;
  height: 100%;
}

.page--details .info-content {
  flex: 1;
  min-width: 0;
}

.page--details .info-label {
  font-family: var(--font-sans);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--warm-gray-600);
  margin-bottom: 3px;
}

.page--details .info-value {
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 700;
  color: var(--warm-gray-800);
  line-height: 1.3;
}

.page--details .info-detail {
  font-family: var(--font-sans);
  font-size: 9px;
  font-weight: 400;
  color: var(--warm-gray-600);
  margin-top: 2px;
}

/* CTA section - in left column */
.page--details .cta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--eon-red);
  padding: 10px 12px;
  margin-top: auto;
}

.page--details .cta-text {
  font-family: var(--font-sans);
  font-size: 9px;
  color: var(--white);
}

.page--details .cta-text strong {
  font-weight: 700;
  display: block;
  font-size: 11px;
  margin-bottom: 1px;
}

.page--details .cta-text .cta-code {
  display: block;
  margin-top: 4px;
  font-size: 8px;
  opacity: 0.9;
}

.page--details .cta-text .cta-code strong {
  display: inline;
  font-size: 8px;
}

.page--details .cta-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* Button component per Brand Guidelines - no border-radius */
.page--details .btn {
  font-family: var(--font-sans);
  font-size: 9px;
  font-weight: 700;
  background: var(--white);
  color: var(--eon-red);
  padding: 8px 16px;
  border: none;
  text-decoration: none;
}

.page--details .qr {
  width: 52px;
  height: 52px;
  background: var(--white);
  padding: 3px;
}

/* Right column - Highlights (3 rows x 2 cols) */
.page--details .highlights-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr 1fr;
  gap: 5px;
}

.page--details .highlight {
  background: var(--white);
  padding: 8px 10px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.page--details .highlight-icon {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}

.page--details .highlight-icon svg {
  width: 100%;
  height: 100%;
}

.page--details .highlight-text {
  font-family: var(--font-sans);
  font-size: 8px;
  font-weight: 400;
  color: var(--warm-gray-600);
  line-height: 1.4;
}

.page--details .highlight-text strong {
  font-weight: 700;
  color: var(--warm-gray-800);
  display: block;
  font-size: 10px;
  margin-bottom: 2px;
}

/* === PAGE 4: BACK ===
   Brand statement with gradient background (Red to Magenta per Brand)
*/
.page--back {
  background-color: #EA1B0A;
  background-image: linear-gradient(135deg, #EA1B0A 0%, #B81702 40%, #8B0A4A 100%);
  background-clip: padding-box;
  color: var(--white);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.page--back .content {
  z-index: 1;
}

/* Hero Headline - Brix Head Italic per Brand */
.page--back .statement {
  font-family: var(--font-head);
  font-size: 63px;
  font-style: italic;
  font-weight: 400;
  line-height: 1.05;
  margin-bottom: var(--space-sm);
}

.page--back .tagline {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 400;
}

.page--back .logo {
  position: absolute;
  bottom: var(--margin);
  left: var(--margin);
  height: 28px;
}

/* === PRINT === */
@media print {
  body { background: white; }
  .preview { padding: 0; gap: 0; }
  .spread-wrap { box-shadow: none; }
  .spread-label { display: none; }
  .spread { page-break-after: always; }
  .page { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
}
`;
  }

  compile(data) {
    return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${this.escapeHtml(data.title)}</title>
  <style>${this.generateCSS()}</style>
</head>
<body>
  <div class="preview">
    <div>
      <div class="spread-label">Außenseite (Vorderseite Druck)</div>
      <div class="spread-wrap">
        <div class="spread">
          ${this.renderBack(data)}
          ${this.renderCover(data)}
        </div>
      </div>
    </div>
    <div>
      <div class="spread-label">Innenseite (Rückseite Druck)</div>
      <div class="spread-wrap">
        <div class="spread">
          ${this.renderLetter(data)}
          ${this.renderDetails(data)}
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
  }

  // Print-ready compilation without preview wrappers
  compilePrint(data, bleed = 0) {
    const bleedCSS = bleed > 0 ? `
      .print-page {
        padding: ${bleed}mm;
        box-sizing: content-box;
      }
    ` : '';

    return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>${this.escapeHtml(data.title)} - Druckbogen</title>
  <style>
${this.generateCSS()}

/* Print overrides */
* { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
html, body { margin: 0; padding: 0; background: white; }
.print-page {
  width: 420mm;
  height: 99mm;
  display: flex;
  page-break-after: always;
  margin: 0;
  padding: 0;
  overflow: hidden;
}
.print-page:last-child { page-break-after: avoid; }
.page {
  width: 210mm !important;
  height: 99mm !important;
  min-width: 210mm !important;
  min-height: 99mm !important;
  max-width: 210mm !important;
  flex-shrink: 0;
  flex-grow: 0;
  margin: 0 !important;
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
${bleedCSS}
  </style>
</head>
<body>
  <div class="print-page">
    ${this.renderBack(data)}
    ${this.renderCover(data)}
  </div>
  <div class="print-page">
    ${this.renderLetter(data)}
    ${this.renderDetails(data)}
  </div>
</body>
</html>`;
  }

  renderCover(data) {
    const e = data.event || {};
    const img = this.images['stationen-46'] || '';

    return `
      <div class="page page--cover">
        <div class="cover-image" style="background-image:url('${img}')"></div>
        <div class="cover-overlay"></div>
        <div class="logo">${this.logoSvg.white}</div>
        ${this.eventLogo ? `<div class="event-logo">${this.eventLogo}</div>` : ''}
        <div class="content">
          <div class="overline">${this.escapeHtml(e.type || 'Einladung')}</div>
          <h1 class="headline">${this.escapeHtml(e.headline || 'eXPEDITION 2026')}</h1>
          <p class="subline">${this.escapeHtml(e.venue || 'E.ON Drive TestingLab')} · ${this.escapeHtml(e.date || '22. April 2026')}</p>
        </div>
      </div>`;
  }

  renderLetter(data) {
    const l = data.letter || {};
    const e = data.event || {};
    const img = this.images['stationen-21'] || '';

    return `
      <div class="page page--letter">
        <div class="text-col">
          <p class="salutation">${this.escapeHtml(l.salutation || 'Sehr geehrte Damen und Herren,')}</p>
          <div class="body">
            <p>${this.escapeHtml(l.intro || '')}</p>
            <div class="highlight-card">
              <strong>Was Sie erwartet</strong>
              <span>${this.escapeHtml(l.highlight || '')}</span>
            </div>
            <p>${this.escapeHtml(l.closing || '')}</p>
          </div>
          <div class="sender">
            <div class="sender-name">${this.escapeHtml(l.senderName || '')}</div>
            <div class="sender-title">${this.escapeHtml(l.senderTitle || '')}</div>
          </div>
        </div>
        <div class="image-col" style="background-image:url('${img}')">
          <div class="image-overlay"></div>
          <div class="image-content">
            <div class="image-tagline">Energie erleben.<br>Zukunft gestalten.</div>
          </div>
        </div>
      </div>`;
  }

  renderDetails(data) {
    const e = data.event || {};

    // E.ON Pictograms - passend zu den Themen
    const calendarIcon = this.icons['calendar'] || '';                        // Datum & Zeit
    const locationIcon = this.icons['public_sector'] || '';                   // Veranstaltungsort (Gebäude)
    const expeditionIcon = this.icons['target_flag'] || '';                   // eXPEDITION Touren (Flagge/Ziel)
    const workshopIcon = this.icons['laptop_chart'] || '';                    // Workshops (Laptop/Präsentation)
    const stageIcon = this.icons['world'] || '';                              // Bühnenprogramm (Global/Weitblick)
    const networkIcon = this.icons['shaking'] || '';                          // Networking (Handshake)
    const expertIcon = this.icons['check_circle'] || '';                      // Expertenberatung
    const energyIcon = this.icons['generate_renewable_energy'] || '';         // Live erleben (Energie)

    return `
      <div class="page page--details">
        <div class="header">
          <h2 class="title">Auf einen Blick</h2>
          <div class="logo">${this.logoSvg.red}</div>
        </div>

        <div class="info-col">
          <div class="info-item">
            <div class="info-icon">${calendarIcon}</div>
            <div class="info-content">
              <div class="info-label">Datum & Zeit</div>
              <div class="info-value">${this.escapeHtml(e.date || '22. April 2026')}</div>
              <div class="info-detail">${this.escapeHtml(e.programm || '13:00–21:00 Uhr')} · Einlass ${this.escapeHtml(e.einlass || '12:30 Uhr')}</div>
            </div>
          </div>
          <div class="info-item">
            <div class="info-icon">${locationIcon}</div>
            <div class="info-content">
              <div class="info-label">Veranstaltungsort</div>
              <div class="info-value">${this.escapeHtml(e.venue || 'E.ON TestingLab')}</div>
              <div class="info-detail">${this.escapeHtml(e.address || 'Essen')}</div>
            </div>
          </div>
          <div class="cta">
            <div class="cta-text">
              <strong>Jetzt anmelden</strong>
              ${this.escapeHtml(e.cta || 'eon-drive.de/expedition2026')}
              <span class="cta-code">Ihr Anmeldecode: <strong>expedition26</strong></span>
            </div>
            <div class="cta-actions">
              <a href="https://www.eon-drive.de/de/service/nur-mit-eon-drive/expedition-testinglab.html" class="btn">Zur Anmeldung</a>
              <div class="qr">${this.qrCode()}</div>
            </div>
          </div>
        </div>

        <div class="highlights-col">
          <div class="highlight">
            <div class="highlight-icon">${expeditionIcon}</div>
            <div class="highlight-text"><strong>eXPEDITION Touren</strong>Geführte Rundgänge durch Europas größtes TestingLab mit Live-Demonstrationen.</div>
          </div>
          <div class="highlight">
            <div class="highlight-icon">${workshopIcon}</div>
            <div class="highlight-text"><strong>Workshops</strong>Praxisorientierte Sessions zu aktuellen Herausforderungen in Energie und Mobilität.</div>
          </div>
          <div class="highlight">
            <div class="highlight-icon">${stageIcon}</div>
            <div class="highlight-text"><strong>Bühnenprogramm</strong>Keynotes und Panels mit Branchenexperten und Innovationsführern.</div>
          </div>
          <div class="highlight">
            <div class="highlight-icon">${networkIcon}</div>
            <div class="highlight-text"><strong>Networking</strong>Vernetzen Sie sich mit Gleichgesinnten und knüpfen Sie wertvolle Kontakte.</div>
          </div>
          <div class="highlight">
            <div class="highlight-icon">${expertIcon}</div>
            <div class="highlight-text"><strong>Expertenberatung</strong>Individuelle Gespräche mit unseren Spezialisten zu Ihren Anforderungen.</div>
          </div>
          <div class="highlight">
            <div class="highlight-icon">${energyIcon}</div>
            <div class="highlight-text"><strong>Live erleben</strong>Testen Sie neueste Ladetechnologien und Energielösungen im Praxiseinsatz.</div>
          </div>
        </div>
      </div>`;
  }

  renderBack(data) {
    const b = data.brand || {};

    return `
      <div class="page page--back">
        <div class="content">
          <h1 class="statement">${this.escapeHtml(b.statement || "it's on us")}</h1>
          <p class="tagline">${this.escapeHtml(b.tagline || 'Die Zukunft der Energie & Mobilität')}</p>
        </div>
        <div class="logo">${this.logoSvg.white}</div>
      </div>`;
  }

  qrCode() {
    // QR Code for: https://www.eon-drive.de/de/service/nur-mit-eon-drive/expedition-testinglab.html
    // Using PNG base64 for better PDF rendering
    return `<img src="data:image/png;base64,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" alt="QR Code" style="width:100%;height:100%;display:block;">`;
  }

  // Single pages compilation for vertical PDF layout
  compileSinglePages(data) {
    return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>${this.escapeHtml(data.title)} - Einzelseiten</title>
  <style>
${this.generateCSS()}

/* Single page overrides */
@page { size: 210mm 99mm; margin: 0; }
* { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
html, body {
  margin: 0;
  padding: 0;
  background: white;
  width: 210mm;
}
.page {
  width: 210mm !important;
  height: 99mm !important;
  min-width: 210mm !important;
  min-height: 99mm !important;
  page-break-after: always;
  page-break-inside: avoid;
  margin: 0 !important;
  padding: 0 !important;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  display: block;
}
.page:last-child { page-break-after: avoid; }
  </style>
</head>
<body>
  ${this.renderCover(data)}
  ${this.renderLetter(data)}
  ${this.renderDetails(data)}
  ${this.renderBack(data)}
</body>
</html>`;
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

module.exports = Invitation4PageCompiler;
