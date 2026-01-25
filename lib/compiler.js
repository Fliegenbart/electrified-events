/**
 * E.ON Design Machine - Compiler
 *
 * Compiles validated input into output formats.
 * Supports PPTX, PDF, and HTML output.
 */

const fs = require('fs');
const path = require('path');
const { generateFontFaceCSS } = require('./font-embedder');

class DesignCompiler {
  constructor(config) {
    this.tokensDir = config.tokensDir;
    this.componentsDir = config.componentsDir;
    this.templatesDir = config.templatesDir;
    this.outputDir = config.outputDir;
    this.assetsDir = path.join(path.dirname(config.tokensDir), 'assets');

    this.tokens = this.loadTokens();
    this.templates = this.loadTemplates();
    this.fontCSS = this.loadFonts();
  }

  loadFonts() {
    const fontsDir = path.join(this.assetsDir, 'fonts');
    if (fs.existsSync(fontsDir)) {
      return generateFontFaceCSS(fontsDir);
    }
    return '';
  }

  loadTokens() {
    const tokens = {};
    const files = ['colors.json', 'typography.json', 'spacing.json'];

    for (const file of files) {
      const filePath = path.join(this.tokensDir, file);
      if (fs.existsSync(filePath)) {
        tokens[file.replace('.json', '')] = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      }
    }
    return tokens;
  }

  loadTemplates() {
    const templates = {};
    const walkDir = (dir) => {
      const files = fs.readdirSync(dir);
      for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
          walkDir(filePath);
        } else if (file.endsWith('.json')) {
          const template = JSON.parse(fs.readFileSync(filePath, 'utf8'));
          templates[`${template.type}/${template.template}`] = template;
        }
      }
    };
    walkDir(this.templatesDir);
    return templates;
  }

  /**
   * Resolve a color token to its hex value
   */
  resolveColor(colorName) {
    const colors = this.tokens.colors?.colors || {};

    // Search through all color categories
    for (const category of Object.values(colors)) {
      if (typeof category === 'object') {
        for (const [name, colorDef] of Object.entries(category)) {
          if (name === colorName && colorDef.hex) {
            return colorDef.hex;
          }
        }
      }
    }

    // Check gradients
    const gradients = colors.gradients || {};
    if (gradients[colorName]) {
      return gradients[colorName];
    }

    // Return as-is if already a hex value
    if (colorName?.startsWith('#')) {
      return colorName;
    }

    return null;
  }

  /**
   * Resolve typography style
   */
  resolveTypography(styleName) {
    return this.tokens.typography?.typeScale?.[styleName] || null;
  }

  /**
   * Resolve spacing value
   */
  resolveSpacing(spacingKey) {
    const scale = this.tokens.spacing?.scale || {};
    const semantic = this.tokens.spacing?.semantic || {};

    // Check semantic first
    if (semantic[spacingKey]) {
      const scaleKey = semantic[spacingKey];
      return scale[scaleKey] || parseInt(scaleKey, 10);
    }

    // Check scale
    if (scale[spacingKey] !== undefined) {
      return scale[spacingKey];
    }

    // Return as number if already a number
    return parseInt(spacingKey, 10) || 0;
  }

  /**
   * Compile a presentation to HTML (for preview/PDF)
   */
  compileToHTML(slides, options = {}) {
    const html = [];
    const docType = options.type || 'presentation';

    html.push(`<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="${docType === 'invitation' ? 'width=800' : 'width=1920, height=1080'}">
  <title>E.ON ${docType === 'invitation' ? 'Einladung' : 'Presentation'}</title>
  <style>
    ${this.generateCSS()}
    ${docType === 'invitation' ? this.generateInvitationCSS() : ''}
  </style>
</head>
<body class="eon-${docType}">`);

    for (let i = 0; i < slides.length; i++) {
      const slide = slides[i];
      if (docType === 'invitation') {
        html.push(this.compileInvitation(slide));
      } else {
        html.push(this.compileSlide(slide, i + 1));
      }
    }

    html.push('</body></html>');

    return html.join('\n');
  }

  /**
   * Generate CSS from tokens
   */
  generateCSS() {
    const colors = this.tokens.colors?.colors || {};
    const typography = this.tokens.typography || {};
    const spacing = this.tokens.spacing || {};

    let css = `
/* E.ON Design Machine - Generated CSS */
/* DO NOT MODIFY - Generated from design tokens */

${this.fontCSS}

:root {
  /* Colors */
  --eon-red: ${colors.primary?.eonRed?.hex || '#EA1B0A'};
  --eon-dark-red: ${colors.secondary?.eonDarkRed?.hex || '#B81702'};
  --eon-bright-red: ${colors.secondary?.eonBrightRed?.hex || '#FF2511'};
  --eon-white: #FFFFFF;
  --eon-black: #000000;
  --eon-gray-100: ${colors.neutral?.warmGray100?.hex || '#F5F5F5'};
  --eon-gray-200: ${colors.neutral?.warmGray200?.hex || '#E8E8E8'};
  --eon-gray-400: ${colors.neutral?.warmGray400?.hex || '#BFBFBF'};
  --eon-gray-600: ${colors.neutral?.warmGray600?.hex || '#737373'};
  --eon-gray-800: ${colors.neutral?.warmGray800?.hex || '#404040'};

  /* Typography */
  --font-primary: 'EON Brix Sans', Arial, sans-serif;
  --font-display: 'EON Brix Slab', Georgia, serif;
  --font-head: 'EON Brix Head', 'EON Brix Slab', Georgia, serif;

  /* Spacing */
  --space-unit: 8px;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.eon-presentation {
  font-family: var(--font-primary);
  color: var(--eon-black);
}

.slide {
  width: 1920px;
  height: 1080px;
  position: relative;
  overflow: hidden;
  page-break-after: always;
}

.slide--gradient {
  background: linear-gradient(135deg, var(--eon-bright-red) 0%, var(--eon-red) 50%, var(--eon-dark-red) 100%);
}

.slide--white {
  background: var(--eon-white);
}

.slide--red {
  background: var(--eon-red);
}

.slide__content {
  position: absolute;
  top: 100px;
  left: 80px;
  right: 80px;
  bottom: 100px;
}

.logo {
  position: absolute;
  top: 40px;
  left: 80px;
  height: 32px;
}

/* Typography Classes */
.display-xl {
  font-family: var(--font-display);
  font-size: 72px;
  line-height: 1.1;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.display-lg {
  font-family: var(--font-display);
  font-size: 56px;
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.display-md {
  font-family: var(--font-display);
  font-size: 44px;
  line-height: 1.2;
  font-weight: 700;
}

.headline-xl {
  font-family: var(--font-primary);
  font-size: 36px;
  line-height: 1.25;
  font-weight: 700;
}

.headline-lg {
  font-family: var(--font-primary);
  font-size: 28px;
  line-height: 1.3;
  font-weight: 700;
}

.body-lg {
  font-family: var(--font-primary);
  font-size: 18px;
  line-height: 1.6;
  font-weight: 400;
}

.body-md {
  font-family: var(--font-primary);
  font-size: 16px;
  line-height: 1.6;
  font-weight: 400;
}

.body-sm {
  font-family: var(--font-primary);
  font-size: 14px;
  line-height: 1.5;
  font-weight: 400;
}

/* Color utilities */
.text-red { color: var(--eon-red); }
.text-white { color: var(--eon-white); }
.text-black { color: var(--eon-black); }
.text-gray { color: var(--eon-gray-600); }

/* KPI Block */
.kpi-row {
  display: flex;
  justify-content: space-between;
  gap: 48px;
}

.kpi-block {
  text-align: center;
  flex: 1;
}

.kpi-value {
  font-family: var(--font-display);
  font-size: 56px;
  font-weight: 700;
  color: var(--eon-red);
}

.kpi-label {
  font-size: 16px;
  color: var(--eon-gray-800);
  margin-top: 8px;
}

/* Footer */
.footer {
  position: absolute;
  bottom: 40px;
  left: 80px;
  right: 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-number {
  font-size: 14px;
  color: var(--eon-gray-600);
}
`;

    return css;
  }

  /**
   * Compile a single slide
   */
  compileSlide(slideData, pageNumber) {
    const template = this.templates[slideData.template];
    if (!template) {
      throw new Error(`Unknown template: ${slideData.template}`);
    }

    const bgClass = this.getBackgroundClass(slideData.backgroundStyle || template.background?.default);

    let html = `
  <div class="slide ${bgClass}" data-page="${pageNumber}">
    <img class="logo" src="assets/eon-logo-${bgClass.includes('white') ? 'red' : 'white'}.svg" alt="E.ON">
    <div class="slide__content">`;

    // Render components based on template
    if (slideData.headline) {
      const textColor = bgClass.includes('white') ? 'text-red' : 'text-white';
      html += `
      <h1 class="display-xl ${textColor}">${this.escapeHtml(slideData.headline)}</h1>`;
    }

    if (slideData.subline) {
      const textColor = bgClass.includes('white') ? 'text-black' : 'text-white';
      html += `
      <p class="body-lg ${textColor}" style="margin-top: 24px;">${this.escapeHtml(slideData.subline)}</p>`;
    }

    if (slideData.kpis) {
      html += this.renderKPIs(slideData.kpis);
    }

    if (slideData.left || slideData.right) {
      html += this.renderTwoColumns(slideData);
    }

    html += `
    </div>
    <div class="footer">
      <span></span>
      <span class="page-number">${pageNumber}</span>
    </div>
  </div>`;

    return html;
  }

  getBackgroundClass(style) {
    switch (style) {
      case 'gradient': return 'slide--gradient';
      case 'white': return 'slide--white';
      case 'red': return 'slide--red';
      default: return 'slide--gradient';
    }
  }

  renderKPIs(kpis) {
    let html = '<div class="kpi-row">';
    for (const kpi of kpis) {
      html += `
        <div class="kpi-block">
          <div class="kpi-value">${this.escapeHtml(kpi.value)}</div>
          <div class="kpi-label">${this.escapeHtml(kpi.label)}</div>
        </div>`;
    }
    html += '</div>';
    return html;
  }

  renderTwoColumns(data) {
    let html = '<div style="display: flex; gap: 48px; margin-top: 32px;">';

    if (data.left) {
      html += '<div style="flex: 1;">';
      if (data.left.headline) {
        html += `<h3 class="headline-lg text-black">${this.escapeHtml(data.left.headline)}</h3>`;
      }
      if (data.left.content) {
        html += `<p class="body-md" style="margin-top: 16px;">${this.escapeHtml(data.left.content)}</p>`;
      }
      if (data.left.bullets) {
        html += '<ul style="margin-top: 16px; padding-left: 24px;">';
        for (const bullet of data.left.bullets) {
          html += `<li class="body-md" style="margin-bottom: 8px;">${this.escapeHtml(bullet)}</li>`;
        }
        html += '</ul>';
      }
      html += '</div>';
    }

    if (data.right) {
      html += '<div style="flex: 1;">';
      if (data.right.headline) {
        html += `<h3 class="headline-lg text-black">${this.escapeHtml(data.right.headline)}</h3>`;
      }
      if (data.right.content) {
        html += `<p class="body-md" style="margin-top: 16px;">${this.escapeHtml(data.right.content)}</p>`;
      }
      if (data.right.bullets) {
        html += '<ul style="margin-top: 16px; padding-left: 24px;">';
        for (const bullet of data.right.bullets) {
          html += `<li class="body-md" style="margin-bottom: 8px;">${this.escapeHtml(bullet)}</li>`;
        }
        html += '</ul>';
      }
      html += '</div>';
    }

    html += '</div>';
    return html;
  }

  escapeHtml(text) {
    if (!text) return '';
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /**
   * Generate CSS for invitation cards
   */
  generateInvitationCSS() {
    return `
/* E.ON Invitation Card Styles */
.eon-invitation {
  font-family: var(--font-primary);
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: var(--eon-gray-100);
  padding: 40px;
}

.invitation-card {
  width: 800px;
  min-height: 1000px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  border-radius: 0;
}

.invitation-card--gradient {
  background: linear-gradient(135deg, var(--eon-bright-red) 0%, var(--eon-red) 50%, var(--eon-dark-red) 100%);
}

.invitation-card--white {
  background: var(--eon-white);
}

.invitation-card--red {
  background: var(--eon-red);
}

.invitation__logo {
  position: absolute;
  top: 40px;
  left: 48px;
  height: 28px;
}

.invitation__content {
  padding: 120px 48px 48px 48px;
  display: flex;
  flex-direction: column;
  min-height: 900px;
}

.invitation__eyebrow {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  margin-bottom: 16px;
  opacity: 0.9;
}

.invitation__headline {
  font-family: var(--font-head);
  font-size: 48px;
  line-height: 1.15;
  font-weight: 400;
  font-style: italic;
  margin-bottom: 40px;
}

.invitation__details {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 40px;
}

.invitation__detail-row {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.invitation__icon {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  margin-top: 2px;
}

.invitation__detail-text {
  font-size: 18px;
  line-height: 1.5;
}

.invitation__description {
  font-size: 16px;
  line-height: 1.7;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid rgba(255,255,255,0.2);
}

.invitation__cta {
  margin-top: auto;
  padding-top: 40px;
}

.invitation__button {
  display: inline-block;
  padding: 16px 40px;
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;
  border-radius: 0;
  transition: all 0.2s ease;
}

.invitation__button--on-dark {
  background: var(--eon-white);
  color: var(--eon-red);
}

.invitation__button--on-dark:hover {
  background: var(--eon-gray-100);
}

.invitation__button--on-light {
  background: var(--eon-red);
  color: var(--eon-white);
}

.invitation__footer {
  position: absolute;
  bottom: 48px;
  left: 48px;
  right: 48px;
  padding-top: 24px;
  border-top: 1px solid rgba(255,255,255,0.2);
}

.invitation__contact {
  font-size: 14px;
  opacity: 0.8;
}

/* Icon SVGs */
.icon-calendar, .icon-clock, .icon-location {
  fill: currentColor;
}
`;
  }

  /**
   * Compile an invitation card
   */
  compileInvitation(data) {
    const bgStyle = data.backgroundStyle || 'gradient';
    const bgClass = `invitation-card--${bgStyle}`;
    const isDark = bgStyle !== 'white';
    const textColor = isDark ? 'text-white' : 'text-black';
    const logoColor = isDark ? '#FFFFFF' : '#EA1B0A';

    // E.ON Logo SVG (inline)
    const logoSvg = `<svg class="invitation__logo" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 103 30"><path fill="${logoColor}" d="M102.303 11.1c0 3.431-4.078 15.178-4.747 16.94-.44 1.159-1.283 1.323-2.374 1.323-1.976 0-3.466-.471-4.193-1.053a.66.66 0 0 1-.21-.754c.742-2.215 3.562-10.192 3.562-11.916 0-.943-.28-1.652-1.22-1.652-5.707 0-16.19 12.184-18.137 14.362-.637.712-1.57.862-2.66.862-1.35 0-2.787-.716-2.924-.787-.427-.22-.447-.465-.32-.98l.358-1.457c.655-2.668 4.052-12.539 6.407-17.888.1-.226.198-.414.71-.494.237-.037 1.016-.219 2.101-.219.796 0 2.343.057 3.118.473 0 0 .006-.012.006 1.29 0 .563.062 2.475 1.86 2.475 3.035 0 8.544-5.213 13.415-5.213 4.283 0 5.248 2.645 5.248 4.689m-60.595 4.313c0 .712-.83 2.672-.946 2.962-.746 1.84-2.7 2.138-4.076 2.138-2.064 0-2.773-.742-2.773-1.913 0-.905.762-2.47.862-2.7.93-2.13 2.593-2.362 4.234-2.362 1.392 0 2.699.58 2.699 1.875m-17.65-4.5c0-1.357-.064-3.3-1.124-3.3-3.45 0-9.51 5.28-10.118 5.887-.45.45-.114.412.487.412h7.757c2.748 0 2.998-.462 2.998-3m8.281.712c0 6.647-4.086 8.025-8.619 8.025h-3.184c-3.184 0-9.594-.188-9.594-.188-.514-.01-.9-.112-.9.188 0 2.168 2.451 5.438 6.184 5.438 2.94 0 4.834-1.838 5.246-2.273 0 0 3.378-.39 5.546-.39 2.105 0 5.209.337 5.209 1.537 0 2.342-7.6 6.038-13.977 6.038C8.648 30 0 24.78 0 18.488 0 7.943 20.337 0 26.269 0c5.342 0 6.07 8.514 6.07 11.625m25.482-.225c-.723 0-1.798.113-2.286.787-1.826 2.53-3.035 8.854-3.035 10.613 0 1.201.834 1.125 1.948 1.125.649 0 1.695.016 2.286-.6 1.604-1.671 2.988-9.247 2.988-10.615 0-.973-.07-1.31-1.9-1.31m12.066-.338c0 2.888-2.849 9.227-3.764 10.988-3.827 7.362-8.939 7.313-14.71 7.313-2.82 0-9.106.032-9.106-5.25 0-2.363 2.057-6.694 3.747-10.8.719-1.746 3.78-7.613 14.203-7.613 4.299 0 9.63.675 9.63 5.362"/></svg>`;

    // SVG icons
    const icons = {
      calendar: `<svg class="invitation__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>`,
      clock: `<svg class="invitation__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>`,
      location: `<svg class="invitation__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
        <circle cx="12" cy="10" r="3"></circle>
      </svg>`
    };

    let html = `
  <div class="invitation-card ${bgClass}">
    ${logoSvg}
    <div class="invitation__content ${textColor}">`;

    if (data.eyebrow) {
      html += `
      <div class="invitation__eyebrow">${this.escapeHtml(data.eyebrow)}</div>`;
    }

    html += `
      <h1 class="invitation__headline">${this.escapeHtml(data.headline)}</h1>
      <div class="invitation__details">`;

    if (data.date) {
      html += `
        <div class="invitation__detail-row">
          ${icons.calendar}
          <span class="invitation__detail-text">${this.escapeHtml(data.date)}</span>
        </div>`;
    }

    if (data.time) {
      html += `
        <div class="invitation__detail-row">
          ${icons.clock}
          <span class="invitation__detail-text">${this.escapeHtml(data.time)}</span>
        </div>`;
    }

    if (data.location || data.address) {
      const locationText = data.address
        ? `${data.location || ''}<br>${data.address}`
        : data.location;
      html += `
        <div class="invitation__detail-row">
          ${icons.location}
          <span class="invitation__detail-text">${locationText}</span>
        </div>`;
    }

    html += `
      </div>`;

    if (data.description) {
      html += `
      <div class="invitation__description">${this.escapeHtml(data.description)}</div>`;
    }

    if (data.ctaText) {
      const btnClass = isDark ? 'invitation__button--on-dark' : 'invitation__button--on-light';
      const url = data.ctaUrl || '#';
      html += `
      <div class="invitation__cta">
        <a href="${url}" class="invitation__button ${btnClass}">${this.escapeHtml(data.ctaText)}</a>
      </div>`;
    }

    html += `
    </div>`;

    if (data.contactName || data.contactEmail) {
      html += `
    <div class="invitation__footer ${textColor}">
      <div class="invitation__contact">`;
      if (data.contactName) {
        html += `Kontakt: ${this.escapeHtml(data.contactName)}`;
      }
      if (data.contactEmail) {
        html += data.contactName ? ` · ` : '';
        html += `<a href="mailto:${this.escapeHtml(data.contactEmail)}" style="color: inherit;">${this.escapeHtml(data.contactEmail)}</a>`;
      }
      html += `
      </div>
    </div>`;
    }

    html += `
  </div>`;

    return html;
  }

  /**
   * Write output file
   */
  writeOutput(filename, content) {
    const outputPath = path.join(this.outputDir, filename);
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, content);
    return outputPath;
  }
}

module.exports = DesignCompiler;
