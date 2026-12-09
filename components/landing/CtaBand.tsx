import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { getLang } from '@/lib/i18n/server'

const COPY = {
  it: {
    title: 'Il primo brand kit richiede dieci minuti.',
    body: 'Rispondi alle domande, ottieni posizionamento, tono e pilastri. Poi riempi la prima settimana del calendario.',
    primary: 'Inizia gratis',
    secondary: 'Confronta i piani',
  },
  en: {
    title: 'Your first brand kit takes ten minutes.',
    body: 'Answer the questions, get your positioning, tone and pillars. Then fill the first week of your calendar.',
    primary: 'Start free',
    secondary: 'Compare plans',
  },
}

export default async function CtaBand() {
  const c = COPY[await getLang()]
  return (
    <section className="nb-section pt-0">
      <div className="nb-container">
        <div className="group relative overflow-hidden rounded-[1.75rem] bg-night px-6 py-14 text-snow sm:px-12 sm:py-20">
          {/* Il nastro del logo, grande e tagliato dal bordo: arancio e ciano fanno da luce alla banda */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -right-24 h-[300px] w-[300px] sm:h-[440px] sm:w-[440px] md:-right-10 md:-bottom-24 opacity-90 transition-transform duration-[1200ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:-rotate-12 group-hover:scale-105"
          >
            <div className="absolute inset-[18%] rounded-full bg-flame/30 blur-3xl" />
            <div className="absolute inset-[24%] translate-x-[18%] rounded-full bg-tide/25 blur-3xl" />
            <Image src="/nebrandia-mark.webp" alt="" fill sizes="440px" className="relative object-contain" />
          </div>
          <div className="relative max-w-2xl">
            <h2 className="nb-h2 max-w-[16ch]">{c.title}</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-snow/75">{c.body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/register" className="nb-btn nb-btn--primary">
                {c.primary}
                <ArrowRight size={18} className="nb-btn__icon" />
              </Link>
              <Link href="/pricing" className="nb-btn border border-white/25 text-snow hover:border-white/60 hover:bg-white/10">
                {c.secondary}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
