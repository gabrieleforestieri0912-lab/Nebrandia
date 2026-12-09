import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Footer from '@/components/Footer'
import { SITE } from '@/lib/site'
import { getLang } from '@/lib/i18n/server'

const COPY = {
  it: {
    metaTitle: 'Chi siamo',
    metaDescription: 'Perché esiste Nebrandia e in cosa crediamo: un personal brand nasce da una promessa ripetuta con costanza.',
    title: 'Facciamo diventare un nome un punto di riferimento.',
    lede: 'Nebrandia nasce in Italia da un’osservazione semplice: freelance, creator e founder sanno benissimo cosa fanno, ma raccontarlo ogni settimana sui social è un secondo lavoro. Abbiamo costruito il posto dove quel secondo lavoro diventa un metodo.',
    beliefsTitle: 'In cosa crediamo',
    beliefs: [
      { title: 'La costanza batte la viralità.', body: 'Un contenuto virale porta visite. Cento contenuti coerenti portano clienti. Costruiamo strumenti per la seconda strada.' },
      { title: 'L’AI scrive la bozza, tu metti la firma.', body: 'Lo studio AI parte dal tuo brand kit e ti restituisce una prima versione. La voce resta tua: nessun contenuto viene pubblicato senza di te.' },
      { title: 'I numeri servono a decidere.', body: 'Non ti mostriamo cento metriche. Ti diciamo quali temi fanno crescere il tuo pubblico e cosa fare la settimana prossima.' },
      { title: 'I tuoi dati restano tuoi.', body: 'Non vendiamo dati, non chiediamo le password dei social e puoi cancellare il tuo account in qualsiasi momento.' },
    ],
    talkTitle: 'Parliamone.',
    talkBody: 'Hai un’idea, una richiesta per il team o vuoi usare Nebrandia con la tua agenzia? Scrivici a',
    try: 'Prova Nebrandia',
    write: 'Scrivici',
  },
  en: {
    metaTitle: 'About',
    metaDescription: 'Why Nebrandia exists and what we believe: a personal brand comes from a promise kept again and again.',
    title: 'We turn a name into a point of reference.',
    lede: 'Nebrandia started in Italy from a simple observation: freelancers, creators and founders know exactly what they do, but telling it on social every week is a second job. We built the place where that second job becomes a method.',
    beliefsTitle: 'What we believe',
    beliefs: [
      { title: 'Consistency beats virality.', body: 'One viral post brings visits. A hundred consistent posts bring clients. We build tools for the second path.' },
      { title: 'AI writes the draft, you sign it.', body: 'The AI studio starts from your brand kit and hands you a first version. The voice stays yours: nothing is published without you.' },
      { title: 'Numbers are for deciding.', body: 'We don’t show you a hundred metrics. We tell you which topics grow your audience and what to do next week.' },
      { title: 'Your data stays yours.', body: 'We don’t sell data, we never ask for your social passwords and you can delete your account at any time.' },
    ],
    talkTitle: 'Let’s talk.',
    talkBody: 'Have an idea, a feature request, or want to use Nebrandia with your agency? Write to us at',
    try: 'Try Nebrandia',
    write: 'Write to us',
  },
}

export async function generateMetadata(): Promise<Metadata> {
  const c = COPY[await getLang()]
  return { title: c.metaTitle, description: c.metaDescription, alternates: { canonical: '/about' } }
}

export default async function AboutPage() {
  const c = COPY[await getLang()]
  return (
    <>
      <main className="nb-page">
        <section className="pt-32 pb-20 md:pt-40">
          <div className="nb-container grid gap-10 lg:grid-cols-12">
            <h1 className="nb-h1 lg:col-span-8">{c.title}</h1>
            <div className="lg:col-span-7 lg:col-start-1">
              <p className="nb-lede max-w-2xl">{c.lede}</p>
            </div>
          </div>
        </section>

        <section className="nb-dark nb-section">
          <div className="nb-container">
            <h2 className="nb-h2 max-w-xl">{c.beliefsTitle}</h2>
            <ul className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
              {c.beliefs.map((b) => (
                <li key={b.title} className="border-t border-white/15 pt-6">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{b.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-snow/65">{b.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="nb-section">
          <div className="nb-container grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="nb-h2">{c.talkTitle}</h2>
              <p className="mt-5 max-w-lg leading-relaxed text-slate">
                {c.talkBody}{' '}
                <a href={`mailto:${SITE.email}`} className="text-ink underline decoration-flame underline-offset-4 hover:text-flame transition-colors">
                  {SITE.email}
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link href="/register" className="nb-btn nb-btn--primary">
                {c.try}
                <ArrowRight size={18} className="nb-btn__icon" />
              </Link>
              <Link href="/contact" className="nb-btn nb-btn--ghost">
                {c.write}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
