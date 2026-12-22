import type { Metadata } from 'next'
import { Geist, Instrument_Serif } from 'next/font/google'
import { Toaster } from 'sonner'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { GoogleAnalytics } from '@next/third-parties/google'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist-src',
})

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif-src',
})

export const metadata: Metadata = {
  title: 'SAMKIEL — Software With Intention',
  description:
    'SAMKIEL Technologies Limited (RC 9540139) — Software with Intention. We build digital products and client solutions from Lagos, Nigeria.',
  metadataBase: new URL('https://samkiel.tech'),
  openGraph: {
    title: 'SAMKIEL — Software With Intention',
    description:
      'SAMKIEL is a software company building bespoke client solutions and internally owned products. Agency and Studio, operating remotely from Nigeria.',
    url: 'https://samkiel.tech',
    siteName: 'SAMKIEL',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SAMKIEL — Software With Intention',
    description:
      'SAMKIEL is a software company building bespoke client solutions and internally owned products.',
  },
  icons: {
    icon: '/assets/favicon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${serif.variable}`}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
        <Toaster position="bottom-right" theme="dark" richColors />
      </body>
    </html>
  )
}
