import type { Metadata } from 'next'
import { features } from '@/lib/features-data'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CheckCircle } from 'lucide-react'
import { getLang } from '@/lib/i18n/server'
import { SITE } from '@/lib/site'

const COPY = {
  it: { all: 'Tutte le funzionalità', get: 'Cosa ottieni', how: 'Come funziona', start: 'Inizia gratis', pricing: 'Vedi i prezzi' },
  en: { all: 'All features', get: 'What you get', how: 'How it works', start: 'Start free', pricing: 'See pricing' },
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return features.map((feature) => ({ slug: feature.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const feature = features.find((f) => f.slug === slug)
  if (!feature) return {}
  const copy = feature.copy[await getLang()]
  return {
    title: copy.title,
    description: copy.longDescription,
    alternates: { canonical: `/features/${feature.slug}` },
  }
}

export default async function FeaturePage({ params }: PageProps) {
  const { slug } = await params
  const feature = features.find((f) => f.slug === slug)

  if (!feature) return notFound()
  const lang = await getLang()
  const c = COPY[lang]
  const copy = feature.copy[lang]

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
      { '@type': 'ListItem', position: 2, name: copy.title, item: `${SITE.url}/features/${feature.slug}` },
    ],
  }

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Nebrandia - ${copy.title}`,
    description: copy.longDescription,
    url: `${SITE.url}/features/${feature.slug}`,
    provider: { '@type': 'Organization', name: 'Nebrandia', url: SITE.url },
    audience: { '@type': 'Audience', audienceType: 'Creators, freelancers and founders' },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbLd, productLd]) }}
      />
      <div className="nb-page min-h-screen pt-28 pb-24">
        <article className="nb-container max-w-4xl">
          <Link href="/#prodotto" className="nb-link inline-flex items-center gap-2 text-sm text-slate hover:text-ink">
            <ArrowLeft size={16} />
            {c.all}
          </Link>

          <div className="mt-10 flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-night text-snow">
              <feature.icon size={26} />
            </span>
            <h1 className="nb-h2">{copy.title}</h1>
          </div>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate">{copy.longDescription}</p>

          {copy.tags.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {copy.tags.map((tag) => (
                <li key={tag} className="rounded-lg border border-line bg-paper px-3 py-1.5 text-sm">
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-14 grid gap-12 border-t border-line pt-12 md:grid-cols-2">
            <div>
              <h2 className="nb-h3">{c.get}</h2>
              <ul className="mt-5 space-y-3">
                {copy.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-flame" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="nb-h3">{c.how}</h2>
              <ol className="mt-5 space-y-3">
                {copy.howItWorks.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="font-display text-lg font-bold leading-6 text-flame">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap gap-3">
            <Link href="/register" className="nb-btn nb-btn--primary">
              {c.start}
            </Link>
            <Link href="/pricing" className="nb-btn nb-btn--ghost">
              {c.pricing}
            </Link>
          </div>
        </article>
      </div>
    </>
  )
}
