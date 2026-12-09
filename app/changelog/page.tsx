import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import { changelogByLang, KIND_LABEL, type ChangeKind } from '@/lib/changelog-data'
import { getLang } from '@/lib/i18n/server'

const COPY = {
  it: { title: 'Novità', lede: 'Cosa cambia in Nebrandia, versione per versione.', description: 'Tutte le novità di Nebrandia: nuove funzioni, miglioramenti e correzioni, versione per versione.', locale: 'it-IT' },
  en: { title: 'What’s new', lede: 'What changes in Nebrandia, release by release.', description: 'Everything new in Nebrandia: features, improvements and fixes, release by release.', locale: 'en-GB' },
}

export async function generateMetadata(): Promise<Metadata> {
  const c = COPY[await getLang()]
  return { title: c.title, description: c.description, alternates: { canonical: '/changelog' } }
}

const kindStyle: Record<ChangeKind, string> = {
  new: 'bg-flame text-white',
  improved: 'bg-tide/20 text-ink',
  removed: 'bg-ink text-mist',
  fixed: 'border border-line text-ink',
}

export default async function ChangelogPage() {
  const lang = await getLang()
  const c = COPY[lang]
  const fmt = (iso: string) =>
    new Date(iso + 'T12:00:00').toLocaleDateString(c.locale, { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <>
      <main className="nb-page min-h-screen pt-32 pb-24">
        <div className="nb-container max-w-5xl">
          <h1 className="nb-h1">{c.title}</h1>
          <p className="nb-lede mt-6">{c.lede}</p>

          <ol className="mt-16 border-t border-line">
            {changelogByLang[lang].map((entry) => (
              <li key={entry.version} className="grid gap-6 border-b border-line py-12 md:grid-cols-[200px_1fr] md:gap-12">
                <div className="md:sticky md:top-24 md:self-start">
                  <p className="font-display text-3xl font-bold tracking-tight">v{entry.version}</p>
                  <time dateTime={entry.date} className="mt-1 block text-sm text-slate">
                    {fmt(entry.date)}
                  </time>
                </div>
                <div>
                  <h2 className="nb-h3 text-2xl">{entry.title}</h2>
                  <p className="mt-3 max-w-2xl leading-relaxed text-slate">{entry.summary}</p>
                  <ul className="mt-7 space-y-3.5">
                    {entry.changes.map((ch) => (
                      <li key={ch.text} className="grid grid-cols-[96px_1fr] items-start gap-4">
                        <span className={`justify-self-start rounded-md px-2 py-0.5 text-xs font-medium ${kindStyle[ch.kind]}`}>
                          {KIND_LABEL[lang][ch.kind]}
                        </span>
                        <span className="leading-relaxed">{ch.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </main>
      <Footer />
    </>
  )
}
