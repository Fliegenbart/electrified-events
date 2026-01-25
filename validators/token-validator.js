/**
 * E.ON Design Machine - Token Validator
 *
 * Validates that all values used in inputs comply with defined tokens.
 * STRICT MODE: Any violation results in build failure.
 */

const fs = require('fs');
const path = require('path');

class TokenValidator {
  constructor(tokensDir) {
    this.tokensDir = tokensDir;
    this.tokens = {};
    this.errors = [];
    this.warnings = [];
    this.loadTokens();
  }

  loadTokens() {
    const tokenFiles = ['colors.json', 'typography.json', 'spacing.json'];

    for (const file of tokenFiles) {
      const filePath = path.join(this.tokensDir, file);
      if (fs.existsSync(filePath)) {
        const tokenName = file.replace('.json', '');
        this.tokens[tokenName] = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      }
    }
  }

  /**
   * Validate a color value against allowed tokens
   */
  validateColor(value, context = '') {
    const colors = this.tokens.colors?.colors || {};
    const allowedColors = [];

    // Flatten all color values
    for (const category of Object.values(colors)) {
      if (typeof category === 'object' && !Array.isArray(category)) {
        for (const [name, colorDef] of Object.entries(category)) {
          if (colorDef.hex) {
            allowedColors.push({ name, hex: colorDef.hex.toUpperCase() });
          }
        }
      }
    }

    // Check if value is a token name
    const tokenMatch = allowedColors.find(c => c.name === value);
    if (tokenMatch) {
      return { valid: true, resolvedValue: tokenMatch.hex };
    }

    // Check if value is a hex color that matches a token
    const hexMatch = allowedColors.find(c => c.hex === value?.toUpperCase());
    if (hexMatch) {
      return { valid: true, resolvedValue: value };
    }

    this.errors.push({
      type: 'COLOR_VIOLATION',
      message: `Color "${value}" is not a valid E.ON brand color`,
      context,
      allowedValues: allowedColors.map(c => c.name)
    });

    return { valid: false };
  }

  /**
   * Validate typography values
   */
  validateTypography(style, context = '') {
    const typeScale = this.tokens.typography?.typeScale || {};

    if (!typeScale[style]) {
      this.errors.push({
        type: 'TYPOGRAPHY_VIOLATION',
        message: `Type style "${style}" is not defined in the design system`,
        context,
        allowedValues: Object.keys(typeScale)
      });
      return { valid: false };
    }

    return { valid: true, resolvedValue: typeScale[style] };
  }

  /**
   * Validate spacing values
   */
  validateSpacing(value, context = '') {
    const allowedValues = this.tokens.spacing?.constraints?.allowedValues || [];
    const numValue = parseInt(value, 10);

    if (!allowedValues.includes(numValue)) {
      this.errors.push({
        type: 'SPACING_VIOLATION',
        message: `Spacing value "${value}" is not allowed. Must be multiple of 8px.`,
        context,
        allowedValues
      });
      return { valid: false };
    }

    return { valid: true, resolvedValue: numValue };
  }

  /**
   * Validate text length against component constraints
   */
  validateTextLength(text, maxLength, context = '') {
    if (text && text.length > maxLength) {
      this.errors.push({
        type: 'TEXT_LENGTH_VIOLATION',
        message: `Text exceeds maximum length of ${maxLength} characters (current: ${text.length})`,
        context,
        value: text.substring(0, 50) + '...'
      });
      return { valid: false };
    }
    return { valid: true };
  }

  /**
   * Validate color combination
   */
  validateColorCombination(background, text, context = '') {
    const combinations = this.tokens.colors?.colorCombinations || {};

    // Check forbidden combinations
    const forbidden = combinations.forbidden || [];
    const isForbidden = forbidden.find(
      combo => combo.background === background && combo.text === text
    );

    if (isForbidden) {
      this.errors.push({
        type: 'COLOR_COMBINATION_VIOLATION',
        message: `Color combination forbidden: ${background} background with ${text} text`,
        reason: isForbidden.reason,
        context
      });
      return { valid: false };
    }

    // Check if combination is explicitly allowed
    const allowed = combinations.allowed || [];
    const isAllowed = allowed.find(
      combo => combo.background === background && combo.text === text
    );

    if (!isAllowed) {
      this.warnings.push({
        type: 'COLOR_COMBINATION_WARNING',
        message: `Color combination not explicitly approved: ${background} + ${text}`,
        context
      });
    }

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

  /**
   * Reset validator state
   */
  reset() {
    this.errors = [];
    this.warnings = [];
  }
}

module.exports = TokenValidator;
