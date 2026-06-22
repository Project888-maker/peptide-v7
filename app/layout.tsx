import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'PeptideProtocol — Premium Research Peptides',
  description: 'Pharmaceutical-grade peptides for advanced research. BPC-157, TB-500, Epithalon, CJC-1295 and more. Free UK shipping on orders over £150.',
  generator: 'v0.app',
  keywords: ['peptides', 'BPC-157', 'TB-500', 'Epithalon', 'CJC-1295', 'research peptides', 'UK peptides'],
  themeColor: '#0a0a0a',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    userScalable: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
