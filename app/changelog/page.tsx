import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import { changelog } from '@/lib/changelog-data'

export const metadata: Metadata = {
  title: 'Novità',
  description: 'Tutte le novità di Nebrandia: nuove funzioni, miglioramenti e correzioni, versione per versione.',
  alternates: { canonical: '/changelog' },
}

const kindStyle: Record<string, string> = {
  Nuovo: 'bg-coral text-white',
  Migliorato: 'bg-wisteria text-ink',
  Rimosso: 'bg-ink text-mist',
  Corretto: 'border border-line text-ink',
}

const fmt = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })

export default function ChangelogPage() {
  return (
    <>
      <main className="nb-page min-h-screen pt-32 pb-24">
        <div className="nb-container max-w-5xl">
          <h1 className="nb-h1">Novità</h1>
          <p className="nb-lede mt-6">Cosa cambia in Nebrandia, versione per versione.</p>

          <ol className="mt-16 border-t border-line">
            {changelog.map((entry) => (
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
                    {entry.changes.map((c) => (
                      <li key={c.text} className="grid grid-cols-[96px_1fr] items-start gap-4">
                        <span className={`justify-self-start rounded-md px-2 py-0.5 text-xs font-medium ${kindStyle[c.kind]}`}>
                          {c.kind}
                        </span>
                        <span className="leading-relaxed">{c.text}</span>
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
