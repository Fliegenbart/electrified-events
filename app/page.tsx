'use client'

import { useState } from 'react'

const EXAMPLE_YAML = `# E.ON Design Machine - Example Presentation
document:
  type: presentation
  title: Quarterly Business Review
  author: E.ON Communications
  date: 2025-12-15

  slides:
    - template: title-slide
      headline: Making New Energy Work
      subline: Quarterly Business Review Q4 2025
      backgroundStyle: gradient

    - template: section-divider
      headline: Executive Summary
      subline: Key highlights from the quarter
      sectionNumber: 1
      backgroundStyle: red

    - template: kpi-dashboard
      headline: Q4 Performance at a Glance
      kpis:
        - value: "€42.3M"
          label: Revenue Growth
          trend: up
        - value: "+15%"
          label: Customer Satisfaction
          trend: up
        - value: "2.4 GW"
          label: Renewable Capacity Added
          trend: up

    - template: two-column
      headline: Strategic Initiatives
      left:
        headline: Digital Transformation
        bullets:
          - Launched new customer portal
          - 500K active app users
          - AI-powered support deployed
      right:
        headline: Sustainability Goals
        bullets:
          - Carbon neutral by 2030
          - 100% renewable energy mix
          - Smart grid expansion
`

const INVITATION_YAML = `# E.ON Design Machine - Invitation Card
document:
  type: invitation
  title: Event Invitation

  slides:
    - template: invitation-card
      eyebrow: "EINLADUNG"
      headline: "Expedition 2026"
      date: "15. März 2026"
      time: "18:00 - 22:00 Uhr"
      location: "E.ON Headquarters"
      address: "Brüsseler Platz 1, 45131 Essen"
      description: "Erleben Sie die Zukunft der Energie bei unserem exklusiven Event."
      ctaText: "Jetzt anmelden"
      ctaUrl: "https://eon.com/events"
      contactName: "Max Mustermann"
      contactEmail: "events@eon.com"
      backgroundStyle: gradient
`

export default function Home() {
  const [yamlContent, setYamlContent] = useState(EXAMPLE_YAML)
  const [previewHtml, setPreviewHtml] = useState('')
  const [status, setStatus] = useState<{ type: 'success' | 'error' | 'loading' | null; message: string }>({ type: null, message: '' })
  const [scale, setScale] = useState(0.35)
  const [activeTab, setActiveTab] = useState<'editor' | 'templates'>('editor')

  const handleBuild = async () => {
    setStatus({ type: 'loading', message: 'Building presentation...' })

    try {
      const response = await fetch('/api/build', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ yaml: yamlContent })
      })

      const data = await response.json()

      if (data.success) {
        setPreviewHtml(data.html)
        setStatus({ type: 'success', message: 'Build successful!' })
      } else {
        setStatus({ type: 'error', message: data.error || 'Build failed' })
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Network error. Please try again.' })
    }
  }

  const handleValidate = async () => {
    setStatus({ type: 'loading', message: 'Validating...' })

    try {
      const response = await fetch('/api/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ yaml: yamlContent })
      })

      const data = await response.json()

      if (data.valid) {
        setStatus({ type: 'success', message: 'Validation passed! Your YAML is brand-compliant.' })
      } else {
        setStatus({ type: 'error', message: `Validation failed: ${data.errors?.join(', ') || 'Unknown error'}` })
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Network error. Please try again.' })
    }
  }

  const handleDownload = () => {
    if (!previewHtml) return

    const blob = new Blob([previewHtml], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'eon-presentation.html'
    a.click()
    URL.revokeObjectURL(url)
  }

  const loadTemplate = (template: string) => {
    if (template === 'presentation') {
      setYamlContent(EXAMPLE_YAML)
    } else if (template === 'invitation') {
      setYamlContent(INVITATION_YAML)
    }
    setActiveTab('editor')
  }

  return (
    <main>
      <header className="header">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <svg className="logo-svg" viewBox="0 0 103 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill="#FFFFFF" d="M102.303 11.1c0 3.431-4.078 15.178-4.747 16.94-.44 1.159-1.283 1.323-2.374 1.323-1.976 0-3.466-.471-4.193-1.053a.66.66 0 0 1-.21-.754c.742-2.215 3.562-10.192 3.562-11.916 0-.943-.28-1.652-1.22-1.652-5.707 0-16.19 12.184-18.137 14.362-.637.712-1.57.862-2.66.862-1.35 0-2.787-.716-2.924-.787-.427-.22-.447-.465-.32-.98l.358-1.457c.655-2.668 4.052-12.539 6.407-17.888.1-.226.198-.414.71-.494.237-.037 1.016-.219 2.101-.219.796 0 2.343.057 3.118.473 0 0 .006-.012.006 1.29 0 .563.062 2.475 1.86 2.475 3.035 0 8.544-5.213 13.415-5.213 4.283 0 5.248 2.645 5.248 4.689m-60.595 4.313c0 .712-.83 2.672-.946 2.962-.746 1.84-2.7 2.138-4.076 2.138-2.064 0-2.773-.742-2.773-1.913 0-.905.762-2.47.862-2.7.93-2.13 2.593-2.362 4.234-2.362 1.392 0 2.699.58 2.699 1.875m-17.65-4.5c0-1.357-.064-3.3-1.124-3.3-3.45 0-9.51 5.28-10.118 5.887-.45.45-.114.412.487.412h7.757c2.748 0 2.998-.462 2.998-3m8.281.712c0 6.647-4.086 8.025-8.619 8.025h-3.184c-3.184 0-9.594-.188-9.594-.188-.514-.01-.9-.112-.9.188 0 2.168 2.451 5.438 6.184 5.438 2.94 0 4.834-1.838 5.246-2.273 0 0 3.378-.39 5.546-.39 2.105 0 5.209.337 5.209 1.537 0 2.342-7.6 6.038-13.977 6.038C8.648 30 0 24.78 0 18.488 0 7.943 20.337 0 26.269 0c5.342 0 6.07 8.514 6.07 11.625m25.482-.225c-.723 0-1.798.113-2.286.787-1.826 2.53-3.035 8.854-3.035 10.613 0 1.201.834 1.125 1.948 1.125.649 0 1.695.016 2.286-.6 1.604-1.671 2.988-9.247 2.988-10.615 0-.973-.07-1.31-1.9-1.31m12.066-.338c0 2.888-2.849 9.227-3.764 10.988-3.827 7.362-8.939 7.313-14.71 7.313-2.82 0-9.106.032-9.106-5.25 0-2.363 2.057-6.694 3.747-10.8.719-1.746 3.78-7.613 14.203-7.613 4.299 0 9.63.675 9.63 5.362"/>
            </svg>
            <div>
              <h1>Design Machine</h1>
              <p>Create brand-compliant presentations and materials</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container">
        {status.type && (
          <div className={`status-message ${status.type}`}>
            {status.message}
          </div>
        )}

        <div className="main-grid">
          {/* Editor Panel */}
          <div className="panel">
            <div className="tabs">
              <button
                className={`tab ${activeTab === 'editor' ? 'active' : ''}`}
                onClick={() => setActiveTab('editor')}
              >
                YAML Editor
              </button>
              <button
                className={`tab ${activeTab === 'templates' ? 'active' : ''}`}
                onClick={() => setActiveTab('templates')}
              >
                Templates
              </button>
            </div>

            <div className="panel-body">
              {activeTab === 'editor' ? (
                <>
                  <div className="editor-container">
                    <textarea
                      className="yaml-editor"
                      value={yamlContent}
                      onChange={(e) => setYamlContent(e.target.value)}
                      spellCheck={false}
                    />
                  </div>

                  <div className="button-group" style={{ marginTop: 16 }}>
                    <button className="btn btn-primary" onClick={handleBuild}>
                      Build Preview
                    </button>
                    <button className="btn btn-secondary" onClick={handleValidate}>
                      Validate
                    </button>
                  </div>
                </>
              ) : (
                <div>
                  <h3 style={{ marginBottom: 16, fontSize: 16 }}>Available Templates</h3>

                  <div style={{ display: 'grid', gap: 16 }}>
                    <div
                      style={{
                        padding: 16,
                        border: '1px solid var(--eon-gray-200)',
                        borderRadius: 8,
                        cursor: 'pointer'
                      }}
                      onClick={() => loadTemplate('presentation')}
                    >
                      <h4 style={{ marginBottom: 8, color: 'var(--eon-red)' }}>Presentation</h4>
                      <p style={{ fontSize: 14, color: 'var(--eon-gray-600)' }}>
                        Full presentation with title slides, KPI dashboards, two-column layouts, and section dividers.
                      </p>
                    </div>

                    <div
                      style={{
                        padding: 16,
                        border: '1px solid var(--eon-gray-200)',
                        borderRadius: 8,
                        cursor: 'pointer'
                      }}
                      onClick={() => loadTemplate('invitation')}
                    >
                      <h4 style={{ marginBottom: 8, color: 'var(--eon-red)' }}>Invitation Card</h4>
                      <p style={{ fontSize: 14, color: 'var(--eon-gray-600)' }}>
                        Event invitation card with date, time, location, and call-to-action button.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Preview Panel */}
          <div className="panel">
            <div className="panel-header">
              <h2>Preview</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div className="scale-controls">
                  <span>Zoom:</span>
                  <input
                    type="range"
                    min="0.15"
                    max="0.6"
                    step="0.05"
                    value={scale}
                    onChange={(e) => setScale(parseFloat(e.target.value))}
                    style={{ width: 80 }}
                  />
                  <span>{Math.round(scale * 100)}%</span>
                </div>
                {previewHtml && (
                  <button className="btn btn-secondary download-btn" onClick={handleDownload}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7 10 12 15 17 10"/>
                      <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                    Download HTML
                  </button>
                )}
              </div>
            </div>

            <div className="panel-body">
              {previewHtml ? (
                <div className="preview-wrapper">
                  <div
                    className="preview-content"
                    style={{ transform: `scale(${scale})`, width: `${100/scale}%` }}
                    dangerouslySetInnerHTML={{ __html: previewHtml }}
                  />
                </div>
              ) : (
                <div className="preview-placeholder">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                    <line x1="8" y1="21" x2="16" y2="21"/>
                    <line x1="12" y1="17" x2="12" y2="21"/>
                  </svg>
                  <p>Enter YAML content and click "Build Preview"<br/>to see your presentation here.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
