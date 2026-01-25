/**
 * Font Embedder - Converts font files to Base64 for inline CSS
 */

const fs = require('fs');
const path = require('path');

function loadFontAsBase64(fontPath) {
  if (!fs.existsSync(fontPath)) {
    console.warn(`Font not found: ${fontPath}`);
    return null;
  }
  const buffer = fs.readFileSync(fontPath);
  return buffer.toString('base64');
}

function generateFontFaceCSS(fontsDir) {
  const fonts = [
    // EON Brix Sans - Normal
    { name: 'EON Brix Sans', file: 'EONBrixSans-Light.woff2', weight: 300, style: 'normal' },
    { name: 'EON Brix Sans', file: 'EONBrixSans-Regular.woff2', weight: 400, style: 'normal' },
    { name: 'EON Brix Sans', file: 'EONBrixSans-Medium.woff2', weight: 500, style: 'normal' },
    { name: 'EON Brix Sans', file: 'EONBrixSans-SemiBold.woff2', weight: 600, style: 'normal' },
    { name: 'EON Brix Sans', file: 'EONBrixSans-Bold.woff2', weight: 700, style: 'normal' },
    // EON Brix Sans - Italic
    { name: 'EON Brix Sans', file: 'EONBrixSans-LightItalic.woff2', weight: 300, style: 'italic' },
    { name: 'EON Brix Sans', file: 'EONBrixSans-Italic.woff2', weight: 400, style: 'italic' },
    { name: 'EON Brix Sans', file: 'EONBrixSans-BoldItalic.woff2', weight: 700, style: 'italic' },

    // EON Brix Slab - Normal
    { name: 'EON Brix Slab', file: 'EONBrixSlab-Light.woff2', weight: 300, style: 'normal' },
    { name: 'EON Brix Slab', file: 'EONBrixSlab-Regular.woff2', weight: 400, style: 'normal' },
    { name: 'EON Brix Slab', file: 'EONBrixSlab-Medium.woff2', weight: 500, style: 'normal' },
    { name: 'EON Brix Slab', file: 'EONBrixSlab-Bold.woff2', weight: 700, style: 'normal' },
    // EON Brix Slab - Italic
    { name: 'EON Brix Slab', file: 'EONBrixSlab-LightItalic.woff2', weight: 300, style: 'italic' },
    { name: 'EON Brix Slab', file: 'EONBrixSlab-Italic.woff2', weight: 400, style: 'italic' },
    { name: 'EON Brix Slab', file: 'EONBrixSlab-MediumItalic.woff2', weight: 500, style: 'italic' },
    { name: 'EON Brix Slab', file: 'EONBrixSlab-BoldItalic.woff2', weight: 700, style: 'italic' },

    // EON Brix Head - Normal
    { name: 'EON Brix Head', file: 'EONBrixHead-Light.woff2', weight: 300, style: 'normal' },
    { name: 'EON Brix Head', file: 'EONBrixHead-Regular.woff2', weight: 400, style: 'normal' },
    { name: 'EON Brix Head', file: 'EONBrixHead-Medium.woff2', weight: 500, style: 'normal' },
    { name: 'EON Brix Head', file: 'EONBrixHead-SemiBold.woff2', weight: 600, style: 'normal' },
    { name: 'EON Brix Head', file: 'EONBrixHead-Bold.woff2', weight: 700, style: 'normal' },
    // EON Brix Head - Italic (der Font hat von Natur aus -20° Neigung)
    { name: 'EON Brix Head', file: 'EONBrixHead-Italic.woff2', weight: 400, style: 'italic' },
  ];

  let css = '/* E.ON Brix Font Families - Embedded */\n\n';

  for (const font of fonts) {
    const fontPath = path.join(fontsDir, font.file);
    const base64 = loadFontAsBase64(fontPath);

    if (base64) {
      css += `@font-face {
  font-family: '${font.name}';
  src: url('data:font/woff2;base64,${base64}') format('woff2');
  font-weight: ${font.weight};
  font-style: ${font.style || 'normal'};
  font-display: swap;
}\n\n`;
    }
  }

  return css;
}

module.exports = { generateFontFaceCSS, loadFontAsBase64 };
