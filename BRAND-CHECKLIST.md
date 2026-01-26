# E.ON Brand Checklist - VOR JEDER AUSGABE PRUEFEN

## TYPOGRAFIE

### Fonts
- [ ] **Body Text**: EON Brix Sans (NICHT Inter, Arial, etc.)
- [ ] **Headlines/Titel**: EON Brix Head
- [ ] Font-Pfade korrekt mit `file://` Prefix

### Font Styles
- [ ] EON Brix Head: **NUR italic** fuer Titel (font-style: italic)
- [ ] EON Brix Sans: **NUR normal** (NIEMALS italic ausser Zitate/Zweitsprache)
- [ ] Keine letter-spacing Aenderungen
- [ ] Kein text-transform: uppercase bei Headlines

### Font Weights
- [ ] EON Brix Head: 400 (nur dieses Gewicht!)
- [ ] EON Brix Sans Regular: 400
- [ ] EON Brix Sans Bold: 700 (NICHT 600!)

### Line Heights
- [ ] Headlines: 1.15 (115%)
- [ ] Body Text: 1.5 (150%)
- [ ] Sublines: 1.2 (120%)

---

## FARBEN

### Primaer
- [ ] E.ON Rot: **#EA1B0A** (NICHT #E4002B, #FF0000, etc.)
- [ ] Schwarz: **#000000** (NICHT #1a1a1a, #333, etc.)
- [ ] Weiss: **#FFFFFF**

### Graustufen
- [ ] Grey 100: #F5F5F5 (Hintergrund)
- [ ] Grey 200: #E8E8E8 (Borders, Dividers)
- [ ] Grey 600: **#737373** (Sekundaertext, NICHT #666)
- [ ] Grey 800: #404040 (Dunkelgrau)

### Gradient
- [ ] Rot zu Lila: #EA1B0A -> #6B2D5B
- [ ] Max 20% Lila-Anteil

### VERBOTEN
- [ ] KEIN #2D2D2D
- [ ] KEIN #666666 (nutze #737373)
- [ ] KEIN #1a1a1a (nutze #000000)
- [ ] KEINE anderen Rottoene

---

## LOGO

- [ ] Mindesthoehe: 16px digital
- [ ] Schutzzone: 1.5x Logo-Hoehe
- [ ] Auf Weiss: Rotes Logo
- [ ] Auf Rot/Gradient: Weisses Logo
- [ ] NIEMALS Logo verzerren/drehen

---

## SPACING (4-Unit System)

- [ ] Alle Abstaende in 4er-Schritten: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px
- [ ] KEINE ungeraden Werte wie 15px, 25px, 30px

---

## ICONS & PICTOGRAMS

- [ ] Icons: 24px Canvas, 2pt Stroke, rounded
- [ ] Pictograms: 96px Canvas, 2pt Stroke
- [ ] Farben: #EA1B0A oder #000000 oder #FFFFFF

---

## PRINT (A4 Brief)

- [ ] Seitengroesse: 210mm x 297mm
- [ ] Raender: 15-25mm
- [ ] Beschnitt: 3mm
- [ ] Safe Area: 10mm vom Rand

---

## VOR PDF-EXPORT PRUEFEN

1. Fonts laden korrekt? (keine Fallback-Fonts sichtbar)
2. Farben korrekt? (#EA1B0A, nicht andere Rottoene)
3. Logo korrekt positioniert?
4. Abstande im 4-Unit System?
5. Keine verbotenen Farben?
6. Line-heights korrekt?

---

## QUICK REFERENCE

```css
/* KORREKTE E.ON FONTS */
font-family: 'EON Brix Sans', Arial, sans-serif;  /* Body */
font-family: 'EON Brix Head', Georgia, serif;     /* Headlines */

/* KORREKTE E.ON FARBEN */
--eon-red: #EA1B0A;
--eon-black: #000000;
--eon-white: #FFFFFF;
--eon-grey-600: #737373;
--eon-grey-800: #404040;

/* KORREKTE HEADLINE */
.headline {
  font-family: 'EON Brix Head', Georgia, serif;
  font-weight: 400;
  font-style: italic;  /* WICHTIG! */
  line-height: 1.15;
  color: #EA1B0A;
}

/* KORREKTE BODY */
.body {
  font-family: 'EON Brix Sans', Arial, sans-serif;
  font-weight: 400;
  font-style: normal;
  line-height: 1.5;
  color: #000000;
}
```
