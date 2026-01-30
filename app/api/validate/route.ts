import { NextRequest, NextResponse } from 'next/server'
import yaml from 'yaml'

const VALID_TEMPLATES = {
  presentation: ['title-slide', 'section-divider', 'kpi-dashboard', 'two-column', 'full-image'],
  invitation: ['invitation-card']
}

const VALID_BACKGROUND_STYLES = ['gradient', 'white', 'red']

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { yaml: yamlContent } = body

    if (!yamlContent) {
      return NextResponse.json({ valid: false, errors: ['No YAML content provided'] }, { status: 400 })
    }

    const errors: string[] = []

    // Parse YAML
    let input
    try {
      input = yaml.parse(yamlContent)
    } catch (e: any) {
      return NextResponse.json({ valid: false, errors: [`YAML parsing error: ${e.message}`] }, { status: 400 })
    }

    // Validate document structure
    if (!input.document) {
      errors.push('Input must have a "document" root element')
      return NextResponse.json({ valid: false, errors })
    }

    const doc = input.document

    // Validate document type
    if (!doc.type) {
      errors.push('Document must specify a type (presentation, invitation, etc.)')
    } else if (!VALID_TEMPLATES[doc.type as keyof typeof VALID_TEMPLATES]) {
      errors.push(`Invalid document type: "${doc.type}". Valid types: ${Object.keys(VALID_TEMPLATES).join(', ')}`)
    }

    // Validate slides/pages
    const pages = doc.slides || doc.pages || []
    if (pages.length === 0) {
      errors.push('Document must have at least one slide or page')
    }

    // Validate each slide
    for (let i = 0; i < pages.length; i++) {
      const page = pages[i]
      const pageNum = i + 1

      // Validate template
      if (!page.template) {
        errors.push(`Page ${pageNum}: Missing template`)
      } else {
        const validTemplates = VALID_TEMPLATES[doc.type as keyof typeof VALID_TEMPLATES] || []
        if (!validTemplates.includes(page.template)) {
          errors.push(`Page ${pageNum}: Invalid template "${page.template}". Valid templates for ${doc.type}: ${validTemplates.join(', ')}`)
        }
      }

      // Validate background style
      if (page.backgroundStyle && !VALID_BACKGROUND_STYLES.includes(page.backgroundStyle)) {
        errors.push(`Page ${pageNum}: Invalid backgroundStyle "${page.backgroundStyle}". Valid styles: ${VALID_BACKGROUND_STYLES.join(', ')}`)
      }

      // Template-specific validation
      if (page.template === 'title-slide' || page.template === 'section-divider') {
        if (!page.headline) {
          errors.push(`Page ${pageNum}: ${page.template} requires a headline`)
        }
      }

      if (page.template === 'kpi-dashboard') {
        if (!page.kpis || !Array.isArray(page.kpis) || page.kpis.length === 0) {
          errors.push(`Page ${pageNum}: kpi-dashboard requires at least one KPI`)
        } else {
          for (let j = 0; j < page.kpis.length; j++) {
            const kpi = page.kpis[j]
            if (!kpi.value) {
              errors.push(`Page ${pageNum}, KPI ${j + 1}: Missing value`)
            }
            if (!kpi.label) {
              errors.push(`Page ${pageNum}, KPI ${j + 1}: Missing label`)
            }
          }
        }
      }

      if (page.template === 'invitation-card') {
        if (!page.headline) {
          errors.push(`Page ${pageNum}: invitation-card requires a headline`)
        }
      }

      // Validate headline length (E.ON brand guideline)
      if (page.headline && page.headline.length > 80) {
        errors.push(`Page ${pageNum}: Headline exceeds 80 characters (${page.headline.length} chars). Keep headlines concise per E.ON brand guidelines.`)
      }
    }

    if (errors.length > 0) {
      return NextResponse.json({ valid: false, errors })
    }

    return NextResponse.json({ valid: true, message: 'All inputs comply with E.ON brand guidelines.' })
  } catch (error: any) {
    return NextResponse.json({ valid: false, errors: [error.message] }, { status: 500 })
  }
}
