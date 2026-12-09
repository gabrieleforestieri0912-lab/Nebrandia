import type { Metadata } from 'next'
import PricingSection from '@/components/PricingSection'
import FAQSection from '@/components/FAQSection'
import Footer from '@/components/Footer'
import { getLang } from '@/lib/i18n/server'
import { SITE } from '@/lib/site'

const META = {
  it: {
    title: 'Prezzi',
    description: 'Piani Nebrandia per il tuo personal brand: Free per sempre, Pro, Business ed Enterprise. Disdici quando vuoi.',
    offers: [
      'Brand kit, calendario editoriale, 3 richieste AI al giorno, 1 piattaforma collegata.',
      'Richieste AI illimitate, 2 piattaforme, studio AI e strategia settimanale.',
      'Tutte le piattaforme, fino a 3 membri del team, analisi dei competitor.',
      'Team illimitato, accesso API, account manager dedicato.',
    ],
  },
  en: {
    title: 'Pricing',
    description: 'Nebrandia plans for your personal brand: Free forever, Pro, Business and Enterprise. Cancel anytime.',
    offers: [
      'Brand kit, editorial calendar, 3 AI requests a day, 1 connected platform.',
      'Unlimited AI requests, 2 platforms, AI studio and weekly strategy.',
      'All platforms, up to 3 team members, competitor analysis.',
      'Unlimited team, API access, dedicated account manager.',
    ],
  },
}

export async function generateMetadata(): Promise<Metadata> {
  const m = META[await getLang()]
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: '/pricing' },
    openGraph: { title: `Nebrandia | ${m.title}`, description: m.description },
  }
}

const PLANS = [
  { name: 'Free', price: '0' },
  { name: 'Pro', price: '9.99' },
  { name: 'Business', price: '19.99' },
  { name: 'Enterprise', price: '29.99' },
]

export default async function PricingPage() {
  const m = META[await getLang()]
  const offersJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Nebrandia',
    description: m.description,
    brand: { '@type': 'Brand', name: 'Nebrandia' },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'EUR',
      lowPrice: '0',
      highPrice: '29.99',
      offerCount: PLANS.length,
      offers: PLANS.map((p, i) => ({
        '@type': 'Offer',
        name: p.name,
        price: p.price,
        priceCurrency: 'EUR',
        url: `${SITE.url}/pricing`,
        description: m.offers[i],
      })),
    },
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offersJsonLd) }}
      />
      <main className="nb-page pt-16">
        <PricingSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  )
}