/**
 * Consolidate Storybook scrape data into structured component reference
 * Parses all scraped JSON files and creates a comprehensive design system reference
 */

const fs = require('fs');
const path = require('path');

const CONTENT_DIR = '/Users/jbc/eon-design-machine/scraped/storybook/content';
const OUTPUT_DIR = '/Users/jbc/eon-design-machine/tokens';

function parseComponentProps(textContent) {
  const props = [];

  // Match property patterns from the text content
  const propPatterns = [
    /(\w+(?:-\w+)*)\s*\n\s*(.+?)\s*(?:string|boolean|number|any)/gi,
  ];

  // Look for properties section
  const propsSection = textContent.match(/Properties[\s\S]*?(?=Events|Methods|Slots|Code Example|$)/i);
  if (propsSection) {
    const lines = propsSection[0].split('\n');
    let currentProp = null;

    for (const line of lines) {
      // Check if it's a property name (kebab-case or camelCase)
      const propMatch = line.match(/^([a-z][a-z0-9-]*)\s*$/i);
      if (propMatch && !['properties', 'events', 'methods', 'slots'].includes(propMatch[1].toLowerCase())) {
        if (currentProp) props.push(currentProp);
        currentProp = { name: propMatch[1], description: '', type: 'unknown', default: '' };
      } else if (currentProp && line.trim()) {
        // Check for type indicators
        if (line.includes('string')) currentProp.type = 'string';
        else if (line.includes('boolean')) currentProp.type = 'boolean';
        else if (line.includes('number')) currentProp.type = 'number';

        // Check for default value
        const defaultMatch = line.match(/(?:Default|default)[:\s]*([^\s]+)/);
        if (defaultMatch) currentProp.default = defaultMatch[1];

        // Add to description
        if (!line.match(/^(string|boolean|number|any)$/i)) {
          currentProp.description += ' ' + line.trim();
        }
      }
    }
    if (currentProp) props.push(currentProp);
  }

  return props;
}

function parseTableData(tables) {
  const result = {
    properties: [],
    events: [],
    methods: [],
    slots: []
  };

  for (const table of tables) {
    if (!table || table.length < 2) continue;

    const headers = table[0];
    if (!headers) continue;

    // Determine table type
    let tableType = 'properties';
    const headerStr = headers.join(' ').toLowerCase();
    if (headerStr.includes('event')) tableType = 'events';
    else if (headerStr.includes('method')) tableType = 'methods';
    else if (headerStr.includes('slot')) tableType = 'slots';

    // Parse rows
    for (let i = 1; i < table.length; i++) {
      const row = table[i];
      if (!row || row.length < 2) continue;

      // Skip section headers
      if (row[0]?.includes('Hide') || row[0]?.includes('items')) continue;

      const item = {
        name: row[0]?.replace(/\s+/g, ' ').trim() || '',
        description: row[1]?.replace(/\s+/g, ' ').trim() || '',
        default: row[2]?.trim() || '',
        type: extractType(row[1] || '')
      };

      if (item.name && !item.name.includes('Hide')) {
        result[tableType].push(item);
      }
    }
  }

  return result;
}

function extractType(description) {
  if (description.includes('string')) return 'string';
  if (description.includes('boolean')) return 'boolean';
  if (description.includes('number')) return 'number';
  if (description.includes('=>')) return 'function';
  return 'any';
}

function extractComponentName(textContent) {
  // Look for eon-ui-* or eon-* component names
  const match = textContent.match(/^(eon-(?:ui-)?[a-z-]+)/im);
  return match ? match[1] : null;
}

function categorizeComponent(fileName, title) {
  if (fileName.includes('page-structure')) return 'pageStructure';
  if (fileName.includes('navigation')) return 'navigation';
  if (fileName.includes('media')) return 'media';
  if (fileName.includes('content-aggregation')) return 'contentAggregation';
  if (fileName.includes('teaser')) return 'teaser';
  if (fileName.includes('stage') || fileName.includes('hero')) return 'stages';
  if (fileName.includes('dialogue') || fileName.includes('modal') || fileName.includes('tooltip')) return 'dialogues';
  if (fileName.includes('form')) return 'form';
  if (fileName.includes('content')) return 'content';
  return 'other';
}

function main() {
  console.log('📦 Consolidating Storybook data into design system reference\n');

  const files = fs.readdirSync(CONTENT_DIR).filter(f => f.endsWith('.json'));

  const components = {};
  const documentation = [];
  const colorSchemes = new Set();
  const allCodeExamples = [];

  for (const file of files) {
    const filePath = path.join(CONTENT_DIR, file);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

    // Skip error pages
    if (data.textContent?.includes('does not exist') ||
        data.textContent?.includes('404') ||
        !data.textContent ||
        data.textContent.length < 100) {
      continue;
    }

    // Check if it's a component documentation
    const componentName = extractComponentName(data.textContent || '');

    if (componentName) {
      const category = categorizeComponent(file, data.title);
      const tableData = parseTableData(data.tables || []);

      // Extract code examples
      const codeExamples = (data.codeBlocks || [])
        .filter(code => code.includes('eon-') && code.length < 500)
        .map(code => code.replace(/Copy$/, '').trim());

      // Extract color schemes from text
      const schemeMatches = data.textContent.match(/scheme[="']+([a-zA-Z0-9]+)/g) || [];
      schemeMatches.forEach(m => {
        const scheme = m.replace(/scheme[="']+/, '');
        if (scheme && scheme.length > 2) colorSchemes.add(scheme);
      });

      components[componentName] = {
        name: componentName,
        displayName: data.title || componentName,
        category,
        properties: tableData.properties.filter(p => p.name && !p.name.includes('Property')),
        events: tableData.events.filter(e => e.name && !e.name.includes('Event')),
        methods: tableData.methods.filter(m => m.name && !m.name.includes('Method')),
        slots: tableData.slots.filter(s => s.name && !s.name.includes('Slot')),
        codeExamples,
        sourceFile: file
      };

      if (codeExamples.length > 0) {
        allCodeExamples.push({
          component: componentName,
          examples: codeExamples
        });
      }
    } else if (file.includes('documentation')) {
      // It's documentation, not a component
      documentation.push({
        title: data.title,
        content: data.textContent?.slice(0, 5000),
        headings: data.headings,
        sourceFile: file
      });
    }
  }

  // Build the consolidated reference
  const webUIReference = {
    $schema: 'https://eon-design-machine.local/schemas/web-ui-reference.json',
    version: '2.0.0',
    extractedAt: new Date().toISOString(),
    source: 'https://storybook.web-ui.eon.com/eon/master/',

    summary: {
      totalComponents: Object.keys(components).length,
      totalDocPages: documentation.length,
      categories: [...new Set(Object.values(components).map(c => c.category))],
      colorSchemes: [...colorSchemes].sort()
    },

    components,

    documentation: documentation.slice(0, 50), // Limit to prevent huge file

    codeExamples: allCodeExamples
  };

  // Write the consolidated reference
  const outputPath = path.join(OUTPUT_DIR, 'web-ui-reference.json');
  fs.writeFileSync(outputPath, JSON.stringify(webUIReference, null, 2));
  console.log(`✅ Created: ${outputPath}`);
  console.log(`   - ${Object.keys(components).length} components`);
  console.log(`   - ${documentation.length} documentation pages`);
  console.log(`   - ${colorSchemes.size} color schemes`);

  // Create a simplified components-only file
  const componentsOnly = {
    $schema: 'https://eon-design-machine.local/schemas/components.json',
    version: '2.0.0',
    extractedAt: new Date().toISOString(),
    components: Object.fromEntries(
      Object.entries(components).map(([name, comp]) => [
        name,
        {
          tag: name,
          displayName: comp.displayName,
          category: comp.category,
          props: comp.properties.slice(0, 20).map(p => ({
            name: p.name,
            type: p.type,
            default: p.default,
            description: p.description?.slice(0, 200)
          })),
          events: comp.events.map(e => e.name),
          example: comp.codeExamples[0] || `<${name}></${name}>`
        }
      ])
    )
  };

  const componentsPath = path.join(OUTPUT_DIR, 'web-ui-components-detailed.json');
  fs.writeFileSync(componentsPath, JSON.stringify(componentsOnly, null, 2));
  console.log(`✅ Created: ${componentsPath}`);

  // Extract design tokens from documentation
  const tokens = {
    colorSchemes: {},
    spacing: {},
    breakpoints: {}
  };

  // Look for color documentation
  for (const doc of documentation) {
    if (doc.title?.toLowerCase().includes('color')) {
      const colorMatches = doc.content?.match(/#[0-9A-Fa-f]{6}/g) || [];
      colorMatches.forEach((color, i) => {
        tokens.colorSchemes[`extracted-${i}`] = color;
      });
    }
  }

  console.log('\n📊 Summary:');
  console.log(`   Components by category:`);
  const categoryCounts = {};
  Object.values(components).forEach(c => {
    categoryCounts[c.category] = (categoryCounts[c.category] || 0) + 1;
  });
  Object.entries(categoryCounts).forEach(([cat, count]) => {
    console.log(`   - ${cat}: ${count}`);
  });
}

main();
