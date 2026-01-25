#!/usr/bin/env node
/**
 * Name Badge Generator for E.ON eXPEDITION 2026
 * Two-sided: Front (Name/Company) + Back (Agenda)
 * Two variants: White (Gäste) + Red/Gradient (E.ON)
 * Format: 90mm × 140mm (standard lanyard badge)
 */

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const { generateFontFaceCSS } = require('./font-embedder');

// Badge dimensions in mm (converted to px at 96dpi * 2 for high res)
const BADGE_WIDTH_MM = 90;
const BADGE_HEIGHT_MM = 140;
const SCALE = 2; // High resolution
const MM_TO_PX = 3.7795275591; // 1mm = 3.78px at 96dpi
const BADGE_WIDTH = Math.round(BADGE_WIDTH_MM * MM_TO_PX * SCALE);
const BADGE_HEIGHT = Math.round(BADGE_HEIGHT_MM * MM_TO_PX * SCALE);
const HOLE_DIAMETER = Math.round(6 * MM_TO_PX * SCALE); // 6mm hole
const HOLE_TOP_MARGIN = Math.round(6 * MM_TO_PX * SCALE); // 6mm from top
const CONTENT_TOP_MARGIN = Math.round(18 * MM_TO_PX * SCALE); // 18mm from top (more space below hole)

async function generateBadge(assetsDir, outputDir, attendee = {}) {
  console.log('Generating Name Badge...');

  // Load event data
  const dataPath = path.join(outputDir, 'event-data.json');
  const data = fs.existsSync(dataPath) ? JSON.parse(fs.readFileSync(dataPath, 'utf8')) : {};

  // Load fonts
  const fontsDir = path.join(assetsDir, 'fonts');
  const fontCSS = fs.existsSync(fontsDir) ? generateFontFaceCSS(fontsDir) : '';

  // Load expedition logos
  const logosDir = path.join(assetsDir, 'logos');

  // Dark text version (for white/light backgrounds - guests)
  let expeditionLogoDark = '';
  const logoDarkPath = path.join(logosDir, 'expedition-logo-dark.b64');
  if (fs.existsSync(logoDarkPath)) {
    const b64 = fs.readFileSync(logoDarkPath, 'utf8').trim();
    expeditionLogoDark = `data:image/png;base64,${b64}`;
  }

  // All-white version (for red/gradient backgrounds - E.ON)
  let expeditionLogoWhite = '';
  const logoWhitePath = path.join(logosDir, 'expedition-logo-white.b64');
  if (fs.existsSync(logoWhitePath)) {
    const b64 = fs.readFileSync(logoWhitePath, 'utf8').trim();
    expeditionLogoWhite = `data:image/png;base64,${b64}`;
  }

  // E.ON Logo red (for white backgrounds)
  const eonLogoRed = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 30"><path fill="#EA1B0A" d="M102.303 11.1c0 3.431-4.078 15.178-4.747 16.94-.44 1.159-1.283 1.323-2.374 1.323-1.976 0-3.466-.471-4.193-1.053a.66.66 0 0 1-.21-.754c.742-2.215 3.562-10.192 3.562-11.916 0-.943-.28-1.652-1.22-1.652-5.707 0-16.19 12.184-18.137 14.362-.637.712-1.57.862-2.66.862-1.35 0-2.787-.716-2.924-.787-.427-.22-.447-.465-.32-.98l.358-1.457c.655-2.668 4.052-12.539 6.407-17.888.1-.226.198-.414.71-.494.237-.037 1.016-.219 2.101-.219.796 0 2.343.057 3.118.473 0 0 .006-.012.006 1.29 0 .563.062 2.475 1.86 2.475 3.035 0 8.544-5.213 13.415-5.213 4.283 0 5.248 2.645 5.248 4.689m-60.595 4.313c0 .712-.83 2.672-.946 2.962-.746 1.84-2.7 2.138-4.076 2.138-2.064 0-2.773-.742-2.773-1.913 0-.905.762-2.47.862-2.7.93-2.13 2.593-2.362 4.234-2.362 1.392 0 2.699.58 2.699 1.875m-17.65-4.5c0-1.357-.064-3.3-1.124-3.3-3.45 0-9.51 5.28-10.118 5.887-.45.45-.114.412.487.412h7.757c2.748 0 2.998-.462 2.998-3m8.281.712c0 6.647-4.086 8.025-8.619 8.025h-3.184c-3.184 0-9.594-.188-9.594-.188-.514-.01-.9-.112-.9.188 0 2.168 2.451 5.438 6.184 5.438 2.94 0 4.834-1.838 5.246-2.273 0 0 3.378-.39 5.546-.39 2.105 0 5.209.337 5.209 1.537 0 2.342-7.6 6.038-13.977 6.038C8.648 30 0 24.78 0 18.488 0 7.943 20.337 0 26.269 0c5.342 0 6.07 8.514 6.07 11.625m25.482-.225c-.723 0-1.798.113-2.286.787-1.826 2.53-3.035 8.854-3.035 10.613 0 1.201.834 1.125 1.948 1.125.649 0 1.695.016 2.286-.6 1.604-1.671 2.988-9.247 2.988-10.615 0-.973-.07-1.31-1.9-1.31m12.066-.338c0 2.888-2.849 9.227-3.764 10.988-3.827 7.362-8.939 7.313-14.71 7.313-2.82 0-9.106.032-9.106-5.25 0-2.363 2.057-6.694 3.747-10.8.719-1.746 3.78-7.613 14.203-7.613 4.299 0 9.63.675 9.63 5.362"/></svg>`;

  // E.ON Logo white (for red/gradient backgrounds)
  const eonLogoWhite = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 30"><path fill="#FFFFFF" d="M102.303 11.1c0 3.431-4.078 15.178-4.747 16.94-.44 1.159-1.283 1.323-2.374 1.323-1.976 0-3.466-.471-4.193-1.053a.66.66 0 0 1-.21-.754c.742-2.215 3.562-10.192 3.562-11.916 0-.943-.28-1.652-1.22-1.652-5.707 0-16.19 12.184-18.137 14.362-.637.712-1.57.862-2.66.862-1.35 0-2.787-.716-2.924-.787-.427-.22-.447-.465-.32-.98l.358-1.457c.655-2.668 4.052-12.539 6.407-17.888.1-.226.198-.414.71-.494.237-.037 1.016-.219 2.101-.219.796 0 2.343.057 3.118.473 0 0 .006-.012.006 1.29 0 .563.062 2.475 1.86 2.475 3.035 0 8.544-5.213 13.415-5.213 4.283 0 5.248 2.645 5.248 4.689m-60.595 4.313c0 .712-.83 2.672-.946 2.962-.746 1.84-2.7 2.138-4.076 2.138-2.064 0-2.773-.742-2.773-1.913 0-.905.762-2.47.862-2.7.93-2.13 2.593-2.362 4.234-2.362 1.392 0 2.699.58 2.699 1.875m-17.65-4.5c0-1.357-.064-3.3-1.124-3.3-3.45 0-9.51 5.28-10.118 5.887-.45.45-.114.412.487.412h7.757c2.748 0 2.998-.462 2.998-3m8.281.712c0 6.647-4.086 8.025-8.619 8.025h-3.184c-3.184 0-9.594-.188-9.594-.188-.514-.01-.9-.112-.9.188 0 2.168 2.451 5.438 6.184 5.438 2.94 0 4.834-1.838 5.246-2.273 0 0 3.378-.39 5.546-.39 2.105 0 5.209.337 5.209 1.537 0 2.342-7.6 6.038-13.977 6.038C8.648 30 0 24.78 0 18.488 0 7.943 20.337 0 26.269 0c5.342 0 6.07 8.514 6.07 11.625m25.482-.225c-.723 0-1.798.113-2.286.787-1.826 2.53-3.035 8.854-3.035 10.613 0 1.201.834 1.125 1.948 1.125.649 0 1.695.016 2.286-.6 1.604-1.671 2.988-9.247 2.988-10.615 0-.973-.07-1.31-1.9-1.31m12.066-.338c0 2.888-2.849 9.227-3.764 10.988-3.827 7.362-8.939 7.313-14.71 7.313-2.82 0-9.106.032-9.106-5.25 0-2.363 2.057-6.694 3.747-10.8.719-1.746 3.78-7.613 14.203-7.613 4.299 0 9.63.675 9.63 5.362"/></svg>`;

  // Expedition logo white (SVG for red backgrounds)
  const expeditionLogoWhiteSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 60"><text x="0" y="45" font-family="EON Brix Sans, Arial" font-size="42" font-weight="700" fill="#FFFFFF"><tspan fill="#FFFFFF">e</tspan><tspan font-weight="400" fill="#FFFFFF">X</tspan><tspan fill="#FFFFFF">PEDITION</tspan></text><text x="175" y="45" font-family="EON Brix Sans, Arial" font-size="42" font-weight="400" fill="#FFFFFF">2026</text></svg>`;

  // Sample attendee data
  const name = attendee.name || '{{Vorname}} {{Nachname}}';
  const company = attendee.company || '{{Firma}}';
  const position = attendee.position || '';
  const role = attendee.role || 'Gast'; // Gast, Speaker, E.ON, Partner
  const hashtag = attendee.hashtag || '#eonexpedition';

  // Determine if E.ON employee (red/gradient background) or guest (white background)
  const isEON = role === 'E.ON';

  // Badge data from event-data.json
  const badge = data.badge || {};
  const event = data.event || {};
  const tours = badge.toursShort || [
    { id: 'T1', title: 'Energie & Tarife' },
    { id: 'T2', title: 'Digitale Services' },
    { id: 'T3', title: 'Schwerlast & Logistik' },
    { id: 'T4', title: 'Energie-Ökosystem' }
  ];
  const workshops = badge.workshopsShort || [
    { id: 'W1', title: 'OEM-Perspektive' },
    { id: 'W2', title: 'Logistiker-Perspektive' },
    { id: 'W3', title: 'Energie-Perspektive' },
    { id: 'W4', title: 'Depot-Perspektive' }
  ];
  const wifi = badge.wifi || { ssid: 'EON-Guest', password: 'expedition2026' };

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    ${fontCSS}

    * { margin: 0; padding: 0; box-sizing: border-box; }

    @page {
      size: ${BADGE_WIDTH}px ${BADGE_HEIGHT}px;
      margin: 0;
    }

    body {
      width: ${BADGE_WIDTH * 2}px;
      height: ${BADGE_HEIGHT}px;
      display: flex;
      -webkit-font-smoothing: antialiased;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    .badge {
      width: ${BADGE_WIDTH}px;
      height: ${BADGE_HEIGHT}px;
      position: relative;
      overflow: hidden;
    }

    /* Lanyard hole */
    .lanyard-hole {
      position: absolute;
      top: ${HOLE_TOP_MARGIN}px;
      left: 50%;
      transform: translateX(-50%);
      width: ${HOLE_DIAMETER}px;
      height: ${HOLE_DIAMETER}px;
      border-radius: 50%;
      background: #E8E8E8;
      border: ${2 * SCALE}px solid #D0D0D0;
      z-index: 10;
    }

    /* ==================== FRONT SIDE - WHITE (Guests) ==================== */
    .front.white-variant {
      background: #FFFFFF;
      display: flex;
      flex-direction: column;
      padding: ${20 * SCALE}px;
      padding-top: ${CONTENT_TOP_MARGIN}px;
    }

    .front.white-variant .header {
      text-align: center;
      margin-bottom: ${12 * SCALE}px;
    }

    .front.white-variant .expedition-logo {
      width: ${200 * SCALE}px;
      height: auto;
      margin: 0 auto;
    }

    .front.white-variant .expedition-logo img {
      width: 100%;
      height: auto;
    }

    .front.white-variant .name-section {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      text-align: center;
      padding: ${8 * SCALE}px 0;
    }

    .front.white-variant .name {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${32 * SCALE}px;
      font-weight: 700;
      color: #1A1A1A;
      line-height: 1.15;
      margin-bottom: ${6 * SCALE}px;
    }

    .front.white-variant .position {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${13 * SCALE}px;
      font-weight: 400;
      color: #EA1B0A;
      margin-bottom: ${4 * SCALE}px;
    }

    .front.white-variant .company {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${18 * SCALE}px;
      font-weight: 700;
      color: #404040;
    }

    .front.white-variant .hashtag {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${12 * SCALE}px;
      font-weight: 400;
      color: #737373;
      margin-top: ${12 * SCALE}px;
    }

    .front.white-variant .footer {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      padding-top: ${8 * SCALE}px;
      border-top: ${1 * SCALE}px solid #E8E8E8;
    }

    .front.white-variant .date-info {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${11 * SCALE}px;
      color: #737373;
      line-height: 1.4;
    }

    .front.white-variant .eon-logo {
      width: ${50 * SCALE}px;
    }

    .front.white-variant .eon-logo svg {
      width: 100%;
      height: auto;
    }

    /* ==================== FRONT SIDE - RED/GRADIENT (E.ON) ==================== */
    .front.red-variant {
      background: linear-gradient(135deg, #EA1B0A 0%, #B81702 50%, #8B0A4A 100%);
      display: flex;
      flex-direction: column;
      padding: ${20 * SCALE}px;
      padding-top: ${CONTENT_TOP_MARGIN}px;
    }

    .front.red-variant .lanyard-hole {
      background: rgba(255,255,255,0.3);
      border-color: rgba(255,255,255,0.5);
    }

    .front.red-variant .header {
      text-align: center;
      margin-bottom: ${12 * SCALE}px;
    }

    .front.red-variant .expedition-logo {
      width: ${200 * SCALE}px;
      height: auto;
      margin: 0 auto;
    }

    .front.red-variant .expedition-logo img {
      width: 100%;
      height: auto;
    }

    .front.red-variant .expedition-logo-text {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${32 * SCALE}px;
      color: #FFFFFF;
      text-align: center;
    }

    .front.red-variant .expedition-logo-text .e {
      font-weight: 700;
    }

    .front.red-variant .expedition-logo-text .x {
      font-weight: 400;
    }

    .front.red-variant .expedition-logo-text .pedition {
      font-weight: 700;
    }

    .front.red-variant .expedition-logo-text .year {
      font-weight: 400;
      margin-left: ${4 * SCALE}px;
    }

    .front.red-variant .name-section {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      text-align: center;
      padding: ${8 * SCALE}px 0;
    }

    .front.red-variant .name {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${32 * SCALE}px;
      font-weight: 700;
      color: #FFFFFF;
      line-height: 1.15;
      margin-bottom: ${6 * SCALE}px;
    }

    .front.red-variant .position {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${13 * SCALE}px;
      font-weight: 400;
      color: rgba(255,255,255,0.85);
      margin-bottom: ${4 * SCALE}px;
    }

    .front.red-variant .company {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${18 * SCALE}px;
      font-weight: 700;
      color: #FFFFFF;
    }

    .front.red-variant .hashtag {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${12 * SCALE}px;
      font-weight: 400;
      color: rgba(255,255,255,0.7);
      margin-top: ${12 * SCALE}px;
    }

    .front.red-variant .footer {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      padding-top: ${8 * SCALE}px;
      border-top: ${1 * SCALE}px solid rgba(255,255,255,0.2);
    }

    .front.red-variant .date-info {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${11 * SCALE}px;
      color: rgba(255,255,255,0.8);
      line-height: 1.4;
    }

    .front.red-variant .eon-logo {
      width: ${50 * SCALE}px;
    }

    .front.red-variant .eon-logo svg {
      width: 100%;
      height: auto;
    }

    /* ==================== BACK SIDE ==================== */
    .back {
      display: flex;
      flex-direction: column;
      padding: ${16 * SCALE}px;
      padding-top: ${CONTENT_TOP_MARGIN}px;
      background: #F5F5F5;
    }

    .back .header {
      text-align: center;
      padding-bottom: ${8 * SCALE}px;
      border-bottom: ${1 * SCALE}px solid #E8E8E8;
      margin-bottom: ${8 * SCALE}px;
    }

    .back .header-title {
      font-family: 'EON Brix Head', Georgia, serif;
      font-size: ${20 * SCALE}px;
      font-style: italic;
      color: #EA1B0A;
      margin-bottom: ${4 * SCALE}px;
    }

    .back .header-date {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${12 * SCALE}px;
      font-weight: 700;
      color: #404040;
    }

    .back .agenda {
      flex: 1;
    }

    .back .time-block {
      display: flex;
      margin-bottom: ${5 * SCALE}px;
    }

    .back .time {
      width: ${38 * SCALE}px;
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${12 * SCALE}px;
      font-weight: 700;
      color: #EA1B0A;
      flex-shrink: 0;
    }

    .back .activity {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${12 * SCALE}px;
      color: #404040;
      flex: 1;
    }

    .back .parallel-section {
      background: #FFFFFF;
      border-radius: ${4 * SCALE}px;
      padding: ${6 * SCALE}px;
      margin: ${6 * SCALE}px 0;
      border-left: ${3 * SCALE}px solid #EA1B0A;
    }

    .back .parallel-header {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${11 * SCALE}px;
      font-weight: 700;
      color: #EA1B0A;
      margin-bottom: ${5 * SCALE}px;
      text-align: center;
    }

    .back .parallel-grid {
      display: grid;
      grid-template-columns: 0.65fr 1.35fr;
      gap: ${3 * SCALE}px ${6 * SCALE}px;
    }

    .back .parallel-col-header {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${10 * SCALE}px;
      font-weight: 700;
      color: #737373;
      text-transform: uppercase;
      padding-bottom: ${2 * SCALE}px;
      border-bottom: ${1 * SCALE}px solid #E8E8E8;
      margin-bottom: ${3 * SCALE}px;
    }

    .back .parallel-item {
      display: flex;
      align-items: center;
      gap: ${3 * SCALE}px;
      margin-bottom: ${4 * SCALE}px;
    }

    .back .checkbox {
      width: ${12 * SCALE}px;
      height: ${12 * SCALE}px;
      border: ${1.5 * SCALE}px solid #737373;
      border-radius: ${2 * SCALE}px;
      flex-shrink: 0;
    }

    .back .parallel-time {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${10 * SCALE}px;
      font-weight: 700;
      color: #737373;
      width: ${28 * SCALE}px;
      flex-shrink: 0;
    }

    .back .parallel-title {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${10 * SCALE}px;
      color: #404040;
      line-height: 1.3;
      white-space: nowrap;
    }

    .back .wifi-section {
      background: #FFFFFF;
      border-radius: ${4 * SCALE}px;
      padding: ${5 * SCALE}px ${6 * SCALE}px;
      margin-top: ${5 * SCALE}px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .back .wifi-label {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${11 * SCALE}px;
      font-weight: 700;
      color: #737373;
    }

    .back .wifi-value {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${11 * SCALE}px;
      color: #404040;
    }

    .back .wifi-value strong {
      color: #EA1B0A;
    }

    .back .hashtag-footer {
      text-align: center;
      margin-top: ${6 * SCALE}px;
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: ${12 * SCALE}px;
      color: #737373;
    }

    .back .footer {
      display: flex;
      justify-content: flex-end;
      align-items: flex-end;
      padding-top: ${6 * SCALE}px;
      margin-top: auto;
    }

    .back .eon-logo {
      width: ${50 * SCALE}px;
    }

    .back .eon-logo svg {
      width: 100%;
      height: auto;
    }
  </style>
</head>
<body>
  <!-- FRONT SIDE -->
  <div class="badge front ${isEON ? 'red-variant' : 'white-variant'}">
    <div class="lanyard-hole"></div>

    <div class="header">
      ${isEON ? `
      <div class="expedition-logo">
        <img src="${expeditionLogoWhite}" alt="eXPEDITION 2026">
      </div>
      ` : `
      <div class="expedition-logo">
        <img src="${expeditionLogoDark}" alt="eXPEDITION 2026">
      </div>
      `}
    </div>

    <div class="name-section">
      <div class="name">${name}</div>
      ${position ? `<div class="position">${position}</div>` : ''}
      <div class="company">${company}</div>
      <div class="hashtag">${hashtag}</div>
    </div>

    <div class="footer">
      <div class="date-info">
        ${event.weekday || 'Mittwoch'}, ${event.dateShort || '22.04.2026'}<br>
        E.ON TestingLab, Essen
      </div>
      <div class="eon-logo">${isEON ? eonLogoWhite : eonLogoRed}</div>
    </div>
  </div>

  <!-- BACK SIDE -->
  <div class="badge back">
    <div class="lanyard-hole"></div>
    <div class="header">
      <div class="header-title">Ihr Programm</div>
      <div class="header-date">${event.weekday || 'Mittwoch'}, ${event.dateShort || '22.04.2026'} | ${event.time || '12:30–21:00 Uhr'}</div>
    </div>

    <div class="agenda">
      <div class="time-block">
        <div class="time">12:30</div>
        <div class="activity">Einlass & Registrierung</div>
      </div>
      <div class="time-block">
        <div class="time">13:00</div>
        <div class="activity">Bühnenprogramm & Keynotes</div>
      </div>

      <div class="parallel-section">
        <div class="parallel-header">14:00–17:50 | Touren & Workshops parallel</div>
        <div class="parallel-grid">
          <div>
            <div class="parallel-col-header">Touren</div>
            ${[1,2,3,4].map((n, i) => `
            <div class="parallel-item">
              <div class="checkbox"></div>
              <div class="parallel-time">${14 + i}:00</div>
              <div class="parallel-title">Tour ${n}</div>
            </div>`).join('')}
          </div>
          <div>
            <div class="parallel-col-header">Workshops</div>
            ${workshops.map((w, i) => `
            <div class="parallel-item">
              <div class="checkbox"></div>
              <div class="parallel-time">${14 + i}:00</div>
              <div class="parallel-title">${w.id} ${w.title}</div>
            </div>`).join('')}
          </div>
        </div>
      </div>

      <div class="time-block">
        <div class="time">18:00</div>
        <div class="activity">Networking Dinner</div>
      </div>
      <div class="time-block">
        <div class="time">21:00</div>
        <div class="activity">Ende</div>
      </div>
    </div>

    <div class="wifi-section">
      <div class="wifi-label">WiFi</div>
      <div class="wifi-value"><strong>${wifi.ssid}</strong> | ${wifi.password}</div>
    </div>

    <div class="hashtag-footer">${hashtag}</div>

    <div class="footer">
      <div class="eon-logo">${eonLogoRed}</div>
    </div>
  </div>
</body>
</html>`;

  // Generate with Puppeteer
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({
    width: BADGE_WIDTH * 2,
    height: BADGE_HEIGHT,
    deviceScaleFactor: 1
  });

  await page.setContent(html, { waitUntil: 'networkidle0' });

  // Screenshot as PNG (both sides side by side)
  const imageBuffer = await page.screenshot({
    type: 'png',
    omitBackground: false
  });

  await browser.close();

  // Save PNG
  const pngPath = path.join(outputDir, 'badge-beispiel.png');
  fs.writeFileSync(pngPath, imageBuffer);

  // Save HTML
  const htmlPath = path.join(outputDir, 'badge-beispiel.html');
  fs.writeFileSync(htmlPath, html);

  console.log(`Badge generated (${BADGE_WIDTH_MM}mm x ${BADGE_HEIGHT_MM}mm, 2 sides)`);
  console.log(`  ${pngPath}`);

  return pngPath;
}

// Generate multiple badges from a list
async function generateBadges(assetsDir, outputDir, attendees = []) {
  console.log(`Generating ${attendees.length} badges...`);

  for (let i = 0; i < attendees.length; i++) {
    const attendee = attendees[i];
    const suffix = attendee.name ? attendee.name.toLowerCase().replace(/\s+/g, '-') : `badge-${i + 1}`;
    await generateBadge(assetsDir, outputDir, attendee);
  }

  console.log('All badges generated.');
}

// Run if called directly
if (require.main === module) {
  const assetsDir = path.join(__dirname, '..', 'assets');
  const outputDir = process.argv[2] || path.join(__dirname, '..', 'releases', 'v1-expedition-2026');

  async function generateAllSamples() {
    // Sample 1: Guest (white background)
    const guestAttendee = {
      name: 'Maria Schmidt',
      company: 'Stadtwerke München',
      position: 'Leiterin Fuhrpark',
      role: 'Gast',
      hashtag: '#eonexpedition'
    };
    await generateBadge(assetsDir, outputDir, guestAttendee);

    // Rename to guest version
    const guestPng = path.join(outputDir, 'badge-beispiel.png');
    const guestPngNew = path.join(outputDir, 'badge-gast.png');
    if (fs.existsSync(guestPng)) {
      fs.renameSync(guestPng, guestPngNew);
      console.log(`  Renamed to: ${guestPngNew}`);
    }

    // Sample 2: E.ON employee (red/gradient background)
    const eonAttendee = {
      name: 'Thomas Weber',
      company: 'E.ON Drive',
      position: 'Senior Account Manager',
      role: 'E.ON',
      hashtag: '#eonexpedition'
    };
    await generateBadge(assetsDir, outputDir, eonAttendee);

    // Rename to E.ON version
    const eonPng = path.join(outputDir, 'badge-beispiel.png');
    const eonPngNew = path.join(outputDir, 'badge-eon.png');
    if (fs.existsSync(eonPng)) {
      fs.renameSync(eonPng, eonPngNew);
      console.log(`  Renamed to: ${eonPngNew}`);
    }

    console.log('Both badge variants generated.');
  }

  generateAllSamples().catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
}

module.exports = { generateBadge, generateBadges };
