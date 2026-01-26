const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// 4 Beispiel-Speaker
const speakers = [
  {
    name: 'Dr. Anna<br>Müller',
    title: 'Chief Innovation Officer',
    company: 'E.ON SE',
    topic: '„Die Zukunft der dezentralen Energieversorgung"',
    badge: 'Keynote',
    filename: 'speaker-1-anna-mueller'
  },
  {
    name: 'Thomas<br>Schmidt',
    title: 'Head of Digital Transformation',
    company: 'E.ON Energie Deutschland',
    topic: '„KI und Machine Learning in der Energiewirtschaft"',
    badge: 'Panel',
    filename: 'speaker-2-thomas-schmidt'
  },
  {
    name: 'Sarah<br>Weber',
    title: 'Director Sustainability',
    company: 'E.ON Innovation',
    topic: '„Nachhaltige Geschäftsmodelle für die Energiewende"',
    badge: 'Workshop',
    filename: 'speaker-3-sarah-weber'
  },
  {
    name: 'Michael<br>Braun',
    title: 'VP Customer Solutions',
    company: 'E.ON Drive',
    topic: '„Elektromobilität als Schlüssel zur Energiewende"',
    badge: 'Keynote',
    filename: 'speaker-4-michael-braun'
  }
];

const generateHTML = (speaker) => `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>LinkedIn Speaker - ${speaker.name.replace('<br>', ' ')}</title>
  <style>
    @font-face {
      font-family: 'EON Brix Sans';
      src: url('file:///Users/jbc/eon-design-machine/assets/fonts/EONBrixSans-Regular.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
    }
    @font-face {
      font-family: 'EON Brix Sans';
      src: url('file:///Users/jbc/eon-design-machine/assets/fonts/EONBrixSans-Bold.woff2') format('woff2');
      font-weight: 700;
      font-style: normal;
    }
    @font-face {
      font-family: 'EON Brix Head';
      src: url('file:///Users/jbc/eon-design-machine/assets/fonts/EONBrixHead-Italic.woff2') format('woff2');
      font-weight: 400;
      font-style: italic;
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'EON Brix Sans', Arial, sans-serif;
    }

    .speaker-card {
      width: 1200px;
      height: 1200px;
      background: #FFFFFF;
      position: relative;
      overflow: hidden;
    }

    .header-bar {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 160px;
      background: linear-gradient(135deg, #EA1B0A 0%, #6B2D5B 100%);
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 56px;
    }

    .event-logo img {
      height: 64px;
      width: auto;
    }

    .eon-logo {
      width: 110px;
      height: auto;
    }

    .main-content {
      position: absolute;
      top: 160px;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
    }

    .photo-section {
      width: 520px;
      height: 100%;
      position: relative;
      overflow: hidden;
      flex-shrink: 0;
    }

    .speaker-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
    }

    .speaker-badge {
      position: absolute;
      top: 28px;
      left: 28px;
      background: #EA1B0A;
      padding: 12px 24px;
      font-size: 15px;
      font-weight: 700;
      color: white;
      text-transform: uppercase;
      letter-spacing: 2px;
      z-index: 10;
    }

    .info-section {
      flex: 1;
      padding: 48px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .speaker-name {
      font-family: 'EON Brix Head', Georgia, serif;
      font-size: 64px;
      font-weight: 400;
      font-style: italic;
      color: #EA1B0A;
      line-height: 1.05;
      margin-bottom: 20px;
    }

    .speaker-title {
      font-size: 26px;
      font-weight: 400;
      color: #000000;
      line-height: 1.3;
      margin-bottom: 4px;
    }

    .speaker-company {
      font-size: 24px;
      font-weight: 700;
      color: #404040;
      margin-bottom: 36px;
    }

    .topic-section {
      background: #f5f5f5;
      padding: 28px 32px;
      border-left: 6px solid #EA1B0A;
      margin-bottom: 36px;
    }

    .topic-label {
      font-size: 13px;
      font-weight: 700;
      color: #737373;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-bottom: 10px;
    }

    .topic-text {
      font-size: 24px;
      font-weight: 700;
      color: #000000;
      line-height: 1.35;
    }

    .footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 24px;
      border-top: 2px solid #e8e8e8;
    }

    .event-info {
      display: flex;
      gap: 32px;
    }

    .event-detail {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .event-icon {
      width: 22px;
      height: 22px;
      color: #EA1B0A;
    }

    .event-value {
      font-size: 20px;
      font-weight: 700;
      color: #000000;
    }

    .hashtag {
      font-size: 18px;
      font-weight: 700;
      color: #EA1B0A;
    }
  </style>
</head>
<body>
  <div class="speaker-card">
    <div class="header-bar">
      <div class="event-logo">
        <img src="file:///Users/jbc/eon-design-machine/assets/logos/expedition-logo-white.png" alt="eXPEDITION 2026">
      </div>
      <svg class="eon-logo" viewBox="0 0 103 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill="#FFFFFF" d="M102.303 11.1c0 3.431-4.078 15.178-4.747 16.94-.44 1.159-1.283 1.323-2.374 1.323-1.976 0-3.466-.471-4.193-1.053a.66.66 0 0 1-.21-.754c.742-2.215 3.562-10.192 3.562-11.916 0-.943-.28-1.652-1.22-1.652-5.707 0-16.19 12.184-18.137 14.362-.637.712-1.57.862-2.66.862-1.35 0-2.787-.716-2.924-.787-.427-.22-.447-.465-.32-.98l.358-1.457c.655-2.668 4.052-12.539 6.407-17.888.1-.226.198-.414.71-.494.237-.037 1.016-.219 2.101-.219.796 0 2.343.057 3.118.473 0 0 .006-.012.006 1.29 0 .563.062 2.475 1.86 2.475 3.035 0 8.544-5.213 13.415-5.213 4.283 0 5.248 2.645 5.248 4.689m-60.595 4.313c0 .712-.83 2.672-.946 2.962-.746 1.84-2.7 2.138-4.076 2.138-2.064 0-2.773-.742-2.773-1.913 0-.905.762-2.47.862-2.7.93-2.13 2.593-2.362 4.234-2.362 1.392 0 2.699.58 2.699 1.875m-17.65-4.5c0-1.357-.064-3.3-1.124-3.3-3.45 0-9.51 5.28-10.118 5.887-.45.45-.114.412.487.412h7.757c2.748 0 2.998-.462 2.998-3m8.281.712c0 6.647-4.086 8.025-8.619 8.025h-3.184c-3.184 0-9.594-.188-9.594-.188-.514-.01-.9-.112-.9.188 0 2.168 2.451 5.438 6.184 5.438 2.94 0 4.834-1.838 5.246-2.273 0 0 3.378-.39 5.546-.39 2.105 0 5.209.337 5.209 1.537 0 2.342-7.6 6.038-13.977 6.038C8.648 30 0 24.78 0 18.488 0 7.943 20.337 0 26.269 0c5.342 0 6.07 8.514 6.07 11.625m25.482-.225c-.723 0-1.798.113-2.286.787-1.826 2.53-3.035 8.854-3.035 10.613 0 1.201.834 1.125 1.948 1.125.649 0 1.695.016 2.286-.6 1.604-1.671 2.988-9.247 2.988-10.615 0-.973-.07-1.31-1.9-1.31m12.066-.338c0 2.888-2.849 9.227-3.764 10.988-3.827 7.362-8.939 7.313-14.71 7.313-2.82 0-9.106.032-9.106-5.25 0-2.363 2.057-6.694 3.747-10.8.719-1.746 3.78-7.613 14.203-7.613 4.299 0 9.63.675 9.63 5.362"/>
      </svg>
    </div>

    <div class="main-content">
      <div class="photo-section">
        <img src="file:///Users/jbc/eon-design-machine/assets/images/keynotes-40.jpg" alt="Speaker" class="speaker-photo">
        <div class="speaker-badge">${speaker.badge}</div>
      </div>

      <div class="info-section">
        <h1 class="speaker-name">${speaker.name}</h1>
        <p class="speaker-title">${speaker.title}</p>
        <p class="speaker-company">${speaker.company}</p>

        <div class="topic-section">
          <div class="topic-label">Thema</div>
          <p class="topic-text">${speaker.topic}</p>
        </div>

        <div class="footer">
          <div class="event-info">
            <div class="event-detail">
              <svg class="event-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span class="event-value">22. April 2026</span>
            </div>
            <div class="event-detail">
              <svg class="event-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span class="event-value">Essen</span>
            </div>
          </div>
          <div class="hashtag">#EONexpedition</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const outputDir = path.dirname(__filename);

  for (const speaker of speakers) {
    console.log(`Creating: ${speaker.filename}.png`);

    const htmlPath = path.join(outputDir, `${speaker.filename}.html`);
    fs.writeFileSync(htmlPath, generateHTML(speaker));

    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 1200, deviceScaleFactor: 2 });
    await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

    await page.evaluateHandle('document.fonts.ready');
    await new Promise(r => setTimeout(r, 1000));

    await page.screenshot({
      path: path.join(outputDir, `${speaker.filename}.png`),
      type: 'png',
      clip: { x: 0, y: 0, width: 1200, height: 1200 }
    });

    await page.close();
    console.log(`Created: ${speaker.filename}.png`);
  }

  await browser.close();
  console.log('\\nAll 4 speaker images created!');
})();
