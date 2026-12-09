import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Footer from '@/components/Footer'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Chi siamo',
  description: 'Perché esiste Nebrandia e in cosa crediamo: un personal brand nasce da una promessa ripetuta con costanza.',
  alternates: { canonical: '/about' },
}

const beliefs = [
  {
    title: 'La costanza batte la viralità.',
    body: 'Un contenuto virale porta visite. Cento contenuti coerenti portano clienti. Costruiamo strumenti per la seconda strada.',
  },
  {
    title: 'L’AI scrive la bozza, tu metti la firma.',
    body: 'Lo studio AI parte dal tuo brand kit e ti restituisce una prima versione. La voce resta tua: nessun contenuto viene pubblicato senza di te.',
  },
  {
    title: 'I numeri servono a decidere.',
    body: 'Non ti mostriamo cento metriche. Ti diciamo quali temi fanno crescere il tuo pubblico e cosa fare la settimana prossima.',
  },
  {
    title: 'I tuoi dati restano tuoi.',
    body: 'Non vendiamo dati, non chiediamo le password dei social e puoi cancellare il tuo account in qualsiasi momento.',
  },
]

export default function AboutPage() {
  return (
    <>
      <main className="nb-page">
        <section className="pt-32 pb-20 md:pt-40">
          <div className="nb-container grid gap-10 lg:grid-cols-12">
            <h1 className="nb-h1 lg:col-span-8">Facciamo diventare un nome un punto di riferimento.</h1>
            <div className="lg:col-span-7 lg:col-start-1">
              <p className="nb-lede max-w-2xl">
                Nebrandia nasce in Italia da un’osservazione semplice: freelance, creator e founder sanno benissimo cosa
                fanno, ma raccontarlo ogni settimana sui social è un secondo lavoro. Abbiamo costruito il posto dove quel
                secondo lavoro diventa un metodo.
              </p>
            </div>
          </div>
        </section>

        <section className="nb-dark nb-section">
          <div className="nb-container">
            <h2 className="nb-h2 max-w-xl">In cosa crediamo</h2>
            <ul className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
              {beliefs.map((b) => (
                <li key={b.title} className="border-t border-white/15 pt-6">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{b.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-mist/65">{b.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="nb-section">
          <div className="nb-container grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="nb-h2">Parliamone.</h2>
              <p className="mt-5 max-w-lg leading-relaxed text-slate">
                Hai un’idea, una richiesta per il team o vuoi usare Nebrandia con la tua agenzia? Scrivici a{' '}
                <a href={`mailto:${SITE.email}`} className="text-ink underline decoration-coral underline-offset-4 hover:text-coral transition-colors">
                  {SITE.email}
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link href="/register" className="nb-btn nb-btn--primary">
                Prova Nebrandia
                <ArrowRight size={18} className="nb-btn__icon" />
              </Link>
              <Link href="/contact" className="nb-btn nb-btn--ghost">
                Scrivici
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
