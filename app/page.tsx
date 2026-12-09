import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import MethodSection from '@/components/landing/MethodSection'
import ProductTour from '@/components/landing/ProductTour'
import AudienceSection from '@/components/landing/AudienceSection'
import PricingSection from '@/components/PricingSection'
import FAQSection from '@/components/FAQSection'
import CtaBand from '@/components/landing/CtaBand'
import Footer from '@/components/Footer'
import { faqsByLang } from '@/lib/faq-data'
import { getLang } from '@/lib/i18n/server'
import { SITE } from '@/lib/site'

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang()
  return {
    title: { absolute: `${SITE.name} | ${lang === 'en' ? SITE.en.tagline : SITE.tagline}` },
    description: lang === 'en' ? SITE.en.description : SITE.description,
    alternates: { canonical: '/' },
  }
}

export default async function Home() {
  const lang = await getLang()
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqsByLang[lang].map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <main className="nb-page">
        <HeroSection />
        <ProductTour />
        <MethodSection />
        <AudienceSection />
        <PricingSection />
        <FAQSection />
        <CtaBand />
      </main>
      <Footer />
    </>
  )
}
