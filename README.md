# E.ON Design Machine

**A deterministic design system compiler that guarantees pixel-perfect, brand-compliant outputs.**

> Design rules are enforced by code, not interpretation.
> The system is impossible to use off-brand.

## Architecture

```
eon-design-machine/
├── tokens/                 # Design tokens (single source of truth)
│   ├── colors.json         # Color palette with usage constraints
│   ├── typography.json     # Type scale with rules
│   └── spacing.json        # Spacing scale and grid definitions
│
├── components/             # Component rule definitions
│   ├── headline.json       # Headline variants and constraints
│   ├── body-text.json      # Body text rules
│   ├── kpi-block.json      # KPI display rules
│   ├── image-container.json# Image requirements
│   ├── logo.json           # Logo usage rules
│   └── footer.json         # Footer component
│
├── templates/              # Immutable template definitions
│   └── presentation/
│       ├── title-slide.json
│       ├── two-column.json
│       ├── full-image.json
│       ├── kpi-dashboard.json
│       └── section-divider.json
│
├── validators/             # Validation layer
│   ├── token-validator.js
│   ├── component-validator.js
│   └── template-validator.js
│
├── lib/
│   └── compiler.js         # Output compiler
│
├── inputs/                 # Structured input files (YAML/JSON)
│   └── example-presentation.yaml
│
├── outputs/                # Generated outputs
│
└── index.js                # Main CLI entry point
```

## Installation

```bash
git clone https://github.com/jonas-consulting/eon-design-machine.git
cd eon-design-machine
npm install
```

### Brand Assets (Required)

Die Brand-Assets (Fonts, Logos, Fotos) sind zu groß für Git (21GB) und werden separat bereitgestellt:

**Google Drive:** [00_Brand-Assets](https://drive.google.com/drive/folders/1EBWgMtyO4ZLQb4RZpy52UlJtV7a9S-3M)

1. Ordner herunterladen
2. In das Hauptverzeichnis kopieren als `00_Brand-Assets/`

```
eon-design-machine/
├── 00_Brand-Assets/     ← Hier einfügen
├── assets/
├── releases/
└── ...
```

## Usage

### List Available Templates

```bash
node index.js templates
```

### Validate Input

```bash
node index.js validate inputs/example-presentation.yaml
```

### Build Output

```bash
node index.js build inputs/example-presentation.yaml
```

## Input Format

Inputs must be structured YAML or JSON files. **Free-form layout instructions are forbidden.**

### Example Input

```yaml
document:
  type: presentation
  title: Quarterly Business Review
  author: E.ON Corporate Communications
  date: 2025-12-15

  slides:
    - template: title-slide
      headline: Making New Energy Work
      subline: Q4 2025 Review
      backgroundStyle: gradient

    - template: kpi-dashboard
      headline: Performance Overview
      kpis:
        - value: "€42.3M"
          label: Revenue Growth
        - value: "+15%"
          label: Customer Satisfaction

    - template: two-column
      headline: Strategic Initiatives
      left:
        headline: Digital
        bullets:
          - New customer portal
          - Mobile app launch
      right:
        headline: Sustainability
        bullets:
          - Carbon neutral by 2030
          - Renewable energy focus
```

## Design Tokens

### Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `eonRed` | #EA1B0A | Headlines, CTAs, accents |
| `eonDarkRed` | #B81702 | Gradients, hover states |
| `eonBrightRed` | #FF2511 | Gradient highlights |
| `white` | #FFFFFF | Backgrounds, text on red |
| `black` | #000000 | Body text, headlines on white |
| `warmGray600` | #737373 | Secondary text |

### Typography

| Style | Size | Usage |
|-------|------|-------|
| `display-xl` | 72px | Hero headlines |
| `display-lg` | 56px | Section headlines |
| `display-md` | 44px | Page titles |
| `headline-xl` | 36px | Content headlines |
| `body-lg` | 18px | Lead paragraphs |
| `body-md` | 16px | Body text |

### Spacing

All spacing must be multiples of 8px:
`0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 120, 160`

## Component Rules

### Headlines

- Hero: Max 40 characters, max 3 lines
- Section: Max 50 characters, max 2 lines
- No periods at end
- No all-caps (except overlines)

### Body Text

- Never use E.ON Red
- Max 75 characters per line
- Min font size: 12px

### KPIs

- Max 4 per row
- Value format: `[\d.,+\-€%GMTWhkgt\s]+`
- Label max: 50 characters

### Logo

- Min width: 80px
- Clear space: 1.5× logo height
- Never distort, rotate, or recolor

## Validation

The system validates:

1. **Token usage** - Only allowed colors, fonts, spacing
2. **Text length** - Headlines, labels within limits
3. **Component rules** - Proper variants, constraints
4. **Template schema** - Required fields, valid values

**If validation fails, the build stops with exact error messages.**

## Extending the System

### Adding a New Template

1. Create `templates/<type>/<name>.json`
2. Define canvas, layout, components, inputSchema
3. Add validation rules
4. Test with `node index.js validate`

### Adding a New Component

1. Create `components/<name>.json`
2. Define variants with allowed tokens
3. Add forbidden/required properties
4. Update `component-validator.js` if needed

### Adding a New Color

1. Edit `tokens/colors.json`
2. Add to appropriate category
3. Define usage constraints
4. Update allowed combinations

## Constraints

- ❌ No AI-generated layout decisions
- ❌ No inferred design rules
- ❌ No stylistic freedom
- ✅ Design is enforced, not suggested
- ✅ Same input = Same output (deterministic)
- ✅ 100% brand compliance

## Output Formats

Currently supported:
- HTML (for preview and PDF printing)

Planned:
- PPTX (PowerPoint)
- PDF (direct generation)

## License

Proprietary - E.ON Internal Use Only
