import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'E.ON Design Machine',
  description: 'Create brand-compliant E.ON presentations and materials',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}
