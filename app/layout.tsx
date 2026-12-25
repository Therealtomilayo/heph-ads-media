import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'

import { MotionObserver } from '@/components/motion-observer'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { WhatsAppFloat } from '@/components/whatsapp-float'
import { SITE } from '@/lib/site'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
})

const description =
  'Heph Ads Media is a Nigerian digital marketing and advertising company offering digital display billboards, display ads, Snapchat ads, search ads and radio ads.'

const shareImage = '/images/led-billboards-night.jpg'

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description,
  applicationName: SITE.name,
  keywords: [
    'Heph Ads Media',
    'advertising agency Nigeria',
    'digital display billboards',
    'display ads',
    'Snapchat ads',
    'search ads',
    'radio ads',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    siteName: SITE.name,
    title: `${SITE.name} | ${SITE.tagline}`,
    description,
    images: [{ url: shareImage, width: 2000, height: 1333, alt: 'Digital display billboards lighting up a city building at night' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | ${SITE.tagline}`,
    description,
    images: [shareImage],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${archivo.variable} bg-background`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-brand-ink focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <SiteHeader />

        <main id="main" className="flex-1">
          {children}
        </main>

        <SiteFooter />
        <WhatsAppFloat />
        <MotionObserver />

        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
