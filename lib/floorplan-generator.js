#!/usr/bin/env node
/**
 * E.ON eXPEDITION Floor Plan Generator
 * Generates the event site map with E.ON brand styling
 * Based on original 2025 design
 */

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const { generateFontFaceCSS } = require('./font-embedder');

const FLOORPLAN_WIDTH = 1920;
const FLOORPLAN_HEIGHT = 1080;

async function generateFloorplan(assetsDir, outputDir, options = {}) {
  console.log('Generating E.ON eXPEDITION Floor Plan...');

  const year = options.year || '2026';

  // Load fonts
  const fontsDir = path.join(assetsDir, 'fonts');
  const fontCSS = fs.existsSync(fontsDir) ? generateFontFaceCSS(fontsDir) : '';

  // Load expedition logo SVG with gradient X
  const logosDir = path.join(assetsDir, 'logos');
  let expeditionLogoSVG = '';
  const expeditionLogoPath = path.join(logosDir, 'expedition-logo-gradient-x.svg');
  if (fs.existsSync(expeditionLogoPath)) {
    expeditionLogoSVG = fs.readFileSync(expeditionLogoPath, 'utf8');
  }

  // E.ON Logo white
  const eonLogoWhite = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 30"><path fill="#FFFFFF" d="M102.303 11.1c0 3.431-4.078 15.178-4.747 16.94-.44 1.159-1.283 1.323-2.374 1.323-1.976 0-3.466-.471-4.193-1.053a.66.66 0 0 1-.21-.754c.742-2.215 3.562-10.192 3.562-11.916 0-.943-.28-1.652-1.22-1.652-5.707 0-16.19 12.184-18.137 14.362-.637.712-1.57.862-2.66.862-1.35 0-2.787-.716-2.924-.787-.427-.22-.447-.465-.32-.98l.358-1.457c.655-2.668 4.052-12.539 6.407-17.888.1-.226.198-.414.71-.494.237-.037 1.016-.219 2.101-.219.796 0 2.343.057 3.118.473 0 0 .006-.012.006 1.29 0 .563.062 2.475 1.86 2.475 3.035 0 8.544-5.213 13.415-5.213 4.283 0 5.248 2.645 5.248 4.689m-60.595 4.313c0 .712-.83 2.672-.946 2.962-.746 1.84-2.7 2.138-4.076 2.138-2.064 0-2.773-.742-2.773-1.913 0-.905.762-2.47.862-2.7.93-2.13 2.593-2.362 4.234-2.362 1.392 0 2.699.58 2.699 1.875m-17.65-4.5c0-1.357-.064-3.3-1.124-3.3-3.45 0-9.51 5.28-10.118 5.887-.45.45-.114.412.487.412h7.757c2.748 0 2.998-.462 2.998-3m8.281.712c0 6.647-4.086 8.025-8.619 8.025h-3.184c-3.184 0-9.594-.188-9.594-.188-.514-.01-.9-.112-.9.188 0 2.168 2.451 5.438 6.184 5.438 2.94 0 4.834-1.838 5.246-2.273 0 0 3.378-.39 5.546-.39 2.105 0 5.209.337 5.209 1.537 0 2.342-7.6 6.038-13.977 6.038C8.648 30 0 24.78 0 18.488 0 7.943 20.337 0 26.269 0c5.342 0 6.07 8.514 6.07 11.625m25.482-.225c-.723 0-1.798.113-2.286.787-1.826 2.53-3.035 8.854-3.035 10.613 0 1.201.834 1.125 1.948 1.125.649 0 1.695.016 2.286-.6 1.604-1.671 2.988-9.247 2.988-10.615 0-.973-.07-1.31-1.9-1.31m12.066-.338c0 2.888-2.849 9.227-3.764 10.988-3.827 7.362-8.939 7.313-14.71 7.313-2.82 0-9.106.032-9.106-5.25 0-2.363 2.057-6.694 3.747-10.8.719-1.746 3.78-7.613 14.203-7.613 4.299 0 9.63.675 9.63 5.362"/></svg>`;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    ${fontCSS}

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      width: ${FLOORPLAN_WIDTH}px;
      height: ${FLOORPLAN_HEIGHT}px;
      overflow: hidden;
      font-family: 'EON Brix Sans', Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
    }

    .container {
      width: 100%;
      height: 100%;
      display: flex;
      background: linear-gradient(135deg, #FF2511 0%, #EA1B0A 30%, #B81702 60%, #8B0A4A 100%);
      position: relative;
    }

    /* Left side - Map */
    .map-area {
      flex: 1;
      padding: 40px 48px;
      position: relative;
      display: flex;
      flex-direction: column;
    }

    .title {
      font-family: 'EON Brix Head', Georgia, serif;
      font-size: 72px;
      font-style: italic;
      font-weight: 400;
      color: #FFFFFF;
      margin-bottom: 24px;
    }

    .map-container {
      background: rgba(255,255,255,0.15);
      border-radius: 24px;
      flex: 1;
      position: relative;
      overflow: hidden;
    }

    /* Nature/trees decoration at bottom */
    .nature-bg {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 160px;
      background:
        radial-gradient(ellipse 80px 60px at 10% 100%, rgba(139,180,75,0.6) 0%, transparent 70%),
        radial-gradient(ellipse 120px 80px at 25% 100%, rgba(169,200,105,0.5) 0%, transparent 70%),
        radial-gradient(ellipse 100px 70px at 40% 100%, rgba(139,180,75,0.6) 0%, transparent 70%),
        radial-gradient(ellipse 150px 90px at 55% 100%, rgba(189,210,125,0.5) 0%, transparent 70%),
        radial-gradient(ellipse 90px 60px at 70% 100%, rgba(139,180,75,0.6) 0%, transparent 70%),
        radial-gradient(ellipse 130px 85px at 85% 100%, rgba(169,200,105,0.5) 0%, transparent 70%),
        radial-gradient(ellipse 80px 55px at 95% 100%, rgba(139,180,75,0.6) 0%, transparent 70%);
    }

    /* Buildings - white blocks */
    .building {
      position: absolute;
      background: #FFFFFF;
      border-radius: 4px;
    }

    /* Station labels - purple tags */
    .station-label {
      position: absolute;
      background: #8B0A4A;
      color: #FFFFFF;
      padding: 6px 14px;
      border-radius: 4px;
      font-size: 13px;
      font-weight: 700;
      white-space: nowrap;
    }

    /* Room labels */
    .room-label {
      position: absolute;
      font-size: 11px;
      color: #737373;
      text-align: center;
    }

    .room-label.white {
      color: #FFFFFF;
    }

    /* Colored rooms */
    .room {
      position: absolute;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 500;
    }

    .room.stage {
      background: #9B59B6;
      color: #FFFFFF;
    }

    .room.basecamp {
      background: #E8D5E8;
      color: #666666;
    }

    .room.workshop {
      background: #EA1B0A;
      color: #FFFFFF;
      writing-mode: vertical-rl;
      text-orientation: mixed;
    }

    .room.checkin {
      background: #F0F0F0;
      color: #666666;
    }

    .room.lounge {
      background: #FFFFFF;
      color: #666666;
      border: 1px solid #E0E0E0;
    }

    /* Number markers */
    .marker {
      position: absolute;
      width: 28px;
      height: 28px;
      background: #FFFFFF;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      color: #8B0A4A;
      font-size: 14px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    }

    /* Red dot markers */
    .red-dot {
      position: absolute;
      width: 12px;
      height: 12px;
      background: #EA1B0A;
      border-radius: 50%;
    }

    /* Icon boxes */
    .icon-box {
      position: absolute;
      width: 44px;
      height: 44px;
      background: #9B59B6;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #FFFFFF;
    }

    .icon-box svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    .icon-box.wc-label {
      width: auto;
      padding: 8px 16px;
      font-weight: 700;
      font-size: 16px;
    }

    .icon-box.green {
      background: #4CAF50;
    }

    .icon-box.parking {
      background: rgba(139,10,74,0.8);
    }

    /* Parking area */
    .parking-lines {
      position: absolute;
      display: flex;
      gap: 6px;
    }

    .parking-line {
      width: 20px;
      height: 50px;
      border: 1px solid rgba(255,255,255,0.4);
      border-radius: 2px;
    }

    /* Paths */
    .path-h {
      position: absolute;
      height: 2px;
      border-top: 2px dashed rgba(255,255,255,0.5);
    }

    .path-v {
      position: absolute;
      width: 2px;
      border-left: 2px dashed rgba(255,255,255,0.5);
    }

    .arrow {
      position: absolute;
      color: rgba(255,255,255,0.8);
      font-size: 20px;
    }

    .entrance-label {
      position: absolute;
      color: #FFFFFF;
      font-size: 13px;
      text-align: center;
    }

    /* Expedition logo bottom left */
    .expedition-logo {
      position: absolute;
      bottom: 40px;
      left: 48px;
    }

    .expedition-logo svg {
      width: 200px;
      height: auto;
    }

    /* Right side - Legend */
    .legend-area {
      width: 320px;
      background: #FFFFFF;
      padding: 48px 36px;
      display: flex;
      flex-direction: column;
    }

    .legend-title {
      font-family: 'EON Brix Sans', Arial, sans-serif;
      font-size: 22px;
      font-weight: 700;
      color: #EA1B0A;
      margin-bottom: 28px;
    }

    .legend-item {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      margin-bottom: 20px;
    }

    .legend-number {
      width: 32px;
      height: 32px;
      background: #8B0A4A;
      color: #FFFFFF;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 16px;
      flex-shrink: 0;
    }

    .legend-text {
      font-size: 16px;
      color: #404040;
      line-height: 1.3;
    }

    .legend-text strong {
      color: #EA1B0A;
      font-weight: 700;
    }

    .eon-logo {
      margin-top: auto;
    }

    .eon-logo svg {
      width: 100px;
      height: auto;
    }

    .eon-logo svg path {
      fill: #EA1B0A;
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Left: Map Area -->
    <div class="map-area">
      <h1 class="title">Lageplan</h1>

      <div class="map-container">
        <!-- Nature decoration -->
        <div class="nature-bg"></div>

        <!-- Station 3 - Top left large building -->
        <div class="building" style="top: 70px; left: 60px; width: 100px; height: 140px;"></div>
        <div class="station-label" style="top: 50px; left: 60px;">Station 3</div>
        <div class="red-dot" style="top: 75px; left: 55px;"></div>

        <!-- Station 2 - Top middle -->
        <div class="building" style="top: 70px; left: 180px; width: 80px; height: 100px;"></div>
        <div class="station-label" style="top: 50px; left: 180px;">Station 2</div>

        <!-- Lounge area -->
        <div class="room lounge" style="top: 190px; left: 180px; width: 80px; height: 40px;">Lounge</div>
        <div class="red-dot" style="top: 170px; left: 200px;"></div>
        <div class="marker" style="top: 200px; left: 270px;">2</div>

        <!-- Station 1 - Top right area -->
        <div class="building" style="top: 60px; left: 320px; width: 80px; height: 90px;"></div>
        <div class="station-label" style="top: 40px; left: 320px;">Station 1</div>

        <!-- Bühne (Stage) -->
        <div class="room stage" style="top: 80px; left: 420px; width: 70px; height: 50px;">Bühne</div>

        <!-- Check Icon -->
        <div class="icon-box" style="top: 60px; left: 500px;">
          <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
        </div>

        <!-- WC top -->
        <div class="icon-box wc-label" style="top: 60px; left: 555px;">WC</div>

        <!-- Marker 1 -->
        <div class="marker" style="top: 110px; left: 505px;">1</div>

        <!-- Check In -->
        <div class="room checkin" style="top: 95px; left: 545px; width: 70px; height: 55px;">Check In</div>

        <!-- Basecamp -->
        <div class="room basecamp" style="top: 190px; left: 380px; width: 90px; height: 55px;">Basecamp</div>
        <div class="marker" style="top: 200px; left: 480px;">4</div>

        <!-- Workshops (vertical red bar) -->
        <div class="room workshop" style="top: 155px; left: 545px; width: 35px; height: 100px;">Workshops</div>
        <div class="marker" style="top: 175px; left: 510px;">3</div>

        <!-- Eingang label -->
        <div class="entrance-label" style="top: 215px; left: 600px;">Eingang</div>

        <!-- Parking icon -->
        <div class="icon-box parking" style="top: 250px; left: 660px;">
          <svg viewBox="0 0 24 24"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/></svg>
        </div>

        <!-- Station 4 - Bottom left -->
        <div class="building" style="top: 280px; left: 60px; width: 80px; height: 110px;"></div>
        <div class="station-label" style="top: 260px; left: 60px;">Station<br>4</div>

        <!-- WC bottom (green) -->
        <div class="icon-box green wc-label" style="top: 380px; left: 30px;">WC</div>

        <!-- Food icon -->
        <div class="icon-box" style="top: 285px; left: 290px;">
          <svg viewBox="0 0 24 24"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>
        </div>

        <!-- Arrow path -->
        <div class="arrow" style="top: 330px; left: 160px;">→</div>

        <!-- Parking lot lines -->
        <div class="parking-lines" style="bottom: 180px; left: 160px;">
          ${Array(12).fill('<div class="parking-line"></div>').join('')}
        </div>

        <!-- Path to entrance -->
        <div class="path-h" style="top: 420px; left: 350px; width: 200px;"></div>

        <!-- Einfahrt (entrance) arrow -->
        <div class="entrance-label" style="bottom: 100px; left: 50%; transform: translateX(-50%);">
          <div style="font-size: 28px; margin-bottom: 4px;">↑</div>
          Einfahrt
        </div>
      </div>

      <!-- Expedition Logo -->
      <div class="expedition-logo">
        ${expeditionLogoSVG}
      </div>
    </div>

    <!-- Right: Legend -->
    <div class="legend-area">
      <h2 class="legend-title">Ihre Highlights</h2>

      <div class="legend-item">
        <div class="legend-number">1</div>
        <div class="legend-text">eXPEDITION<br><strong>Bühnenprogramm</strong></div>
      </div>

      <div class="legend-item">
        <div class="legend-number">2</div>
        <div class="legend-text">eXPEDITION<br><strong>Touren</strong></div>
      </div>

      <div class="legend-item">
        <div class="legend-number">3</div>
        <div class="legend-text">eXPEDITION<br><strong>Workshops</strong></div>
      </div>

      <div class="legend-item">
        <div class="legend-number">4</div>
        <div class="legend-text">Persönliche<br><strong>Beratung</strong></div>
      </div>

      <div class="eon-logo">
        ${eonLogoWhite}
      </div>
    </div>
  </div>
</body>
</html>`;

  // Generate image with Puppeteer
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({
    width: FLOORPLAN_WIDTH,
    height: FLOORPLAN_HEIGHT,
    deviceScaleFactor: 2
  });

  await page.setContent(html, { waitUntil: 'networkidle0' });

  // Screenshot as PNG
  const imageBuffer = await page.screenshot({
    type: 'png',
    omitBackground: false
  });

  await browser.close();

  // Save files
  const pngPath = path.join(outputDir, 'lageplan-2026.png');
  fs.writeFileSync(pngPath, imageBuffer);

  const base64 = imageBuffer.toString('base64');
  const b64Path = path.join(outputDir, 'lageplan-2026.b64');
  fs.writeFileSync(b64Path, base64);

  console.log('✓ Floor plan generated');
  console.log(`  ${pngPath}`);
  console.log(`  ${b64Path}`);

  return pngPath;
}

// Run if called directly
if (require.main === module) {
  const assetsDir = path.join(__dirname, '..', 'assets');
  const outputDir = process.argv[2] || path.join(__dirname, '..', 'releases', 'v1-expedition-2026');

  generateFloorplan(assetsDir, outputDir, { year: '2026' }).catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
}

module.exports = { generateFloorplan };
