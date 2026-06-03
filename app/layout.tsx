import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Suspense } from 'react'

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'ExploreWorld Tours - Premium Travel Experiences',
  description: 'Discover unforgettable travel experiences with ExploreWorld Tours. Explore exotic destinations, book premium tour packages, and create lasting memories.',
  keywords: 'travel, tours, destinations, vacation, adventure, booking',
  authors: [{ name: 'ExploreWorld Tours' }],
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#1e40af',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head />
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-white dark:bg-slate-950 text-gray-900 dark:text-gray-50`}>
        {children}
        {/* Only render Analytics in production and wrap with proper Suspense */}
        <Suspense fallback={null}>
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </Suspense>
      </body>
      
    </html>
  )
}