# E.ON Screen Design Learnings

> Erkenntnisse aus der Entwicklung der TestingLab Screens (eXPEDITION 2026)

---

## 1. Hero-Image Layout

### Bildgröße & Position
```css
.hero-image {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 55%;        /* Optimale Höhe für 9:16 Screens */
  z-index: 1;
}
```

### Gradient-Overlay (Lesbarkeit)
```css
.hero-image-overlay {
  background: linear-gradient(
    180deg,
    rgba(255,255,255,0) 0%,      /* Oben: Bild voll sichtbar */
    rgba(255,255,255,0) 45%,      /* Bis 45%: transparent */
    rgba(255,255,255,0.7) 70%,    /* Sanfter Übergang */
    var(--eon-white) 100%         /* Unten: Weiß für Text */
  );
}
```

**Wichtig:** Oben weniger Overlay = Bild besser sichtbar. Overlay erst ab ~45% beginnen.

---

## 2. Content-Positionierung

### Padding-Top Werte
| Screen-Typ | padding-top | Beschreibung |
|------------|-------------|--------------|
| Inhalt-Screens (S1-B etc.) | 20% | Badge + Headline auf Bild |
| Workshop-Screens | 28% | Mit Workshop-Info-Box |
| Zahlen & Fakten | 32% | Mehr Bildanteil |
| Stage/Speaker | 38% | Portrait-fokussiert |

```css
.screen-content {
  padding-top: calc(var(--screen-height) * 0.20);
  position: relative;
  z-index: 10;  /* Über dem Bild */
}
```

---

## 3. Typography auf Bildern

### Headline mit Schatten
```css
.headline-on-image {
  text-shadow:
    0 2px 20px rgba(255,255,255,0.9),
    0 4px 40px rgba(255,255,255,0.6);
}
```

### Schriftgrößen (9:16 Screens, 1080x1920px)
| Element | Größe |
|---------|-------|
| headline-xl | 120px |
| headline-lg | 96px |
| headline-md | 80px |
| headline-sm | 56px |
| body-text | 36px |
| overline | 28px |

---

## 4. Eye-Catchers / Info-Boxen

### Workshop-Info-Box (markenkonform)
```css
.workshop-info {
  position: absolute;
  top: var(--space-12);      /* 96px */
  right: var(--space-12);
  background: rgba(255, 255, 255, 0.95);
  padding: var(--space-3) var(--space-4);
  border-radius: 8px;
  text-align: right;
  z-index: 15;
}
```

**Brand-konform:** Gerundete Ecken, halbtransparenter Hintergrund, 4-Unit Spacing

---

## 5. Content-Prinzipien

### Kurze Messages (Brand Guideline)
- **Fließtext:** Max. 2-3 Sätze
- **Insight-Box:** Entfernen oder in Fließtext integrieren
- **Breathing Room:** Große Abstände (space-6, space-10)

### Vorher → Nachher
```html
<!-- VORHER: Zu viel Text -->
<p>Absatz 1 mit viel Text...</p>
<p>Absatz 2 mit noch mehr Text...</p>
<div class="insight-box">Noch mehr Text...</div>

<!-- NACHHER: Kurz & prägnant -->
<p>Ein kurzer Absatz mit der Kernaussage.</p>
```

---

## 6. Spacing (4-Unit System)

```css
:root {
  --space-1: 8px;
  --space-2: 16px;
  --space-3: 24px;
  --space-4: 32px;
  --space-5: 40px;
  --space-6: 48px;
  --space-8: 64px;
  --space-10: 80px;
  --space-12: 96px;
}
```

### Empfohlene Abstände
| Element | Abstand danach |
|---------|----------------|
| Headline | space-6 (48px) |
| Body-Text | space-10 (80px) |
| Overline | space-6 (48px) |
| Feature-List | space-10 (80px) |

---

## 7. Bild-Auswahl

### Passende Bilder pro Thema
| Thema | Empfohlene Bilder |
|-------|-------------------|
| Ladeinfrastruktur | Flottenmanager mit Smartphone, Wallbox |
| Digitale Services | Business-Meeting, App-Nutzung |
| Schwerlast/Logistik | TestingLab Truck-Fotos (TL-1234, TL-1273) |
| Energie-Ökosystem | Techniker auf Dach, Netzinfrastruktur |
| Netzanschluss | EON_02_NETWORK (Techniker + Strommasten) |

### TestingLab Fotos (verfügbar)
- `04072023-TL-1203` - Ladeanschluss Detail
- `04072023-TL-1234` - E.ON Drive + Volvo Truck (Totale)
- `04072023-TL-1273` - Volvo Truck Seitenansicht
- `04072023-TL-1280` - Charger Close-up
- `04072023-TL-1512` - Charger mit Display
- `04072023-TL-1548` - Panorama Depot

---

## 8. Z-Index Hierarchie

```
z-index: 1   → Hero-Image (Hintergrund)
z-index: 2   → Hero-Image-Overlay (Gradient)
z-index: 10  → Screen-Content (Text, Badges)
z-index: 15  → Info-Boxen (Workshop-Info)
```

---

## 9. Don'ts

- **Kein Text auf Bild ohne Overlay** → Immer Gradient verwenden
- **Keine langen Texte** → Max 2-3 Sätze
- **Kein padding-top < 15%** → Text wird vom Bild überdeckt
- **Keine weißen Elemente auf hellem Bild** → Info-Box verwenden
- **Gradient nicht auf Gesichtern** → Brand Guideline beachten
- **KEIN Purple-Gradient auf Schwarz** → Purple nur als Akzent auf Rot verwenden, nie auf schwarzem Hintergrund
- **KEINE Emojis** → Immer E.ON Icons/Pictogramme verwenden (assets/icons/)

---

## 10. Optimale Screen-Struktur

```html
<div class="screen screen--white">
  <div class="screen-inner">

    <!-- 1. Hintergrundbild -->
    <div class="hero-image" style="background-image: url('...')">
      <div class="hero-image-overlay"></div>
    </div>

    <!-- 2. Content (über dem Bild) -->
    <div class="screen-content" style="padding-top: calc(var(--screen-height) * 0.20);">

      <!-- Header mit Badge -->
      <div class="screen-header">
        <div class="station-badge">S1</div>
      </div>

      <!-- Body mit kurzem Text -->
      <div class="screen-body">
        <h2 class="headline headline-md headline-on-image">Kurze Headline</h2>
        <p class="body-text">Ein kurzer Absatz.</p>

        <p class="overline">Was Sie hier erleben</p>
        <ul class="feature-list">
          <li>Punkt 1</li>
          <li>Punkt 2</li>
        </ul>
      </div>

      <!-- Footer mit Logo -->
      <div class="screen-footer">
        <img src="expedition-logo.png" class="expedition-logo">
      </div>

    </div>
  </div>
</div>
```

---

## 11. Teaser-Slides (16:9 Präsentationen)

### Zwei-Spalten-Layout
```css
/* Linke Spalte: Gradient mit Event-Info */
.left-column {
  width: 560px;  /* ~29% von 1920px */
  background:
    linear-gradient(to top right, var(--eon-purple) 0%, transparent 30%),
    linear-gradient(to top right, var(--eon-red) 0%, var(--eon-red) 100%);
}

/* Rechte Spalte: Weißer Content-Bereich */
.right-content {
  left: 560px;
  padding: 64px;
}
```

### Headline mit Akzent
```css
/* Erste Zeile größer und in E.ON Rot */
.headline .highlight {
  font-size: 64px;
  color: var(--eon-red);
}

/* Zweite Zeile kleiner und schwarz */
.headline {
  font-size: 56px;
  color: var(--eon-black);
}
```

**Beispiel:** "Erleben Sie die Zukunft" (rot, 64px) + "der Energie & Mobilität" (schwarz, 56px)

### Image Cards (4er Grid)
```css
.highlights-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.highlight-card {
  border-radius: 12px;
  overflow: hidden;
}

/* Gradient-Overlay für Lesbarkeit */
.highlight-overlay {
  background: linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.7) 100%);
}

.highlight-label {
  font-size: 22px;
  font-weight: 700;
  text-shadow: 0 2px 8px rgba(0,0,0,0.3);
}
```

### QR-Code Platzierung
- **Position:** Über dem Datum (in linker Spalte)
- **Größe:** 280px × 280px (gut scannbar)
- **Hintergrund:** Weiß mit 16px Padding, 12px border-radius
- **Abstand zum Datum:** 48px margin-bottom

### CTA-Button (auf Gradient)
```css
.cta-button {
  background: var(--eon-white);
  color: var(--eon-red);
  padding: 16px 32px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 700;
}
```

### Logo-Größen
| Element | Größe |
|---------|-------|
| Expedition Logo (links) | height: 80px |
| E.ON Logo (rechts oben) | height: 40px |

### PNG-Export (Puppeteer)
```javascript
await page.setViewport({
  width: 1920,
  height: 1080,
  deviceScaleFactor: 2  // Retina-Qualität
});
await page.screenshot({
  path: 'output.png',
  type: 'png',
  fullPage: false
});
```

**Ausgabe:** 3840×2160px PNG (2x Auflösung für scharfe Darstellung)

---

## 12. "It's on us" - Korrekte Verwendung

**WICHTIG:** "It's on us" ist KEINE Formulierung für "kostenlos" oder "wir zahlen".

"It's on us" ist die Playmaker-Kommunikationsplattform von E.ON und bedeutet:
> "Wir übernehmen Verantwortung für die Energiewende"

### Richtig
- "Teilnahme kostenfrei"
- "Kostenfreie Anmeldung"
- "Ohne Teilnahmegebühr"

### Falsch
- "It's on us" für kostenlose Events
- "Geht auf uns"
- Jegliche Übersetzung von "It's on us" als "kostenlos"

---

## 13. Foto-Auswahl (Expedition 2025)

### Verfügbare Kategorien
| Ordner | Inhalt |
|--------|--------|
| `stationen-*.jpg` | Technik-Demos, Fahrzeuge, Ladestationen |
| `keynotes-*.jpg` | Bühnenbilder, Sprecher |
| `networking-*.jpg` | Business-Personen, Gespräche |

### Best Practices
- **Business-Kontext:** Personen sollten zur Zielgruppe passen (keine zu jungen Personen für B2B)
- **Bildausschnitt:** Bei Gruppen darauf achten, dass Hauptpersonen nicht abgeschnitten werden
- **Optimierung:** Bilder auf 800px Breite für Web-Performance

---

## 14. Dokumente/Broschüren: Separate Bildseiten statt Overlays

**WICHTIG:** Bei mehrseitigen Dokumenten (PDFs, Broschüren) sind separate Bildseiten oft besser als Bild-mit-Text-Overlay.

### Warum separate Bildseiten?
- **Bessere Lesbarkeit:** Text auf weißem Hintergrund ist immer lesbar
- **Stärkerer visueller Impact:** Vollflächige Bilder wirken professioneller
- **Einfachere Produktion:** Keine komplexen Gradient-Overlays nötig
- **Flexibler:** Bilder und Text können unabhängig angepasst werden

### Struktur für Broschüren
```
Seite 1: Cover (Bild + Red-Gradient, Brand-konform)
Seite 2: Bildseite mit Zitat
Seite 3: Textseite (sauber, weiß)
Seite 4: Bildseite mit Zitat
Seite 5: Textseite (sauber, weiß)
...
Letzte Seite: Kontakt (Bild + Red-Gradient)
```

### CSS für Bildseiten
```css
.page-image {
  position: relative;
}

.page-image-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
}

.page-image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%);
}

.page-image-content {
  position: relative;
  z-index: 10;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 48px;
  color: var(--eon-white);
}

.page-image-quote {
  font-family: 'EON Head', Georgia, serif;
  font-size: 36px;
  line-height: 1.2;
  max-width: 70%;
  margin-bottom: 16px;
}

.page-image-source {
  font-size: 14px;
  opacity: 0.7;
}
```

### Zitate für Bildseiten
- Kurz und prägnant (max. 2 Zeilen)
- Zielgruppenrelevant formulieren
- Optional: Quellenangabe oder Kontext darunter

**Beispiele:**
- „Hier treffen sich die Entscheider, die die Elektrifizierung vorantreiben."
- „Der direkte Draht zu Flottenmanagern und Logistik-Entscheidern."

### Wann Overlay verwenden?
- **Cover-Seiten:** Immer mit E.ON Red/Purple Gradient
- **Kontakt-Seiten:** Mit Red/Purple Gradient für Brand-Konsistenz
- **Hero-Bereiche in Screens:** Wenn Text direkt auf Bild muss

### Wann KEINE Overlays?
- **Content-Seiten:** Immer sauberer weißer Hintergrund
- **Daten/Fakten-Seiten:** Lesbarkeit hat Priorität
- **Detaillierte Informationen:** Text niemals auf Bild

---

*Erstellt: Januar 2026 | Projekt: eXPEDITION 2026 TestingLab Screens + Teaser Slides*
