import type { Metadata } from 'next'
import { Geist, Bricolage_Grotesque } from 'next/font/google'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { GAProvider } from '@/components/GAProvider'
import { AuthProvider } from '@/context/AuthContext'
import { LanguageProvider } from '@/context/LanguageContext'
import { ToastProvider } from '@/context/ToastContext'
import NavbarWrapper from '@/components/NavbarWrapper'
import CommandPalette from '@/components/CommandPalette'
import CookieConsent from '@/components/CookieConsent'
import { SITE } from '@/lib/site'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const bricolage = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
})

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: SITE.themeColor,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/nebrandia.svg`,
      description: SITE.description,
      foundingDate: '2025',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: SITE.email,
          url: `${SITE.url}/contact`,
          areaServed: 'IT',
          availableLanguage: ['Italian', 'English'],
        },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.shortDescription,
      inLanguage: 'it-IT',
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE.url}/#software`,
      name: SITE.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: SITE.url,
      description: SITE.description,
      offers: {
        '@type': 'AggregateOffer',
        lowPrice: '0',
        highPrice: '29.99',
        priceCurrency: 'EUR',
        offerCount: 4,
        offers: [
          { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'EUR', url: `${SITE.url}/pricing` },
          { '@type': 'Offer', name: 'Pro', price: '9.99', priceCurrency: 'EUR', url: `${SITE.url}/pricing` },
          { '@type': 'Offer', name: 'Business', price: '19.99', priceCurrency: 'EUR', url: `${SITE.url}/pricing` },
          { '@type': 'Offer', name: 'Enterprise', price: '29.99', priceCurrency: 'EUR', url: `${SITE.url}/pricing` },
        ],
      },
    },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: ['personal brand', 'personal branding', 'calendario editoriale', 'piano editoriale', 'content creator', 'brand kit', 'tono di voce', 'analisi Instagram', 'analisi TikTok', 'analisi YouTube', 'AI per contenuti', 'social media analytics', 'creator economy'],
  category: 'personal branding',
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.shortDescription,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.shortDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/nebrandia.svg',
    apple: '/nebrandia.svg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${bricolage.variable} antialiased bg-mist text-ink relative`}
      >
        <GAProvider>
        <AuthProvider>
          <LanguageProvider>
          <ToastProvider>
          <NavbarWrapper>
            <CommandPalette />
            {children}
          </NavbarWrapper>
          </ToastProvider>
          <CookieConsent />
          <Analytics />
          <SpeedInsights />
        </LanguageProvider>
          </AuthProvider>
        </GAProvider>
      </body>
    </html>
  )
}
