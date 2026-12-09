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
import { getLang } from '@/lib/i18n/server'
import { THEME_SCRIPT } from '@/lib/theme'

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
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F7FA' },
    { media: '(prefers-color-scheme: dark)', color: '#07101C' },
  ],
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/nebrandia-mark.png`,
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

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang()
  const tagline = lang === 'en' ? SITE.en.tagline : SITE.tagline
  const description = lang === 'en' ? SITE.en.description : SITE.description
  const shortDescription = lang === 'en' ? SITE.en.shortDescription : SITE.shortDescription
  return {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description,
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
    locale: lang === 'en' ? 'en_US' : 'it_IT',
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | ${tagline}`,
    description: shortDescription,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | ${tagline}`,
    description: shortDescription,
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
}
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang()
  return (
    <html lang={lang} data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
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
          <LanguageProvider initialLanguage={lang}>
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
