import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CustomCursor } from '@/components/custom-cursor'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'Nagesh Singh | Modern Cinema Creative',
  description: 'Videographer & cinematographer based in Rajasthan, India. Creating cinematic videos, reels, and brand films.',
  keywords: ['videographer', 'cinematographer', 'filmmaker', 'portfolio', 'cinematic', 'Rajasthan', 'India'],
  authors: [{ name: 'Nagesh Singh' }],
  openGraph: {
    title: 'Nagesh Singh | Modern Cinema Creative',
    description: 'Videographer & cinematographer creating cinematic videos, reels, and brand films',
    type: 'website',
  },
  generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-background text-foreground">
        <CustomCursor />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
