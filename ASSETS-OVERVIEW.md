# E.ON Brand Assets Übersicht

> Systematische Ordnerstruktur für alle E.ON Projekte

---

## Ordnerstruktur

```
00_Brand-Assets/
├── logos/
│   ├── eon-logo-white.svg
│   ├── eon-logo-red.svg
│   ├── eon-logo-black.svg
│   ├── expedition-logo-white.png
│   ├── expedition-logo-dark.png
│   └── expedition-logo-gradient-x.png
│
├── icons/
│   ├── product/          (165 SVG Icons)
│   │   └── Charging, Energy, Mobility, etc.
│   └── ui/               (254 SVG Icons)
│       └── Social Media, Interface, Navigation
│
├── illustrations/
│   ├── e-mobility/       (37 SVG)
│   ├── digitalization/   (9 SVG)
│   ├── engineer-solar/   (13 SVG)
│   ├── office/           (10 SVG)
│   └── renewable-energy/ (8 SVG)
│
├── photography/
│   ├── testinglab/       (9 Fotos - TestingLab Essen)
│   ├── e-mobility/       (18 Fotos - Ladestationen, E-Autos)
│   ├── products/         (9 Fotos - Wallbox, Heating, Solar)
│   ├── nature/           (15 Fotos - Alpen, Loreley, Ostsee)
│   └── stock/            (244 Fotos - Getty, eyeem, E.ON)
│
├── video/                (10 Videos MOV/MP4)
│
├── high-res/
│   ├── e-mobility/       (19 TIFF Sideshots)
│   ├── network/          (8 TIFF Sideshots)
│   ├── heating/          (8 TIFF Sideshots)
│   └── key-visuals/      (48 TIFF Key Visuals)
│
└── fonts/
    ├── EONScreen-Head.woff2
    ├── EONBrixSans-Regular.woff2
    ├── EONBrixSans-Medium.woff2
    └── EONBrixSans-Bold.woff2
```

---

## Wichtige Fotos nach Kategorie

### TestingLab (Schwerlast-Laden)
| Datei | Motiv | Verwendung |
|-------|-------|------------|
| `04072023-TL-1203` | Ladeanschluss Detail | Workshop 4 |
| `04072023-TL-1234` | E.ON Drive + Volvo Truck | Station 3 |
| `04072023-TL-1273` | Volvo Truck Seite | Workshop 1 |
| `04072023-TL-1280` | Charger Close-up | Produkt-Detail |
| `04072023-TL-1512` | Charger mit Display | Station 3 Produkte |
| `04072023-TL-1548` | Panorama Depot | Workshop 2, Zahlen |

### E-Mobility Business
| Datei | Motiv | Verwendung |
|-------|-------|------------|
| `EON_Emobility_Business_84I4410` | Business mit Smartphone | Station 2 |
| `emobility2018-carpark-fleet-man-2516` | Flottenmanager | Station 1 |
| `emobility2018-garage-products-solo-2218` | E.ON Wallbox | Station 2 Produkte |

### Infrastruktur & Energie
| Datei | Motiv | Verwendung |
|-------|-------|------------|
| `EON_02_NETWORK_WF06` | Techniker + Strommasten | Workshop 3, S4 Produkte |
| `EON_03a_EIS_Tony_Maria_09` | Techniker auf Dach | Station 4 |
| `EON-SMART-MONITOR-CLOSE-UP-092` | Smart Display | Station 1 Produkte |

### Portraits
| Datei | Motiv | Verwendung |
|-------|-------|------------|
| `Portrait Andreas_ (48)` | E.ON Mitarbeiter mit Tasse | Speaker Placeholder |
| `Portrait Anastasia_ (43)` | Mitarbeiterin | Alternative |
| `Portrait Minh_ (71)` | Mitarbeiter | Alternative |

---

## Bildgrößen für Web

### Optimierung mit sips (macOS)
```bash
# Für Screen-Hintergründe (max 1200px)
sips -Z 1200 "original.jpg" --out "output_web.jpg"

# Für Thumbnails (max 400px)
sips -Z 400 "original.jpg" --out "output_thumb.jpg"
```

### Empfohlene Größen
| Verwendung | Max. Breite | Format |
|------------|-------------|--------|
| Hero-Image | 1200px | JPG |
| Produkt-Bild | 800px | JPG |
| Thumbnail | 400px | JPG |
| Icon | Original | SVG |

---

## Pfade in HTML

### Relative Pfade (von releases/v1-expedition-2026/...)
```html
<!-- Von testinglab-screens/ -->
<img src="../../00_Brand-Assets/logos/eon-logo-red.svg">

<!-- Von 07_Vor-Ort-Materialien/ -->
<img src="../00_Brand-Assets/logos/eon-logo-red.svg">
```

### Lokale optimierte Bilder
```html
<!-- Im gleichen Ordner unter /images/ -->
<div style="background-image: url('images/photo_web.jpg')">
```

---

## Asset-Quellen

| Quelle | Typ | Lizenz |
|--------|-----|--------|
| E.ON Brand Portal | Logos, Icons | Intern |
| E.ON Shootings | Fotos | Intern |
| Getty Images | Stock-Fotos | Lizenziert |
| eyeem | Stock-Fotos | Lizenziert |

---

*Gesamt: ~21 GB Brand Assets*
