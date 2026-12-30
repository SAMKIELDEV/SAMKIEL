import type { Metadata, Viewport } from 'next'
import { Geist, Instrument_Serif } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { site } from '@/lib/site'
import Music from './music'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist-src',
  display: 'swap',
})

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-serif-src',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'SAMKIEL — Software with intention',
    template: '%s · SAMKIEL',
  },
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'SAMKIEL — Software with intention',
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'SAMKIEL — Software with intention',
    description: site.description,
  },
  icons: { icon: '/assets/favicon.png' },
}

export const viewport: Viewport = {
  themeColor: '#0F0D0B',
  colorScheme: 'dark',
}

// Runs before the first paint. `js` lets CSS hold the product demos back until they play.
// `sound-on` paints the Sound switch in the visitor's state: on, unless they turned it off
// before or the browser asks to save data (components/sound/store.ts reads it from here).
const headScript =
  "(function(d){d.classList.add('js');try{var s=localStorage.getItem('samkiel:sound'),c=navigator.connection;" +
  "if(s==='on'||(s!=='off'&&!(c&&c.saveData)))d.classList.add('sound-on')}catch(e){}})(document.documentElement)"

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the inline script below adds classes before React hydrates
    <html lang="en" className={`${geist.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* Without scripts the demos show in full and the Sound switch stays hidden. */}
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Music />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <SmoothScroll />
        {/* Vercel serves these scripts only on its own hosting; skip them elsewhere to avoid 404s */}
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  )
}
