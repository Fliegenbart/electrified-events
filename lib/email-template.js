/**
 * E.ON HTML Email Template Compiler
 * For individual sales outreach - mail merge compatible
 * 100% Brand Compliant - Based on E.ON Brand Hub Guidelines
 *
 * Design Elements:
 * - Hero Header with background image, E.ON logo, expedition logo
 * - E.ON Red #EA1B0A, gradients 135deg
 * - Typography: Georgia (email-safe italic), Arial (body)
 * - 4-unit spacing system
 */

const fs = require('fs');
const path = require('path');

class EmailTemplateCompiler {
  constructor(assetsDir, outputDir = null) {
    this.assetsDir = assetsDir;
    this.outputDir = outputDir;
    this.images = this.loadImages();
    this.heroImage = this.loadHeroImage();
    this.sectionHeader = this.loadSectionHeader();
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

  loadHeroImage() {
    // Try to load pre-generated hero image with correct Brix Head typography
    if (this.outputDir) {
      const heroPath = path.join(this.outputDir, 'email-hero.b64');
      if (fs.existsSync(heroPath)) {
        const content = fs.readFileSync(heroPath, 'utf8').trim();
        return `data:image/png;base64,${content}`;
      }
    }
    return null;
  }

  loadSectionHeader() {
    // Try to load pre-generated section header with correct Brix Head typography
    if (this.outputDir) {
      const headerPath = path.join(this.outputDir, 'email-section-header.b64');
      if (fs.existsSync(headerPath)) {
        const content = fs.readFileSync(headerPath, 'utf8').trim();
        return `data:image/png;base64,${content}`;
      }
    }
    return null;
  }

  // E.ON Logo white (for dark backgrounds)
  getLogoWhite() {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="24" fill="none" viewBox="0 0 103 30"><path fill="#FFFFFF" d="M102.303 11.1c0 3.431-4.078 15.178-4.747 16.94-.44 1.159-1.283 1.323-2.374 1.323-1.976 0-3.466-.471-4.193-1.053a.66.66 0 0 1-.21-.754c.742-2.215 3.562-10.192 3.562-11.916 0-.943-.28-1.652-1.22-1.652-5.707 0-16.19 12.184-18.137 14.362-.637.712-1.57.862-2.66.862-1.35 0-2.787-.716-2.924-.787-.427-.22-.447-.465-.32-.98l.358-1.457c.655-2.668 4.052-12.539 6.407-17.888.1-.226.198-.414.71-.494.237-.037 1.016-.219 2.101-.219.796 0 2.343.057 3.118.473 0 0 .006-.012.006 1.29 0 .563.062 2.475 1.86 2.475 3.035 0 8.544-5.213 13.415-5.213 4.283 0 5.248 2.645 5.248 4.689m-60.595 4.313c0 .712-.83 2.672-.946 2.962-.746 1.84-2.7 2.138-4.076 2.138-2.064 0-2.773-.742-2.773-1.913 0-.905.762-2.47.862-2.7.93-2.13 2.593-2.362 4.234-2.362 1.392 0 2.699.58 2.699 1.875m-17.65-4.5c0-1.357-.064-3.3-1.124-3.3-3.45 0-9.51 5.28-10.118 5.887-.45.45-.114.412.487.412h7.757c2.748 0 2.998-.462 2.998-3m8.281.712c0 6.647-4.086 8.025-8.619 8.025h-3.184c-3.184 0-9.594-.188-9.594-.188-.514-.01-.9-.112-.9.188 0 2.168 2.451 5.438 6.184 5.438 2.94 0 4.834-1.838 5.246-2.273 0 0 3.378-.39 5.546-.39 2.105 0 5.209.337 5.209 1.537 0 2.342-7.6 6.038-13.977 6.038C8.648 30 0 24.78 0 18.488 0 7.943 20.337 0 26.269 0c5.342 0 6.07 8.514 6.07 11.625m25.482-.225c-.723 0-1.798.113-2.286.787-1.826 2.53-3.035 8.854-3.035 10.613 0 1.201.834 1.125 1.948 1.125.649 0 1.695.016 2.286-.6 1.604-1.671 2.988-9.247 2.988-10.615 0-.973-.07-1.31-1.9-1.31m12.066-.338c0 2.888-2.849 9.227-3.764 10.988-3.827 7.362-8.939 7.313-14.71 7.313-2.82 0-9.106.032-9.106-5.25 0-2.363 2.057-6.694 3.747-10.8.719-1.746 3.78-7.613 14.203-7.613 4.299 0 9.63.675 9.63 5.362"/></svg>`;
  }

  // E.ON Logo red (for light backgrounds)
  getLogoRed() {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="24" fill="none" viewBox="0 0 103 30"><path fill="#EA1B0A" d="M102.303 11.1c0 3.431-4.078 15.178-4.747 16.94-.44 1.159-1.283 1.323-2.374 1.323-1.976 0-3.466-.471-4.193-1.053a.66.66 0 0 1-.21-.754c.742-2.215 3.562-10.192 3.562-11.916 0-.943-.28-1.652-1.22-1.652-5.707 0-16.19 12.184-18.137 14.362-.637.712-1.57.862-2.66.862-1.35 0-2.787-.716-2.924-.787-.427-.22-.447-.465-.32-.98l.358-1.457c.655-2.668 4.052-12.539 6.407-17.888.1-.226.198-.414.71-.494.237-.037 1.016-.219 2.101-.219.796 0 2.343.057 3.118.473 0 0 .006-.012.006 1.29 0 .563.062 2.475 1.86 2.475 3.035 0 8.544-5.213 13.415-5.213 4.283 0 5.248 2.645 5.248 4.689m-60.595 4.313c0 .712-.83 2.672-.946 2.962-.746 1.84-2.7 2.138-4.076 2.138-2.064 0-2.773-.742-2.773-1.913 0-.905.762-2.47.862-2.7.93-2.13 2.593-2.362 4.234-2.362 1.392 0 2.699.58 2.699 1.875m-17.65-4.5c0-1.357-.064-3.3-1.124-3.3-3.45 0-9.51 5.28-10.118 5.887-.45.45-.114.412.487.412h7.757c2.748 0 2.998-.462 2.998-3m8.281.712c0 6.647-4.086 8.025-8.619 8.025h-3.184c-3.184 0-9.594-.188-9.594-.188-.514-.01-.9-.112-.9.188 0 2.168 2.451 5.438 6.184 5.438 2.94 0 4.834-1.838 5.246-2.273 0 0 3.378-.39 5.546-.39 2.105 0 5.209.337 5.209 1.537 0 2.342-7.6 6.038-13.977 6.038C8.648 30 0 24.78 0 18.488 0 7.943 20.337 0 26.269 0c5.342 0 6.07 8.514 6.07 11.625m25.482-.225c-.723 0-1.798.113-2.286.787-1.826 2.53-3.035 8.854-3.035 10.613 0 1.201.834 1.125 1.948 1.125.649 0 1.695.016 2.286-.6 1.604-1.671 2.988-9.247 2.988-10.615 0-.973-.07-1.31-1.9-1.31m12.066-.338c0 2.888-2.849 9.227-3.764 10.988-3.827 7.362-8.939 7.313-14.71 7.313-2.82 0-9.106.032-9.106-5.25 0-2.363 2.057-6.694 3.747-10.8.719-1.746 3.78-7.613 14.203-7.613 4.299 0 9.63.675 9.63 5.362"/></svg>`;
  }

  compile(data, options = {}) {
    const e = data.event || {};
    const l = data.letter || {};
    const b = data.brand || {};

    // Mail merge placeholders
    const recipient = options.recipient || {
      anrede: '{{Anrede}}',
      vorname: '{{Vorname}}',
      nachname: '{{Nachname}}',
      firma: '{{Firma}}'
    };

    const sender = options.sender || {
      name: '{{Absender_Name}}',
      position: '{{Absender_Position}}',
      phone: '{{Absender_Telefon}}',
      email: '{{Absender_Email}}'
    };

    // E.ON Brand Colors
    const c = {
      red: '#EA1B0A',
      darkRed: '#B81702',
      brightRed: '#FF2511',
      magenta: '#8B0A4A',
      black: '#000000',
      gray100: '#F5F5F5',
      gray200: '#E8E8E8',
      gray600: '#737373',
      gray800: '#404040',
      white: '#FFFFFF'
    };

    // Get hero image
    const heroImage = this.images['stationen-2'] || this.images['keynotes-40'] || '';

    return `<!DOCTYPE html>
<html lang="de" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="x-apple-disable-message-reformatting">
  <title>Einladung zur E.ON eXPEDITION 2026</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <style type="text/css">
    table { border-collapse: collapse; }
    .hero-fallback { background-color: #1a1a1a !important; }
  </style>
  <![endif]-->
  <style type="text/css">
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; background-color: ${c.gray100}; }
    a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; }
    @media only screen and (max-width: 620px) {
      .mobile-padding { padding-left: 24px !important; padding-right: 24px !important; }
      .mobile-full { width: 100% !important; }
      .hero-title { font-size: 32px !important; }
      .hero-subtitle { font-size: 16px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: ${c.gray100};">

  <!-- Preview Text -->
  <div style="display: none; max-height: 0; overflow: hidden; mso-hide: all;">
    Persönliche Einladung zur E.ON eXPEDITION 2026 am ${this.escapeHtml(e.date || '22. April 2026')} im E.ON TestingLab Essen &nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <!-- Email Container -->
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${c.gray100};">
    <tr>
      <td align="center" style="padding: 24px 16px;">

        <!-- Email Content -->
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; background-color: ${c.white}; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">

          <!-- ========================================
               HERO HEADER - Pre-rendered image with correct Brix Head typography
               ======================================== -->
          <tr>
            <td align="center" style="background-color: #1a1a1a;">
              <img src="${this.heroImage || heroImage}" alt="E.ON eXPEDITION 2026 - Einladung" width="600" height="280" style="display: block; width: 100%; max-width: 600px; height: auto; border: 0;">
            </td>
          </tr>

          <!-- ========================================
               RED ACCENT STRIP with Date/Location
               ======================================== -->
          <tr>
            <td style="background: linear-gradient(135deg, ${c.brightRed} 0%, ${c.red} 50%, ${c.darkRed} 100%); padding: 16px 32px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td style="font-family: Arial, Helvetica, sans-serif; font-size: 15px; font-weight: 700; color: ${c.white};">
                    ${this.escapeHtml(e.date || '22. April 2026')} · ${this.escapeHtml(e.programm || '13:00–21:00 Uhr')}
                  </td>
                  <td align="right" style="font-family: Arial, Helvetica, sans-serif; font-size: 14px; color: ${c.white}; opacity: 0.95;">
                    ${this.escapeHtml(e.venue || 'E.ON TestingLab')}, Essen
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ========================================
               MAIN CONTENT
               ======================================== -->
          <tr>
            <td class="mobile-padding" style="padding: 40px 48px;">

              <!-- Personal Salutation -->
              <p style="margin: 0 0 24px 0; font-family: Arial, Helvetica, sans-serif; font-size: 16px; line-height: 1.5; color: ${c.gray800};">
                ${this.escapeHtml(recipient.anrede)} ${this.escapeHtml(recipient.vorname)} ${this.escapeHtml(recipient.nachname)},
              </p>

              <!-- Intro Text -->
              <p style="margin: 0 0 24px 0; font-family: Arial, Helvetica, sans-serif; font-size: 16px; line-height: 1.65; color: ${c.gray800};">
                die Energiewelt verändert sich rasant – und wir bei E.ON gestalten diese Transformation aktiv mit. Ich lade Sie persönlich ein, Teil unserer <strong style="color: ${c.red};">E.ON eXPEDITION 2026</strong> zu sein: ein exklusiver Tag voller Inspiration, Innovation und echtem Austausch.
              </p>

              <!-- ========================================
                   HIGHLIGHTS SECTION
                   ======================================== -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin: 32px 0;">
                <tr>
                  <td style="background-color: ${c.gray100}; border-left: 4px solid ${c.red}; padding: 24px 28px;">
                    <p style="margin: 0 0 20px 0; font-family: Arial, Helvetica, sans-serif; font-size: 18px; font-weight: 700; color: ${c.red};">
                      Das erwartet Sie
                    </p>

                    <!-- Highlights Grid -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      ${this.renderHighlightsGrid(data.highlights || [], c)}
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Closing Text -->
              <p style="margin: 0 0 32px 0; font-family: Arial, Helvetica, sans-serif; font-size: 16px; line-height: 1.65; color: ${c.gray800};">
                Die Teilnahme ist für Sie selbstverständlich kostenfrei – <em style="font-family: Georgia, 'Times New Roman', serif;">it's on us</em>. Ich würde mich sehr freuen, Sie persönlich in Essen begrüßen zu dürfen.
              </p>

              <!-- ========================================
                   CTA BUTTON
                   ======================================== -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: 0 0 24px 0;">
                <tr>
                  <td style="background: linear-gradient(135deg, ${c.red} 0%, ${c.darkRed} 100%); padding: 16px 40px;">
                    <a href="https://${this.escapeHtml(e.cta || 'eon-drive.de/expedition2026')}" target="_blank" style="font-family: Arial, Helvetica, sans-serif; font-size: 16px; font-weight: 700; color: ${c.white}; text-decoration: none; display: inline-block;">
                      Jetzt anmelden →
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin: 0 0 32px 0; font-family: Arial, Helvetica, sans-serif; font-size: 14px; color: ${c.gray600};">
                Ihr persönlicher Anmeldecode: <strong style="color: ${c.gray800}; background: ${c.gray100}; padding: 4px 12px;">{{Anmeldecode}}</strong>
              </p>

              <!-- ========================================
                   SIGNATURE
                   ======================================== -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border-top: 1px solid ${c.gray200}; padding-top: 24px; margin-top: 8px;">
                <tr>
                  <td>
                    <p style="margin: 0 0 4px 0; font-family: Arial, Helvetica, sans-serif; font-size: 16px; color: ${c.gray800};">
                      Mit freundlichen Grüßen
                    </p>
                    <p style="margin: 16px 0 0 0; font-family: Arial, Helvetica, sans-serif; font-size: 16px; line-height: 1.4;">
                      <strong style="color: ${c.red};">${this.escapeHtml(sender.name)}</strong><br>
                      <span style="color: ${c.gray600}; font-size: 14px;">${this.escapeHtml(sender.position)}</span>
                    </p>
                    <p style="margin: 12px 0 0 0; font-family: Arial, Helvetica, sans-serif; font-size: 13px; line-height: 1.5; color: ${c.gray600};">
                      Tel: ${this.escapeHtml(sender.phone)}<br>
                      <a href="mailto:${this.escapeHtml(sender.email)}" style="color: ${c.red}; text-decoration: none;">${this.escapeHtml(sender.email)}</a>
                    </p>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- ========================================
               FOOTER
               ======================================== -->
          <tr>
            <td style="background-color: ${c.gray100}; padding: 24px 48px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td valign="top">
                    ${this.getLogoRed()}
                  </td>
                  <td align="right" valign="top">
                    <p style="margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 11px; line-height: 1.5; color: ${c.gray600}; text-align: right;">
                      <strong style="color: ${c.gray800};">E.ON Energie Deutschland GmbH</strong><br>
                      Arnulfstraße 203, 80634 München<br>
                      Registergericht München HRB 129115
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
        <!-- End Email Content -->

      </td>
    </tr>
  </table>

</body>
</html>`;
  }

  // Generate plain text version
  compileText(data, options = {}) {
    const e = data.event || {};
    const recipient = options.recipient || {
      anrede: '{{Anrede}}',
      vorname: '{{Vorname}}',
      nachname: '{{Nachname}}'
    };
    const sender = options.sender || {
      name: '{{Absender_Name}}',
      position: '{{Absender_Position}}',
      phone: '{{Absender_Telefon}}',
      email: '{{Absender_Email}}'
    };

    return `═══════════════════════════════════════════════════════════════
                    E.ON eXPEDITION 2026
        Erleben Sie die Zukunft der Energie & Mobilität
═══════════════════════════════════════════════════════════════

${recipient.anrede} ${recipient.vorname} ${recipient.nachname},

die Energiewelt verändert sich rasant – und wir bei E.ON gestalten diese Transformation aktiv mit. Ich lade Sie persönlich ein, Teil unserer E.ON eXPEDITION 2026 zu sein: ein exklusiver Tag voller Inspiration, Innovation und echtem Austausch.

───────────────────────────────────────────────────────────────
VERANSTALTUNGSDETAILS
───────────────────────────────────────────────────────────────

Datum:    ${e.date || '22. April 2026'}
Zeit:     ${e.programm || '13:00–21:00 Uhr'} (Einlass ab ${e.einlass || '12:30 Uhr'})
Ort:      ${e.venue || 'E.ON TestingLab'}
          ${e.address || 'Daniel-Eckhardt-Straße 5, 45356 Essen'}

───────────────────────────────────────────────────────────────
DAS ERWARTET SIE
───────────────────────────────────────────────────────────────

● eXPEDITION Touren
  Geführte Rundgänge durch Europas größtes TestingLab

● Bühnenprogramm
  Keynotes und Panels mit Branchenexperten

● Workshops
  Praxisorientierte Sessions zu Energie und Mobilität

● Networking
  Vernetzen Sie sich mit Gleichgesinnten

● Expertenberatung
  Individuelle Gespräche mit unseren Spezialisten

● Live erleben
  Testen Sie neueste Ladetechnologien im Praxiseinsatz

───────────────────────────────────────────────────────────────

Die Teilnahme ist für Sie selbstverständlich kostenfrei – it's on us.

► JETZT ANMELDEN: https://${e.cta || 'eon-drive.de/expedition2026'}
  Ihr Anmeldecode: {{Anmeldecode}}

Ich würde mich sehr freuen, Sie persönlich in Essen begrüßen zu dürfen.

Mit freundlichen Grüßen

${sender.name}
${sender.position}
Tel: ${sender.phone}
E-Mail: ${sender.email}

───────────────────────────────────────────────────────────────
E.ON Energie Deutschland GmbH
Arnulfstraße 203, 80634 München
Geschäftsführung: Filip Thon (Vors.), Victoria Ossadnik
Registergericht München HRB 129115 · USt-IdNr. DE811154058
`;
  }

  renderHighlightsGrid(highlights, c) {
    // Default highlights if none provided
    const items = highlights.length > 0 ? highlights : [
      { title: 'eXPEDITION Touren', text: 'Geführte Rundgänge durch Europas größtes TestingLab mit Live-Demonstrationen.' },
      { title: 'Workshops', text: 'Praxisorientierte Sessions zu aktuellen Herausforderungen in Energie und Mobilität.' },
      { title: 'Bühnenprogramm', text: 'Keynotes und Panels mit Branchenexperten und Innovationsführern.' },
      { title: 'Networking', text: 'Vernetzen Sie sich mit Gleichgesinnten und knüpfen Sie wertvolle Kontakte.' },
      { title: 'Expertenberatung', text: 'Individuelle Gespräche mit unseren Spezialisten zu Ihren Anforderungen.' },
      { title: 'Live erleben', text: 'Testen Sie neueste Ladetechnologien und Energielösungen im Praxiseinsatz.' }
    ];

    let html = '';
    for (let i = 0; i < items.length; i += 2) {
      const left = items[i];
      const right = items[i + 1];
      html += `<tr>
        <td width="50%" valign="top" style="padding: 8px 12px 8px 0;">
          <p style="margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 14px; color: ${c.gray800};">
            <strong style="color: ${c.red};">${this.escapeHtml(left.title)}</strong><br>
            <span style="color: ${c.gray600}; font-size: 13px;">${this.escapeHtml(left.text)}</span>
          </p>
        </td>
        ${right ? `<td width="50%" valign="top" style="padding: 8px 0 8px 12px;">
          <p style="margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 14px; color: ${c.gray800};">
            <strong style="color: ${c.red};">${this.escapeHtml(right.title)}</strong><br>
            <span style="color: ${c.gray600}; font-size: 13px;">${this.escapeHtml(right.text)}</span>
          </p>
        </td>` : '<td width="50%"></td>'}
      </tr>`;
    }
    return html;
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

module.exports = EmailTemplateCompiler;
