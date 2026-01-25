/**
 * E.ON Design Machine - Template Validator
 *
 * Validates input data against template schemas.
 * Ensures all required fields are present and valid.
 */

const fs = require('fs');
const path = require('path');

class TemplateValidator {
  constructor(templatesDir) {
    this.templatesDir = templatesDir;
    this.templates = {};
    this.errors = [];
    this.warnings = [];
    this.loadTemplates();
  }

  loadTemplates() {
    const walkDir = (dir) => {
      const files = fs.readdirSync(dir);
      for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
          walkDir(filePath);
        } else if (file.endsWith('.json')) {
          const template = JSON.parse(fs.readFileSync(filePath, 'utf8'));
          const templateKey = `${template.type}/${template.template}`;
          this.templates[templateKey] = template;
        }
      }
    };
    walkDir(this.templatesDir);
  }

  /**
   * Validate input data against a template
   */
  validateInput(templateKey, inputData) {
    const template = this.templates[templateKey];

    if (!template) {
      this.errors.push({
        type: 'UNKNOWN_TEMPLATE',
        message: `Template "${templateKey}" not found`,
        availableTemplates: Object.keys(this.templates)
      });
      return { valid: false };
    }

    const schema = template.inputSchema;
    if (!schema) {
      return { valid: true };
    }

    // Validate required fields
    if (schema.required) {
      for (const field of schema.required) {
        if (inputData[field] === undefined || inputData[field] === null || inputData[field] === '') {
          this.errors.push({
            type: 'MISSING_REQUIRED_FIELD',
            message: `Required field "${field}" is missing`,
            template: templateKey
          });
        }
      }
    }

    // Validate field types and constraints
    if (schema.properties) {
      for (const [fieldName, fieldSchema] of Object.entries(schema.properties)) {
        const value = inputData[fieldName];

        if (value !== undefined && value !== null) {
          this.validateField(fieldName, value, fieldSchema, templateKey);
        }
      }
    }

    return { valid: this.errors.length === 0 };
  }

  validateField(fieldName, value, schema, context) {
    // Type validation
    if (schema.type) {
      const actualType = Array.isArray(value) ? 'array' : typeof value;

      if (schema.type === 'integer' && !Number.isInteger(value)) {
        this.errors.push({
          type: 'TYPE_MISMATCH',
          message: `Field "${fieldName}" must be an integer`,
          context,
          received: actualType
        });
      } else if (schema.type === 'array' && !Array.isArray(value)) {
        this.errors.push({
          type: 'TYPE_MISMATCH',
          message: `Field "${fieldName}" must be an array`,
          context,
          received: actualType
        });
      }
    }

    // String constraints
    if (typeof value === 'string') {
      if (schema.maxLength && value.length > schema.maxLength) {
        this.errors.push({
          type: 'STRING_TOO_LONG',
          message: `Field "${fieldName}" exceeds maximum length of ${schema.maxLength}`,
          context,
          currentLength: value.length
        });
      }

      if (schema.enum && !schema.enum.includes(value)) {
        this.errors.push({
          type: 'INVALID_ENUM_VALUE',
          message: `Field "${fieldName}" must be one of: ${schema.enum.join(', ')}`,
          context,
          received: value
        });
      }

      if (schema.format === 'uri' && value) {
        // Basic URI validation
        if (!value.match(/^(https?:\/\/|\.\/|\/)/)) {
          this.errors.push({
            type: 'INVALID_URI',
            message: `Field "${fieldName}" must be a valid URI`,
            context,
            received: value
          });
        }
      }

      if (schema.format === 'date' && value) {
        // Basic date validation
        if (isNaN(Date.parse(value))) {
          this.errors.push({
            type: 'INVALID_DATE',
            message: `Field "${fieldName}" must be a valid date`,
            context,
            received: value
          });
        }
      }
    }

    // Number constraints
    if (typeof value === 'number') {
      if (schema.minimum !== undefined && value < schema.minimum) {
        this.errors.push({
          type: 'NUMBER_TOO_SMALL',
          message: `Field "${fieldName}" must be at least ${schema.minimum}`,
          context,
          received: value
        });
      }

      if (schema.maximum !== undefined && value > schema.maximum) {
        this.errors.push({
          type: 'NUMBER_TOO_LARGE',
          message: `Field "${fieldName}" must be at most ${schema.maximum}`,
          context,
          received: value
        });
      }
    }

    // Array constraints
    if (Array.isArray(value)) {
      if (schema.minItems && value.length < schema.minItems) {
        this.errors.push({
          type: 'ARRAY_TOO_SHORT',
          message: `Field "${fieldName}" must have at least ${schema.minItems} items`,
          context,
          currentLength: value.length
        });
      }

      if (schema.maxItems && value.length > schema.maxItems) {
        this.errors.push({
          type: 'ARRAY_TOO_LONG',
          message: `Field "${fieldName}" must have at most ${schema.maxItems} items`,
          context,
          currentLength: value.length
        });
      }

      // Validate array items
      if (schema.items) {
        value.forEach((item, index) => {
          this.validateField(`${fieldName}[${index}]`, item, schema.items, context);
        });
      }
    }

    // Object validation (nested)
    if (typeof value === 'object' && !Array.isArray(value) && schema.properties) {
      for (const [nestedField, nestedSchema] of Object.entries(schema.properties)) {
        if (value[nestedField] !== undefined) {
          this.validateField(`${fieldName}.${nestedField}`, value[nestedField], nestedSchema, context);
        }
      }
    }
  }

  /**
   * Get available templates
   */
  getAvailableTemplates() {
    return Object.keys(this.templates).map(key => ({
      key,
      name: this.templates[key].template,
      type: this.templates[key].type,
      description: this.templates[key].description
    }));
  }

  /**
   * Get template schema for documentation
   */
  getTemplateSchema(templateKey) {
    const template = this.templates[templateKey];
    if (!template) return null;
    return {
      template: template.template,
      type: template.type,
      description: template.description,
      inputSchema: template.inputSchema,
      components: Object.keys(template.components || {})
    };
  }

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

module.exports = TemplateValidator;
