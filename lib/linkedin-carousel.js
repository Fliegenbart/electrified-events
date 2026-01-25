/**
 * E.ON LinkedIn Carousel Compiler
 * 100% Brand Compliant - Based on E.ON Brand Hub Guidelines
 *
 * Format: 1080 × 1350px (Portrait - optimal for LinkedIn)
 * Typography: EON Brix Head (headlines, italic), EON Brix Sans (body)
 * Colors: E.ON Red #EA1B0A, gradients 135deg
 */

const fs = require('fs');
const path = require('path');
const { generateFontFaceCSS } = require('./font-embedder');

class LinkedInCarouselCompiler {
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
 * E.ON Brand Design System CSS - LinkedIn Carousel
 * 100% compliant with Brand Hub Guidelines
 */

${this.fontCSS}

:root {
  /* === E.ON BRAND COLORS === */
  --eon-red: #EA1B0A;
  --eon-dark-red: #B81702;
  --eon-bright-red: #FF2511;
  --white: #FFFFFF;
  --black: #000000;
  --warm-gray-100: #F5F5F5;
  --warm-gray-200: #E8E8E8;
  --warm-gray-400: #BFBFBF;
  --warm-gray-600: #737373;
  --warm-gray-800: #404040;

  /* === E.ON GRADIENTS (135deg) === */
  --gradient-primary: linear-gradient(135deg, #FF2511 0%, #EA1B0A 50%, #B81702 100%);
  --gradient-red-magenta: linear-gradient(135deg, #EA1B0A 0%, #B81702 40%, #8B0A4A 100%);
  --overlay-gradient: linear-gradient(135deg, rgba(234, 27, 10, 0.85) 0%, rgba(139, 10, 74, 0.7) 100%);
  --overlay-dark: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.7) 100%);

  /* === E.ON TYPOGRAPHY === */
  --font-head: 'EON Brix Head', Georgia, serif;
  --font-sans: 'EON Brix Sans', Arial, sans-serif;

  /* === CAROUSEL DIMENSIONS === */
  --slide-width: 1080px;
  --slide-height: 1350px;
  --padding: 80px;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  background: var(--warm-gray-200);
}

/* === SLIDE BASE === */
.slide {
  width: var(--slide-width);
  height: var(--slide-height);
  position: relative;
  overflow: hidden;
  page-break-after: always;
  page-break-inside: avoid;
  isolation: isolate;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  transform: translateZ(0);
}

.slide:last-child {
  page-break-after: avoid;
}

/* === SLIDE 1: COVER === */
.slide--cover {
  background-color: #1a1a1a;
  color: var(--white);
}

.slide--cover .bg-image {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
}

.slide--cover .overlay {
  position: absolute;
  inset: 0;
  background: var(--overlay-dark);
}

.slide--cover .logo {
  position: absolute;
  top: var(--padding);
  right: var(--padding);
  height: 52px;
  z-index: 2;
}

.slide--cover .logo svg {
  height: 52px;
  width: auto;
}

.slide--cover .event-logo {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 680px;
  z-index: 2;
}

.slide--cover .event-logo svg {
  width: 100%;
  height: auto;
}

.slide--cover .content {
  position: absolute;
  bottom: var(--padding);
  left: var(--padding);
  right: var(--padding);
  z-index: 2;
}

.slide--cover .overline {
  font-family: var(--font-sans);
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 20px;
  opacity: 0.95;
}

.slide--cover .headline {
  font-family: var(--font-head);
  font-size: 72px;
  font-style: italic;
  font-weight: 400;
  line-height: 1.1;
  margin-bottom: 24px;
}

.slide--cover .subline {
  font-family: var(--font-sans);
  font-size: 36px;
  font-weight: 400;
  opacity: 0.95;
}

/* === SLIDE 2: INTRO === */
.slide--intro {
  background: var(--white);
  padding: var(--padding);
  display: flex;
  flex-direction: column;
}

.slide--intro .logo {
  height: 44px;
  margin-bottom: 60px;
}

.slide--intro .logo svg {
  height: 44px;
  width: auto;
}

.slide--intro .title {
  font-family: var(--font-head);
  font-size: 56px;
  font-style: italic;
  font-weight: 400;
  color: var(--eon-red);
  line-height: 1.15;
  margin-bottom: 48px;
}

.slide--intro .text {
  font-family: var(--font-sans);
  font-size: 36px;
  font-weight: 400;
  line-height: 1.5;
  color: var(--warm-gray-800);
  flex: 1;
}

.slide--intro .highlight-box {
  background: var(--warm-gray-100);
  padding: 40px 48px;
  border-left: 6px solid var(--eon-red);
  margin-top: 48px;
}

.slide--intro .highlight-box strong {
  font-family: var(--font-sans);
  font-size: 28px;
  font-weight: 700;
  color: var(--eon-red);
  display: block;
  margin-bottom: 16px;
}

.slide--intro .highlight-box span {
  font-size: 32px;
  line-height: 1.45;
  color: var(--warm-gray-800);
}

/* === SLIDE 3: ALL HIGHLIGHTS ON ONE PAGE === */
.slide--highlights {
  background: var(--warm-gray-100);
  padding: 56px;
  display: flex;
  flex-direction: column;
}

.slide--highlights .header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 36px;
}

.slide--highlights .title {
  font-family: var(--font-head);
  font-size: 52px;
  font-style: italic;
  font-weight: 400;
  color: var(--eon-red);
  line-height: 1.1;
}

.slide--highlights .logo {
  height: 36px;
}

.slide--highlights .logo svg {
  height: 36px;
  width: auto;
}

.slide--highlights .grid {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr 1fr;
  gap: 20px;
}

.slide--highlights .item {
  background: var(--white);
  padding: 32px;
  display: flex;
  align-items: flex-start;
  gap: 24px;
}

.slide--highlights .item-icon {
  width: 56px;
  height: 56px;
  flex-shrink: 0;
}

.slide--highlights .item-icon svg {
  width: 100%;
  height: 100%;
}

.slide--highlights .item-content {
  flex: 1;
}

.slide--highlights .item-title {
  font-family: var(--font-sans);
  font-size: 28px;
  font-weight: 700;
  color: var(--warm-gray-800);
  margin-bottom: 10px;
}

.slide--highlights .item-text {
  font-family: var(--font-sans);
  font-size: 24px;
  font-weight: 400;
  color: var(--warm-gray-600);
  line-height: 1.35;
}

/* === SLIDE 4: DETAILS === */
.slide--details {
  background: var(--white);
  padding: var(--padding);
  display: flex;
  flex-direction: column;
}

.slide--details .header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 56px;
}

.slide--details .title {
  font-family: var(--font-head);
  font-size: 52px;
  font-style: italic;
  font-weight: 400;
  color: var(--eon-red);
  line-height: 1.1;
}

.slide--details .logo {
  height: 40px;
}

.slide--details .logo svg {
  height: 40px;
  width: auto;
}

.slide--details .info-grid {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.slide--details .info-item {
  background: var(--warm-gray-100);
  padding: 44px;
  display: flex;
  align-items: flex-start;
  gap: 32px;
}

.slide--details .info-icon {
  width: 60px;
  height: 60px;
  flex-shrink: 0;
}

.slide--details .info-icon svg {
  width: 100%;
  height: 100%;
}

.slide--details .info-content {
  flex: 1;
}

.slide--details .info-label {
  font-family: var(--font-sans);
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--warm-gray-600);
  margin-bottom: 12px;
}

.slide--details .info-value {
  font-family: var(--font-sans);
  font-size: 40px;
  font-weight: 700;
  color: var(--warm-gray-800);
  line-height: 1.2;
}

.slide--details .info-detail {
  font-family: var(--font-sans);
  font-size: 28px;
  font-weight: 400;
  color: var(--warm-gray-600);
  margin-top: 8px;
}

.slide--details .cta-box {
  background: var(--eon-red);
  padding: 40px;
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
}

.slide--details .cta-text {
  color: var(--white);
  max-width: 520px;
}

.slide--details .cta-text strong {
  font-family: var(--font-sans);
  font-size: 36px;
  font-weight: 700;
  display: block;
  margin-bottom: 8px;
}

.slide--details .cta-text span {
  font-size: 26px;
  opacity: 0.95;
  line-height: 1.3;
}

.slide--details .cta-url {
  font-family: var(--font-sans);
  font-size: 28px;
  font-weight: 700;
  color: var(--white);
  background: rgba(255,255,255,0.15);
  padding: 22px 40px;
  white-space: nowrap;
  flex-shrink: 0;
}

/* === SLIDE 6: CTA / CLOSING === */
.slide--cta {
  background-color: #EA1B0A;
  background-image: var(--gradient-red-magenta);
  color: var(--white);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--padding);
}

.slide--cta .statement {
  font-family: var(--font-head);
  font-size: 120px;
  font-style: italic;
  font-weight: 400;
  line-height: 1.05;
  margin-bottom: 32px;
}

.slide--cta .tagline {
  font-family: var(--font-sans);
  font-size: 40px;
  font-weight: 400;
  opacity: 0.95;
  margin-bottom: 72px;
}

.slide--cta .url {
  font-family: var(--font-sans);
  font-size: 32px;
  font-weight: 700;
  background: rgba(255,255,255,0.15);
  padding: 24px 52px;
  margin-bottom: 60px;
}

.slide--cta .logo {
  height: 60px;
}

.slide--cta .logo svg {
  height: 60px;
  width: auto;
}

/* === SLIDE: IMAGE WITH QUOTE === */
.slide--image-quote {
  position: relative;
  overflow: hidden;
}

.slide--image-quote .bg-image {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
}

.slide--image-quote .overlay {
  position: absolute;
  inset: 0;
  background: var(--overlay-gradient);
}

.slide--image-quote .content {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--padding);
  color: var(--white);
  z-index: 1;
}

.slide--image-quote .quote {
  font-family: var(--font-head);
  font-size: 88px;
  font-style: italic;
  font-weight: 400;
  line-height: 1.25;
  max-width: 920px;
}

.slide--image-quote .logo {
  position: absolute;
  bottom: var(--padding);
  right: var(--padding);
  height: 52px;
  z-index: 2;
}

.slide--image-quote .logo svg {
  height: 52px;
  width: auto;
}

/* === PRINT === */
@media print {
  body { background: white; margin: 0; padding: 0; }
  .slide { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
}
`;
  }

  compile(data) {
    const e = data.event || {};
    const l = data.letter || {};
    const b = data.brand || {};
    const img = this.images['stationen-46'] || '';

    // Icons
    const calendarIcon = this.icons['calendar'] || '';
    const locationIcon = this.icons['public_sector'] || '';
    const expeditionIcon = this.icons['target_flag'] || '';
    const workshopIcon = this.icons['laptop_chart'] || '';
    const stageIcon = this.icons['world'] || '';
    const networkIcon = this.icons['shaking'] || '';
    const expertIcon = this.icons['check_circle'] || '';
    const energyIcon = this.icons['generate_renewable_energy'] || '';

    return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=1080">
  <title>${this.escapeHtml(data.title)} - LinkedIn Carousel</title>
  <style>${this.generateCSS()}</style>
</head>
<body>

  <!-- SLIDE 1: COVER -->
  <div class="slide slide--cover">
    <div class="bg-image" style="background-image:url('${img}')"></div>
    <div class="overlay"></div>
    <div class="logo">${this.logoSvg.white}</div>
    ${this.eventLogo ? `<div class="event-logo">${this.eventLogo}</div>` : ''}
    <div class="content">
      <div class="overline">${this.escapeHtml(e.type || 'Einladung')}</div>
      <h1 class="headline">${this.escapeHtml(e.headline || 'eXPEDITION 2026')}</h1>
      <p class="subline">${this.escapeHtml(e.venue || 'E.ON TestingLab')} · ${this.escapeHtml(e.date || '22. April 2026')}</p>
    </div>
  </div>

  <!-- SLIDE 2: INTRO -->
  <div class="slide slide--intro">
    <div class="logo">${this.logoSvg.red}</div>
    <h2 class="title">Die Energiewelt verändert sich rasant – seien Sie dabei!</h2>
    <div class="text">
      ${this.escapeHtml(l.intro || 'Wir laden Sie herzlich ein, Teil unserer E.ON eXPEDITION 2026 zu sein: ein Tag voller Inspiration, Innovation und echtem Austausch.')}
    </div>
    <div class="highlight-box">
      <strong>Was Sie erwartet</strong>
      <span>${this.escapeHtml(l.highlight || 'Exklusive Einblicke, Live-Demonstrationen, inspirierende Keynotes und direkter Dialog mit unseren Experten.')}</span>
    </div>
  </div>

  <!-- SLIDE 3: ALL HIGHLIGHTS ON ONE PAGE -->
  <div class="slide slide--highlights">
    <div class="header">
      <h2 class="title">Das erwartet Sie</h2>
      <div class="logo">${this.logoSvg.red}</div>
    </div>
    <div class="grid">
      <div class="item">
        <div class="item-icon">${expeditionIcon}</div>
        <div class="item-content">
          <div class="item-title">eXPEDITION Touren</div>
          <div class="item-text">Geführte Rundgänge durch Europas größtes TestingLab mit Live-Demonstrationen.</div>
        </div>
      </div>
      <div class="item">
        <div class="item-icon">${workshopIcon}</div>
        <div class="item-content">
          <div class="item-title">Workshops</div>
          <div class="item-text">Praxisorientierte Sessions zu aktuellen Herausforderungen in Energie und Mobilität.</div>
        </div>
      </div>
      <div class="item">
        <div class="item-icon">${stageIcon}</div>
        <div class="item-content">
          <div class="item-title">Bühnenprogramm</div>
          <div class="item-text">Keynotes und Panels mit Branchenexperten und Innovationsführern.</div>
        </div>
      </div>
      <div class="item">
        <div class="item-icon">${networkIcon}</div>
        <div class="item-content">
          <div class="item-title">Networking</div>
          <div class="item-text">Vernetzen Sie sich mit Gleichgesinnten und knüpfen Sie wertvolle Kontakte.</div>
        </div>
      </div>
      <div class="item">
        <div class="item-icon">${expertIcon}</div>
        <div class="item-content">
          <div class="item-title">Expertenberatung</div>
          <div class="item-text">Individuelle Gespräche mit unseren Spezialisten zu Ihren Anforderungen.</div>
        </div>
      </div>
      <div class="item">
        <div class="item-icon">${energyIcon}</div>
        <div class="item-content">
          <div class="item-title">Live erleben</div>
          <div class="item-text">Testen Sie neueste Ladetechnologien und Energielösungen im Praxiseinsatz.</div>
        </div>
      </div>
    </div>
  </div>

  <!-- SLIDE 4: DETAILS -->
  <div class="slide slide--details">
    <div class="header">
      <h2 class="title">Auf einen Blick</h2>
      <div class="logo">${this.logoSvg.red}</div>
    </div>
    <div class="info-grid">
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
    </div>
    <div class="cta-box">
      <div class="cta-text">
        <strong>Jetzt anmelden</strong>
        <span>Ihren Anmeldecode erhalten Sie von Ihrem E.ON Ansprechpartner</span>
      </div>
      <div class="cta-url">${this.escapeHtml(e.cta || 'eon-drive.de/expedition2026')}</div>
    </div>
  </div>

  <!-- SLIDE 5: IMAGE WITH QUOTE -->
  <div class="slide slide--image-quote">
    <div class="bg-image" style="background-image:url('${this.images['stationen-21'] || img}')"></div>
    <div class="overlay"></div>
    <div class="content">
      <p class="quote">Energie erleben.<br>Zukunft gestalten.<br>Gemeinsam.</p>
    </div>
    <div class="logo">${this.logoSvg.white}</div>
  </div>

  <!-- SLIDE 6: CTA -->
  <div class="slide slide--cta">
    <h1 class="statement">${this.escapeHtml(b.statement || "it's on us")}</h1>
    <p class="tagline">${this.escapeHtml(b.tagline || 'Erleben Sie die Zukunft der Energie & Mobilität')}</p>
    <div class="url">${this.escapeHtml(e.cta || 'eon-drive.de/expedition2026')}</div>
    <div class="logo">${this.logoSvg.white}</div>
  </div>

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

module.exports = LinkedInCarouselCompiler;
