# Lageplan / Floorplan Erstellung

## Dateien

- `lageplan-2026-final-v3.html` - Finale statische Version des Lageplans
- `lageplan-editor.html` - Interaktiver Editor zum Anpassen der Positionen
- `screenshot.js` - Puppeteer-Skript zum Exportieren als PNG
- `lageplan-2026-final-v3.png` - Exportiertes Bild (1920x1080 @2x)

## PNG Export

```bash
cd /Users/jbc/eon-design-machine
node releases/v1-expedition-2026/07_Vor-Ort-Materialien/floorplan/screenshot.js
```

### Anforderungen
- Node.js
- Puppeteer: `npm install puppeteer`

### Einstellungen in screenshot.js
- Viewport: 1920x1080
- deviceScaleFactor: 2 (Retina-Qualitaet)
- Font-Ladezeit: 1500ms

## Design-Elemente

### E.ON Brand Farben
```css
--eon-red: #EA1B0A;
--eon-purple: #961482;
--eon-blue: #0075C2;
--eon-warning: #FFC940;
--eon-success: #18A087;
--gray-800: #404040;
```

### Fonts
- **EONBrixHead** (Italic) - Titel "Lageplan", "Ihre Highlights"
- **EONBrixSans** - Station-Badges (S1, S2, etc.)
- **Inter** - Allgemeiner Text

Font-Pfade:
```
/Users/jbc/eon-design-machine/assets/fonts/EONBrixHead-*.woff2
/Users/jbc/eon-design-machine/00_Brand-Assets/fonts/EONBrixSans-*.otf
```

## Struktur

### Layout (1920x1080)
- **Links**: Kartenbereich mit rotem Gradient-Hintergrund
- **Rechts**: Weisse Legende (380px breit)

### Karten-Elemente
1. **Gebaeude** (`.building`) - Weisse Flaechen mit Schatten
2. **Station-Badges** (`.badge`) - S1-S4 mit Beschreibung
3. **Bereiche** (`.area`) - Nummerierte Zonen (Buehne, Lounge, etc.)
4. **Amenities** (`.amenity`) - WC, Catering, Parkplatz
5. **Eingang** (`.entrance`) - Roter Pfeil mit Label

### Legende
- Titel + Untertitel
- Programm-Sektion (1-4)
- Stationen-Sektion (S1-S4)
- Services-Sektion (Check-In, Parkplatz)
- Footer mit E.ON Logo + Datum

## Anpassungen

### Positionen aendern
Im HTML die `style="top: XXpx; left: XXpx;"` Attribute anpassen.

Oder den `lageplan-editor.html` verwenden:
1. Editor im Browser oeffnen
2. Elemente per Drag & Drop verschieben
3. "Export Positionen" klicken
4. Positionen in finale HTML uebertragen

### Rahmen um Kartenbereich
```css
.map-canvas::before {
  content: '';
  position: absolute;
  top: 20px;
  left: 20px;
  right: 20px;
  bottom: 100px;
  border: 2px solid rgba(255,255,255,0.3);
  border-radius: 20px;
}
```

### Skalierung des Gebaeudeplans
```css
.floor {
  transform: scale(1.15);
  transform-origin: center center;
}
```

## Logos

- **eXPEDITION Logo**: Inline SVG (weiss, unten links)
- **E.ON Logo**: Inline SVG (rot, in Legende unten rechts)

Quellen:
```
/Users/jbc/eon-design-machine/assets/logos/expedition-logo-white.svg
/Users/jbc/eon-design-machine/00_Brand-Assets/logos/eon-logo.svg
```
