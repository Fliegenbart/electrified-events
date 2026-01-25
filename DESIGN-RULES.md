# E.ON Design Machine - Regeln & Erkenntnisse

## E.ON Brand Guidelines

### Farben
- **Primary Red:** #EA1B0A
- **Dark Red:** #B81702
- **Bright Red:** #FF2511
- **Magenta (für Gradienten):** #8B0A4A
- **Warm Gray 100:** #F5F5F5
- **Warm Gray 200:** #E8E8E8
- **Warm Gray 600:** #737373
- **Warm Gray 800:** #404040

### Gradienten (immer 135°)
- **Primary:** `linear-gradient(135deg, #FF2511 0%, #EA1B0A 50%, #B81702 100%)`
- **Red-Magenta:** `linear-gradient(135deg, #EA1B0A 0%, #B81702 40%, #8B0A4A 100%)`
- **Overlay:** `linear-gradient(135deg, rgba(234, 27, 10, 0.85) 0%, rgba(139, 10, 74, 0.7) 100%)`

### Typografie
- **Headlines:** EON Brix Head, **immer Italic**, nie Bold
- **Body Text:** EON Brix Sans, Regular oder Bold
- **Slab (optional):** EON Brix Slab

### Schriftgrößen (Mobile-optimiert für LinkedIn 1080x1350px)
| Element | Größe |
|---------|-------|
| Hero Headline | 72-120px |
| Section Title | 52-56px |
| Body Text | 36px |
| Item Title | 28px |
| Item Text | 24px |
| Labels/Overlines | 22-28px |
| Details | 28px |

### Logo
- Mindestabstand: 1.5× Logohöhe
- Auf Rot/Gradient: Weißes Logo
- Auf Weiß/Grau: Rotes Logo
- Mindestgröße: 36-60px je nach Format

---

## PDF-Generierung mit Puppeteer

### Probleme & Lösungen

#### QR-Codes
- **Problem:** SVG QR-Codes werden im PDF nicht korrekt gerendert
- **Lösung:** PNG Base64 verwenden statt SVG

#### Seiten-Bleed/Durchscheinen
- **Problem:** Farben von benachbarten Seiten scheinen durch
- **Lösung:**
  ```css
  .page {
    isolation: isolate;
    background-clip: padding-box;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    transform: translateZ(0);
  }
  ```
- **Zusätzlich:** Bei Seiten mit Vollbild-Fotos den Hintergrund auf neutral (#1a1a1a) setzen statt auf Rot - so kann nichts durchscheinen

#### Text-Shadow Artefakte
- **Problem:** text-shadow erzeugt dunkle Kästen im PDF
- **Lösung:** Kein text-shadow in Print-Versionen verwenden

#### Graue Ränder bei Einzelseiten-PDF
- **Problem:** Seiten füllen nicht die volle PDF-Seite
- **Lösung:** Exakte Pixel-Dimensionen setzen, separates PDF pro Seite generieren, dann mit pdf-lib mergen

#### SVG-Gradienten in PDFs
- **Problem:** SVG linearGradient wird im PDF nicht korrekt gerendert (erscheint oft weiß oder einfarbig)
- **Lösung:** SVG mit Gradienten als PNG rendern und als Base64-Bild einbetten
- **Workflow:**
  1. SVG mit Puppeteer zu PNG rendern (hohe Auflösung, 4× Scale)
  2. PNG als Base64 speichern (.b64 Datei)
  3. In Dokumenten als `<img src="data:image/png;base64,...">` einbinden
- **Generator:** `node lib/expedition-logo-png-generator.js [outputDir]`
- **Beispiel:** eXPEDITION Logo mit Gradient-X → expedition-logo-gradient-x.png

### Druckformate
- **DIN lang quer:** 210mm × 99mm
- **Mit Beschnitt:** +3mm pro Seite = 216mm × 105mm (Spread: 426mm × 105mm)
- **Wickelfalz:** 4 Seiten, 2 Spreads

---

## LinkedIn Carousel Best Practices

### Format
- **Größe:** 1080 × 1350px (Portrait, optimal für Mobile)
- **Seiten:** 5-6 Slides (nicht mehr!)
- **Format:** PDF

### Schriftgrößen für Mobile-Lesbarkeit
LinkedIn wird primär auf dem Handy konsumiert. Schriften müssen GROSS sein:

| Element | Mindestgröße |
|---------|-------------|
| Headlines | 52px+ |
| Body Text | 32px+ |
| Titles | 28px+ |
| Beschreibungen | 24px+ |
| Labels | 22px+ |
| Icons | 48-60px |

### Struktur (bewährt)
1. **Cover** - Event/Thema mit Bild + Logo
2. **Intro** - Einleitung mit Highlight-Box
3. **Highlights** - Alle Features auf EINER Seite (2×3 Grid)
4. **Details** - Datum, Ort, CTA
5. **Bild + Spruch** - Emotionales Bild mit Statement
6. **CTA** - Abschluss mit Handlungsaufforderung

### Layout-Regeln
- **Padding:** Mindestens 56-80px
- **Gaps:** 20-28px
- **Text nie zu nah am Rand** - immer genug Weißraum
- **CTA-Boxen:** URL muss auf EINER Zeile bleiben (`white-space: nowrap`)

### Für öffentliche Posts
- Keine internen Codes/Links zeigen
- Stattdessen: "Ihren Anmeldecode erhalten Sie von Ihrem E.ON Ansprechpartner"

---

## HTML E-Mail Templates

### Technische Einschränkungen
- **Keine Custom Fonts:** Email-Clients unterstützen keine @font-face
- **Lösung für Headlines:** Mit Puppeteer als Bild rendern (email-hero-generator.js)
- **Fallback-Fonts:** Arial für Body, Georgia für Italic-Akzente

### Hero-Header
- Als vorgerendertes PNG mit korrekter Brix Head Italic Typografie
- Generiert via `node lib/email-hero-generator.js [outputDir]`
- Größe: 600×280px, 2× deviceScaleFactor für Retina
- Speicherung als .b64 und .png

### Typografie in Emails
| Element | Font | Größe | Farbe |
|---------|------|-------|-------|
| Anrede | Arial | 16px | #404040 (gray800) |
| Fließtext | Arial | 16px | #404040 (gray800) |
| Section Headers | Arial Bold | 18px | #EA1B0A (red) |
| Highlight Titel | Arial Bold | 14px | #EA1B0A (red) |
| Highlight Text | Arial | 13px | #737373 (gray600) |
| Footer | Arial | 11px | #737373 (gray600) |

### Wichtige Regeln
- **Keine Bullets/Icons:** Nicht E.ON-konform, stattdessen fette rote Titel verwenden
- **Einheitliche Textfarbe:** Anrede und Fließtext gleiche Farbe (#404040)
- **Zeitangaben:** Kein Leerzeichen um Bis-Strich: `13:00–21:00 Uhr` (nicht `13:00 – 21:00`)
- **"it's on us":** In Georgia Italic als Akzent

### Email-Struktur
1. Hero-Header (vorgerendertes Bild)
2. Roter Accent-Strip mit Datum/Ort
3. Persönliche Anrede
4. Intro-Text
5. Highlights-Box (grauer Hintergrund, roter Rand links)
6. Closing-Text
7. CTA-Button (Gradient)
8. Anmeldecode
9. Signatur
10. Footer mit Logo

### Mail-Merge Platzhalter
```
{{Anrede}}          - z.B. "Sehr geehrter Herr"
{{Vorname}}         - Vorname des Empfängers
{{Nachname}}        - Nachname des Empfängers
{{Firma}}           - Firmenname
{{Anmeldecode}}     - Persönlicher Anmeldecode
{{Absender_Name}}   - Name des Vertrieblers
{{Absender_Position}} - Position/Abteilung
{{Absender_Telefon}} - Telefonnummer
{{Absender_Email}}  - E-Mail-Adresse
```

### Highlights in event-data.json
```json
"highlights": [
  { "title": "eXPEDITION Touren", "text": "Geführte Rundgänge durch Europas größtes TestingLab mit Live-Demonstrationen." },
  { "title": "Workshops", "text": "Praxisorientierte Sessions zu aktuellen Herausforderungen in Energie und Mobilität." },
  { "title": "Bühnenprogramm", "text": "Keynotes und Panels mit Branchenexperten und Innovationsführern." },
  { "title": "Networking", "text": "Vernetzen Sie sich mit Gleichgesinnten und knüpfen Sie wertvolle Kontakte." },
  { "title": "Expertenberatung", "text": "Individuelle Gespräche mit unseren Spezialisten zu Ihren Anforderungen." },
  { "title": "Live erleben", "text": "Testen Sie neueste Ladetechnologien und Energielösungen im Praxiseinsatz." }
]
```

### Generierung
```bash
# 1. Hero-Bilder generieren
node lib/email-hero-generator.js releases/v1-expedition-2026

# 2. Email-Templates generieren
node lib/email-template-generator.js releases/v1-expedition-2026
```

### Output-Dateien
- `email-einladung.html` - Template mit Platzhaltern
- `email-einladung.txt` - Plain-Text Version
- `email-einladung-beispiel.html` - Beispiel mit Musterdaten
- `email-hero.png` / `.b64` - Hero-Header Bild

---

## A4 Geschäftsbrief (DIN 5008)

### Layout
- **Format:** DIN A4 (210mm × 297mm)
- **Ränder:** Links 25mm, Rechts 20mm, Oben 27mm
- **Absenderzeile:** 7pt, grau (#737373)
- **Adressfeld:** 10pt, min-height 27mm

### Wichtige Regeln
- **Keine Trennlinien:** E.ON nutzt Weißraum statt Linien zur Trennung
- **Kein border-bottom** bei Absenderzeile, Event-Box, Footer
- **Event-Box:** Roter Rand links (2pt), grauer Hintergrund

---

## Allgemeine Regeln

### CSS für Print
```css
* {
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}

@page {
  margin: 0;
}
```

### Bilder
- Immer als Base64 einbetten für PDF-Generierung
- JPEG für Fotos, PNG für Grafiken mit Transparenz
- Overlay-Gradienten für Text-Lesbarkeit auf Bildern

### Icons
- E.ON Pictograms verwenden
- SVG-Format
- Einheitliche Größe pro Kontext (48-60px)

### Abstände (4-Unit-System)
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

---

## Checkliste vor Finalisierung

### PDF/Print
- [ ] Alle Schriften eingebettet?
- [ ] QR-Codes als PNG (nicht SVG)?
- [ ] SVG mit Gradienten als PNG gerendert?
- [ ] Keine text-shadow im PDF?
- [ ] Isolation/z-index für Seiten-Trennung?
- [ ] Mobile-Lesbarkeit geprüft (Schriftgrößen)?
- [ ] E.ON Logo korrekt platziert (Clearspace)?
- [ ] Gradienten immer 135°?
- [ ] Headlines in Brix Head Italic?
- [ ] Für öffentliche Posts: Keine internen Infos?

### HTML Emails
- [ ] Hero-Header als Bild mit korrekter Typografie?
- [ ] Keine Custom Fonts im HTML (nur Arial/Georgia)?
- [ ] Keine Bullets/Icons (fette rote Titel stattdessen)?
- [ ] Einheitliche Textfarben (Anrede = Fließtext)?
- [ ] Zeitformat ohne Leerzeichen um Bis-Strich?
- [ ] Mail-Merge Platzhalter korrekt?
- [ ] Plain-Text Version generiert?

### A4 Geschäftsbrief
- [ ] DIN 5008 Maße eingehalten?
- [ ] Keine Trennlinien (Weißraum stattdessen)?
- [ ] Event-Box mit rotem Rand links?
