#!/usr/bin/env node
/**
 * E.ON Design Machine
 *
 * A deterministic design system compiler that guarantees
 * pixel-perfect, brand-compliant outputs.
 *
 * Usage:
 *   node index.js build <input.yaml>
 *   node index.js validate <input.yaml>
 *   node index.js templates
 *
 * Design rules are enforced by code, not interpretation.
 * The system is impossible to use off-brand.
 */

const fs = require('fs');
const path = require('path');
const yaml = require('yaml');

const TokenValidator = require('./validators/token-validator');
const ComponentValidator = require('./validators/component-validator');
const TemplateValidator = require('./validators/template-validator');
const DesignCompiler = require('./lib/compiler');

// Configuration
const CONFIG = {
  tokensDir: path.join(__dirname, 'tokens'),
  componentsDir: path.join(__dirname, 'components'),
  templatesDir: path.join(__dirname, 'templates'),
  outputDir: path.join(__dirname, 'outputs'),
  inputsDir: path.join(__dirname, 'inputs')
};

class DesignMachine {
  constructor() {
    this.tokenValidator = new TokenValidator(CONFIG.tokensDir);
    this.componentValidator = new ComponentValidator(CONFIG.componentsDir, this.tokenValidator);
    this.templateValidator = new TemplateValidator(CONFIG.templatesDir);
    this.compiler = new DesignCompiler(CONFIG);
  }

  /**
   * Load and parse input file (YAML or JSON)
   */
  loadInput(inputPath) {
    const content = fs.readFileSync(inputPath, 'utf8');
    const ext = path.extname(inputPath).toLowerCase();

    if (ext === '.yaml' || ext === '.yml') {
      return yaml.parse(content);
    } else if (ext === '.json') {
      return JSON.parse(content);
    } else {
      throw new Error(`Unsupported input format: ${ext}. Use .yaml, .yml, or .json`);
    }
  }

  /**
   * Validate input without building
   */
  validate(inputPath) {
    console.log('\n🔍 E.ON Design Machine - Validation\n');
    console.log('=' .repeat(50));

    // Reset all validators
    this.tokenValidator.reset();
    this.componentValidator.reset();
    this.templateValidator.reset();

    // Load input
    let input;
    try {
      input = this.loadInput(inputPath);
      console.log(`✅ Input file parsed: ${inputPath}`);
    } catch (error) {
      console.error(`❌ Failed to parse input: ${error.message}`);
      return false;
    }

    // Validate document structure
    if (!input.document) {
      console.error('❌ Input must have a "document" root element');
      return false;
    }

    const doc = input.document;

    // Validate metadata
    if (!doc.type) {
      console.error('❌ Document must specify a type (presentation, document, etc.)');
      return false;
    }

    console.log(`📄 Document type: ${doc.type}`);
    console.log(`📝 Title: ${doc.title || '(untitled)'}`);

    // Validate each slide/page
    const pages = doc.slides || doc.pages || [];
    console.log(`📊 Pages to validate: ${pages.length}\n`);

    let hasErrors = false;

    for (let i = 0; i < pages.length; i++) {
      const page = pages[i];
      const pageNum = i + 1;

      console.log(`\n--- Page ${pageNum}: ${page.template} ---`);

      // Validate against template
      const templateKey = `${doc.type}/${page.template}`;
      this.templateValidator.reset();
      const templateResult = this.templateValidator.validateInput(templateKey, page);

      if (!templateResult.valid) {
        hasErrors = true;
        const report = this.templateValidator.getReport();
        for (const error of report.errors) {
          console.error(`  ❌ ${error.type}: ${error.message}`);
        }
      } else {
        console.log('  ✅ Template schema valid');
      }

      // Validate components
      if (page.headline) {
        const variant = this.getHeadlineVariant(page.template);
        this.componentValidator.reset();
        this.componentValidator.validateComponent('headline', variant, {
          content: page.headline,
          color: page.headlineColor
        }, `Page ${pageNum}`);

        const compReport = this.componentValidator.getReport();
        if (!compReport.valid) {
          hasErrors = true;
          for (const error of compReport.errors) {
            console.error(`  ❌ ${error.type}: ${error.message}`);
          }
        }
        for (const warning of compReport.warnings) {
          console.warn(`  ⚠️  ${warning.type}: ${warning.message}`);
        }
      }

      // Validate KPIs
      if (page.kpis) {
        for (let j = 0; j < page.kpis.length; j++) {
          const kpi = page.kpis[j];
          this.componentValidator.reset();
          this.componentValidator.validateComponent('kpi-block', 'standard', kpi, `Page ${pageNum}, KPI ${j + 1}`);

          const kpiReport = this.componentValidator.getReport();
          if (!kpiReport.valid) {
            hasErrors = true;
            for (const error of kpiReport.errors) {
              console.error(`  ❌ ${error.type}: ${error.message}`);
            }
          }
        }
      }
    }

    // Final report
    console.log('\n' + '='.repeat(50));
    if (hasErrors) {
      console.error('\n❌ VALIDATION FAILED\n');
      console.error('Fix the errors above before building.');
      return false;
    } else {
      console.log('\n✅ VALIDATION PASSED\n');
      console.log('All inputs comply with E.ON brand guidelines.');
      return true;
    }
  }

  getHeadlineVariant(template) {
    const variantMap = {
      'title-slide': 'hero',
      'section-divider': 'hero',
      'two-column': 'page',
      'full-image': 'hero',
      'kpi-dashboard': 'page'
    };
    return variantMap[template] || 'page';
  }

  /**
   * Build output from validated input
   */
  build(inputPath) {
    console.log('\n🔨 E.ON Design Machine - Build\n');
    console.log('='.repeat(50));

    // Validate first
    if (!this.validate(inputPath)) {
      console.error('\n🛑 Build aborted due to validation errors.');
      process.exit(1);
    }

    const input = this.loadInput(inputPath);
    const doc = input.document;

    console.log('\n📦 Compiling output...\n');

    // Prepare slides data
    const slides = (doc.slides || doc.pages || []).map((page, index) => ({
      ...page,
      template: `${doc.type}/${page.template}`,
      pageNumber: index + 1
    }));

    // Compile to HTML
    const html = this.compiler.compileToHTML(slides, { type: doc.type });

    // Write output
    const outputFilename = `${doc.title?.replace(/[^a-z0-9]/gi, '_') || 'output'}_${Date.now()}.html`;
    const outputPath = this.compiler.writeOutput(outputFilename, html);

    console.log(`✅ Output generated: ${outputPath}`);
    console.log('\n🎉 Build complete!\n');
    console.log('Next steps:');
    console.log('  - Open the HTML file in a browser');
    console.log('  - Print to PDF for final output');
    console.log('  - Use a headless browser for automated PDF generation');

    return outputPath;
  }

  /**
   * List available templates
   */
  listTemplates() {
    console.log('\n📋 Available Templates\n');
    console.log('='.repeat(50));

    const templates = this.templateValidator.getAvailableTemplates();

    const grouped = {};
    for (const t of templates) {
      if (!grouped[t.type]) grouped[t.type] = [];
      grouped[t.type].push(t);
    }

    for (const [type, items] of Object.entries(grouped)) {
      console.log(`\n${type.toUpperCase()}:`);
      for (const t of items) {
        console.log(`  • ${t.name}`);
        console.log(`    ${t.description}`);
      }
    }

    console.log('\n');
  }
}

// CLI
const args = process.argv.slice(2);
const command = args[0];
const inputFile = args[1];

const machine = new DesignMachine();

switch (command) {
  case 'build':
    if (!inputFile) {
      console.error('Usage: node index.js build <input.yaml>');
      process.exit(1);
    }
    machine.build(inputFile);
    break;

  case 'validate':
    if (!inputFile) {
      console.error('Usage: node index.js validate <input.yaml>');
      process.exit(1);
    }
    const valid = machine.validate(inputFile);
    process.exit(valid ? 0 : 1);
    break;

  case 'templates':
    machine.listTemplates();
    break;

  default:
    console.log(`
E.ON Design Machine
==================

Commands:
  build <input.yaml>     Build output from input file
  validate <input.yaml>  Validate input without building
  templates              List available templates

Examples:
  node index.js build inputs/presentation.yaml
  node index.js validate inputs/presentation.yaml
  node index.js templates
`);
}
