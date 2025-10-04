import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import './legacy.css'

export const metadata: Metadata = {
  title: 'Team Intelligence – Next.js',
  description: 'Frontend-only scaffold (no backend yet)'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body>
        {children}
        {/* Якщо додав свій старий app.js у /public/legacy/app.js — він підвантажиться нижче */}
        <Script src="/legacy/app.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
