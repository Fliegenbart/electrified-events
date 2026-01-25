/**
 * E.ON Brand Configuration
 * ========================
 * Zentrale Konfiguration für alle E.ON Design Machine Dokumente
 */

const EON_BRAND = {
  // ==================== FARBEN ====================
  colors: {
    // Primär
    red: '#EA1B0A',
    dark: '#1A1A1A',
    white: '#FFFFFF',

    // Sekundär
    grey: '#737373',
    lightGrey: '#E8E8E8',

    // VERBOTEN - Diese Farben NICHT verwenden:
    // '#2D2D2D' - stattdessen '#1A1A1A'
  },

  // ==================== SCHRIFTEN ====================
  fonts: {
    // Headline Font
    head: {
      family: "'EON Head', Georgia, serif",
      file: 'EONScreen-Head.woff2',
      weights: [400], // Nur ein Gewicht verfügbar!
      styles: ['normal'], // NIEMALS italic!
      usage: 'Headlines, Titel, Statements',
    },

    // Body Font
    sans: {
      family: "'EON Brix Sans', Arial, sans-serif",
      files: {
        300: 'EONBrixSans-Light.woff2',
        400: 'EONBrixSans-Regular.woff2',
        500: 'EONBrixSans-Medium.woff2',
        600: 'EONBrixSans-SemiBold.woff2',
        700: 'EONBrixSans-Bold.woff2',
        800: 'EONBrixSans-Black.woff2',
      },
      styles: ['normal'],
      usage: 'Fließtext, UI-Elemente, Labels',
    },

    // Slab Font (optional)
    slab: {
      family: "'EON Brix Slab', Georgia, serif",
      files: {
        300: 'EONBrixSlab-Light.woff2',
        400: 'EONBrixSlab-Regular.woff2',
        500: 'EONBrixSlab-Medium.woff2',
        700: 'EONBrixSlab-Bold.woff2',
      },
      styles: ['normal'],
      usage: 'Akzente, Zitate (optional)',
    },
  },

  // ==================== TYPOGRAFIE ====================
  typography: {
    // Empfohlene Größen
    sizes: {
      heroHeadline: '72px - 120px',
      sectionTitle: '48px - 64px',
      cardTitle: '24px - 32px',
      bodyLarge: '18px',
      body: '16px',
      bodySmall: '14px',
      caption: '12px',
    },

    // Line Heights
    lineHeights: {
      headline: 1.1,
      body: 1.5,
      tight: 1.2,
      loose: 1.8,
    },
  },

  // ==================== REGELN ====================
  rules: {
    // WICHTIG: Diese Regeln müssen IMMER eingehalten werden!
    mandatory: [
      'EON Head NUR für Headlines verwenden',
      'font-style: normal bei ALLEN EON Head Elementen',
      'font-style: normal bei ALLEN <em> Tags in Headlines',
      'Farbe #1A1A1A für Dunkel (NICHT #2D2D2D)',
      'Farbe #EA1B0A für alle roten Akzente',
      'Fallback-Fonts immer definieren',
    ],

    // Verboten
    forbidden: [
      'font-style: italic bei EON Head',
      'Farbe #2D2D2D',
      'Andere Rottöne als #EA1B0A',
      'EON Head für Fließtext',
    ],
  },

  // ==================== PFADE ====================
  paths: {
    fonts: 'assets/fonts/',
    css: 'assets/css/',
    logos: 'assets/logos/',
  },
};

// CSS-Variablen generieren
function generateCSSVariables() {
  return `
:root {
  /* Farben */
  --eon-red: ${EON_BRAND.colors.red};
  --eon-dark: ${EON_BRAND.colors.dark};
  --eon-white: ${EON_BRAND.colors.white};
  --eon-grey: ${EON_BRAND.colors.grey};
  --eon-light-grey: ${EON_BRAND.colors.lightGrey};

  /* Schriften */
  --font-head: ${EON_BRAND.fonts.head.family};
  --font-body: ${EON_BRAND.fonts.sans.family};
}`;
}

// @font-face Deklarationen generieren
function generateFontFaces(basePath = '../../assets/fonts/') {
  let css = '';

  // EON Head
  css += `
@font-face {
  font-family: 'EON Head';
  src: url('${basePath}${EON_BRAND.fonts.head.file}') format('woff2');
  font-weight: 400;
  font-style: normal;
}
`;

  // EON Brix Sans
  for (const [weight, file] of Object.entries(EON_BRAND.fonts.sans.files)) {
    css += `
@font-face {
  font-family: 'EON Brix Sans';
  src: url('${basePath}${file}') format('woff2');
  font-weight: ${weight};
  font-style: normal;
}
`;
  }

  return css;
}

// Export für Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    EON_BRAND,
    generateCSSVariables,
    generateFontFaces,
  };
}
