import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import MethodSection from '@/components/landing/MethodSection'
import ProductTour from '@/components/landing/ProductTour'
import AudienceSection from '@/components/landing/AudienceSection'
import PricingSection from '@/components/PricingSection'
import FAQSection from '@/components/FAQSection'
import CtaBand from '@/components/landing/CtaBand'
import Footer from '@/components/Footer'
import { faqs } from '@/lib/faq-data'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} | ${SITE.tagline}` },
  description: SITE.description,
  alternates: { canonical: '/' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
}

export default function Home() {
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
