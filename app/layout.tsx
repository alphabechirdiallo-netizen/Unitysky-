import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'UnitySky — La chance, la communauté, les cadeaux.',
  description: 'Participe aux Skies UnitySky et gagne des cadeaux extraordinaires. Une seule mission : vous faire plaisir !',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
