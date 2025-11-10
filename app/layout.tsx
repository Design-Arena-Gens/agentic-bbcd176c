import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Claude vs Other AI - Comprehensive Comparison',
  description: 'Interactive comparison of Claude against other leading AI assistants',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
