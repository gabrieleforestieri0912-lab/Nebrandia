import type { Metadata } from 'next'
import { features } from '@/lib/features-data'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CheckCircle } from 'lucide-react'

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
  return {
    title: `${feature.title} | Nebrandia`,
    description: feature.longDescription,
    alternates: { canonical: `/features/${feature.slug}` },
  }
}

export default async function FeaturePage({ params }: PageProps) {
  const { slug } = await params
  const feature = features.find((f) => f.slug === slug)

  if (!feature) return notFound()

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nebrandia.vercel.app/' },
      { '@type': 'ListItem', position: 2, name: feature.title, item: `https://nebrandia.vercel.app/features/${feature.slug}` },
    ],
  }

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Nebrandia - ${feature.title}`,
    description: feature.longDescription,
    url: `https://nebrandia.vercel.app/features/${feature.slug}`,
    provider: { '@type': 'Organization', name: 'Nebrandia', url: 'https://nebrandia.vercel.app' },
    areaServed: 'IT',
    audience: { '@type': 'Audience', audienceType: 'Social media creators and marketers' },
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
            Tutte le funzionalità
          </Link>

          <div className="mt-10 flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink text-mist">
              <feature.icon size={26} />
            </span>
            <h1 className="nb-h2">{feature.title}</h1>
          </div>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate">{feature.longDescription}</p>

          {feature.tags.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {feature.tags.map((tag) => (
                <li key={tag} className="rounded-lg border border-line bg-paper px-3 py-1.5 text-sm">
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-14 grid gap-12 border-t border-line pt-12 md:grid-cols-2">
            <div>
              <h2 className="nb-h3">Cosa ottieni</h2>
              <ul className="mt-5 space-y-3">
                {feature.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-coral" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="nb-h3">Come funziona</h2>
              <ol className="mt-5 space-y-3">
                {feature.howItWorks.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="font-display text-lg font-bold leading-6 text-coral">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap gap-3">
            <Link href="/register" className="nb-btn nb-btn--primary">
              Inizia gratis
            </Link>
            <Link href="/pricing" className="nb-btn nb-btn--ghost">
              Vedi i prezzi
            </Link>
          </div>
        </article>
      </div>
    </>
  )
}
