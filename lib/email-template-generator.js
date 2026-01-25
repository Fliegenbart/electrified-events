#!/usr/bin/env node
/**
 * E.ON Email Template Generator
 * Generates HTML and plain text email templates for sales outreach
 */

const fs = require('fs');
const path = require('path');
const EmailTemplateCompiler = require('./email-template');

async function generateEmailTemplate(outputDir) {
  console.log('Generating E.ON Email Templates...');

  // Load event data
  const dataPath = path.join(outputDir, 'event-data.json');
  if (!fs.existsSync(dataPath)) {
    console.error('Error: event-data.json not found in', outputDir);
    process.exit(1);
  }
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

  // Find assets directory
  const assetsDir = path.join(path.dirname(__dirname), 'assets');
  if (!fs.existsSync(assetsDir)) {
    console.error('Error: assets directory not found');
    process.exit(1);
  }

  // Compile templates (pass outputDir to load pre-generated hero image)
  const compiler = new EmailTemplateCompiler(assetsDir, outputDir);

  // Generate HTML version
  const html = compiler.compile(data);
  const htmlPath = path.join(outputDir, 'email-einladung.html');
  fs.writeFileSync(htmlPath, html);
  console.log('  HTML email template saved');

  // Generate plain text version
  const text = compiler.compileText(data);
  const textPath = path.join(outputDir, 'email-einladung.txt');
  fs.writeFileSync(textPath, text);
  console.log('  Plain text version saved');

  // Generate example with filled placeholders
  const exampleHtml = compiler.compile(data, {
    recipient: {
      anrede: 'Sehr geehrter Herr',
      vorname: 'Max',
      nachname: 'Mustermann',
      firma: 'Musterfirma GmbH'
    },
    sender: {
      name: 'Maria Schmidt',
      position: 'Key Account Manager · E.ON Drive',
      phone: '+49 201 1234-567',
      email: 'maria.schmidt@eon.de'
    }
  });
  const examplePath = path.join(outputDir, 'email-einladung-beispiel.html');
  fs.writeFileSync(examplePath, exampleHtml);
  console.log('  Example with filled data saved');

  console.log('');
  console.log('✓ Email templates generated');
  console.log(`  ${htmlPath}`);
  console.log(`  ${textPath}`);
  console.log(`  ${examplePath} (Beispiel mit Daten)`);
  console.log('');
  console.log('Mail-Merge Platzhalter:');
  console.log('  {{Anrede}}          - z.B. "Sehr geehrter Herr"');
  console.log('  {{Vorname}}         - Vorname des Empfängers');
  console.log('  {{Nachname}}        - Nachname des Empfängers');
  console.log('  {{Firma}}           - Firmenname');
  console.log('  {{Anmeldecode}}     - Persönlicher Anmeldecode');
  console.log('  {{Absender_Name}}   - Name des Vertrieblers');
  console.log('  {{Absender_Position}} - Position/Abteilung');
  console.log('  {{Absender_Telefon}} - Telefonnummer');
  console.log('  {{Absender_Email}}  - E-Mail-Adresse');
}

// Run
const outputDir = process.argv[2] || './releases/v1-expedition-2026';
generateEmailTemplate(path.resolve(outputDir)).catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
