import type { ReactNode } from 'react'
import Footer from '@/components/Footer'

export type LegalSection = { title: string; body: ReactNode }

export default function LegalDoc({ title, updated, sections }: { title: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <main className="nb-page min-h-screen pt-32 pb-24">
        <article className="nb-container max-w-3xl">
          <h1 className="nb-h2">{title}</h1>
          <p className="mt-4 text-sm text-slate">{updated}</p>
          <ol className="mt-12 space-y-10 border-t border-line pt-10">
            {sections.map((s, i) => (
              <li key={s.title}>
                <h2 className="nb-h3 mb-3">
                  <span className="mr-2 text-flame">{i + 1}.</span>
                  {s.title}
                </h2>
                <p className="text-slate leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </article>
      </main>
      <Footer />
    </>
  )
}
