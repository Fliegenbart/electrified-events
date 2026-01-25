/**
 * E.ON Design Machine - Component Validator
 *
 * Validates component usage against defined rules.
 * Ensures all components comply with brand constraints.
 */

const fs = require('fs');
const path = require('path');

class ComponentValidator {
  constructor(componentsDir, tokenValidator) {
    this.componentsDir = componentsDir;
    this.tokenValidator = tokenValidator;
    this.components = {};
    this.errors = [];
    this.warnings = [];
    this.loadComponents();
  }

  loadComponents() {
    const files = fs.readdirSync(this.componentsDir)
      .filter(f => f.endsWith('.json'));

    for (const file of files) {
      const filePath = path.join(this.componentsDir, file);
      const component = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      this.components[component.component] = component;
    }
  }

  /**
   * Validate a component instance against its definition
   */
  validateComponent(componentName, variant, data, context = '') {
    const componentDef = this.components[componentName];

    if (!componentDef) {
      this.errors.push({
        type: 'UNKNOWN_COMPONENT',
        message: `Component "${componentName}" is not defined in the design system`,
        context
      });
      return { valid: false };
    }

    const variantDef = componentDef.variants?.[variant];

    if (!variantDef) {
      this.errors.push({
        type: 'UNKNOWN_VARIANT',
        message: `Variant "${variant}" is not defined for component "${componentName}"`,
        context,
        allowedVariants: Object.keys(componentDef.variants || {})
      });
      return { valid: false };
    }

    // Validate specific component types
    switch (componentName) {
      case 'headline':
        return this.validateHeadline(variantDef, data, context);
      case 'body-text':
        return this.validateBodyText(variantDef, data, context);
      case 'kpi-block':
        return this.validateKpiBlock(variantDef, data, context);
      case 'image-container':
        return this.validateImageContainer(variantDef, data, context);
      case 'logo':
        return this.validateLogo(variantDef, data, context);
      case 'footer':
        return this.validateFooter(variantDef, data, context);
      default:
        return { valid: true };
    }
  }

  validateHeadline(variantDef, data, context) {
    let valid = true;

    // Check max characters
    if (variantDef.maxCharacters && data.content) {
      if (data.content.length > variantDef.maxCharacters) {
        this.errors.push({
          type: 'HEADLINE_TOO_LONG',
          message: `Headline exceeds ${variantDef.maxCharacters} characters (current: ${data.content.length})`,
          context,
          content: data.content.substring(0, 50) + '...'
        });
        valid = false;
      }
    }

    // Check max lines
    if (variantDef.maxLines && data.content) {
      const estimatedLines = Math.ceil(data.content.length / 40); // Rough estimate
      if (estimatedLines > variantDef.maxLines) {
        this.warnings.push({
          type: 'HEADLINE_LINES_WARNING',
          message: `Headline may exceed ${variantDef.maxLines} lines`,
          context
        });
      }
    }

    // Check color
    if (data.color && variantDef.allowedColors) {
      if (!variantDef.allowedColors.includes(data.color)) {
        this.errors.push({
          type: 'HEADLINE_COLOR_VIOLATION',
          message: `Color "${data.color}" not allowed for this headline variant`,
          context,
          allowedColors: variantDef.allowedColors
        });
        valid = false;
      }
    }

    // Check for forbidden patterns
    if (data.content) {
      // No periods at end
      if (data.content.trim().endsWith('.')) {
        this.warnings.push({
          type: 'HEADLINE_PERIOD',
          message: 'Headlines should not end with a period',
          context
        });
      }
    }

    return { valid };
  }

  validateBodyText(variantDef, data, context) {
    let valid = true;

    // Check color (body text cannot be red)
    if (data.color === 'eonRed') {
      this.errors.push({
        type: 'BODY_TEXT_COLOR_VIOLATION',
        message: 'Body text cannot use E.ON Red (reserved for headlines)',
        context
      });
      valid = false;
    }

    // Check line length for readability
    if (data.content && variantDef.maxCharactersPerLine) {
      const lines = data.content.split('\n');
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].length > variantDef.maxCharactersPerLine) {
          this.warnings.push({
            type: 'LINE_LENGTH_WARNING',
            message: `Line ${i + 1} exceeds recommended ${variantDef.maxCharactersPerLine} characters`,
            context
          });
        }
      }
    }

    return { valid };
  }

  validateKpiBlock(variantDef, data, context) {
    let valid = true;

    // Validate number format
    if (data.value) {
      const numberPattern = /^[\d\.,\+\-€%GMTWhkgt\s]+$/;
      if (!numberPattern.test(data.value)) {
        this.errors.push({
          type: 'KPI_FORMAT_VIOLATION',
          message: `KPI value "${data.value}" contains invalid characters`,
          context
        });
        valid = false;
      }

      // Check max digits
      const digits = data.value.replace(/[^\d]/g, '').length;
      if (variantDef.maxDigits && digits > variantDef.maxDigits) {
        this.errors.push({
          type: 'KPI_DIGITS_VIOLATION',
          message: `KPI value has ${digits} digits (max: ${variantDef.maxDigits})`,
          context
        });
        valid = false;
      }
    }

    // Check label length
    if (data.label && data.label.length > 50) {
      this.errors.push({
        type: 'KPI_LABEL_TOO_LONG',
        message: `KPI label exceeds 50 characters`,
        context
      });
      valid = false;
    }

    return { valid };
  }

  validateImageContainer(variantDef, data, context) {
    let valid = true;

    // Check aspect ratio
    if (data.aspectRatio && variantDef.aspectRatios) {
      if (!variantDef.aspectRatios.includes(data.aspectRatio)) {
        this.errors.push({
          type: 'IMAGE_ASPECT_RATIO_VIOLATION',
          message: `Aspect ratio "${data.aspectRatio}" not allowed for this variant`,
          context,
          allowedRatios: variantDef.aspectRatios
        });
        valid = false;
      }
    }

    // Check dimensions
    if (data.width) {
      if (variantDef.minWidth && data.width < variantDef.minWidth) {
        this.errors.push({
          type: 'IMAGE_TOO_SMALL',
          message: `Image width ${data.width}px below minimum ${variantDef.minWidth}px`,
          context
        });
        valid = false;
      }
      if (variantDef.maxWidth && data.width > variantDef.maxWidth) {
        this.errors.push({
          type: 'IMAGE_TOO_LARGE',
          message: `Image width ${data.width}px exceeds maximum ${variantDef.maxWidth}px`,
          context
        });
        valid = false;
      }
    }

    return { valid };
  }

  validateLogo(variantDef, data, context) {
    let valid = true;

    // Check minimum size
    if (data.width && data.width < 80) {
      this.errors.push({
        type: 'LOGO_TOO_SMALL',
        message: `Logo width ${data.width}px below minimum 80px`,
        context
      });
      valid = false;
    }

    // Check aspect ratio lock
    if (data.width && data.height) {
      const ratio = data.width / data.height;
      const expectedRatio = 2.5;
      if (Math.abs(ratio - expectedRatio) > 0.1) {
        this.errors.push({
          type: 'LOGO_DISTORTED',
          message: 'Logo aspect ratio has been modified. This is forbidden.',
          context
        });
        valid = false;
      }
    }

    return { valid };
  }

  validateFooter(variantDef, data, context) {
    // Footer validation is relatively simple
    return { valid: true };
  }

  /**
   * Get validation report
   */
  getReport() {
    return {
      valid: this.errors.length === 0,
      errorCount: this.errors.length,
      warningCount: this.warnings.length,
      errors: this.errors,
      warnings: this.warnings
    };
  }

  reset() {
    this.errors = [];
    this.warnings = [];
  }
}

module.exports = ComponentValidator;
