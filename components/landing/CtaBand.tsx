import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CtaBand() {
  return (
    <section className="nb-section pt-0">
      <div className="nb-container">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-coral px-6 py-14 text-white sm:px-12 sm:py-20">
          <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            className="pointer-events-none absolute -right-16 -bottom-24 h-[420px] w-[420px] text-white/15"
          >
            <path d="M80 330V70l240 260V70" fill="none" stroke="currentColor" strokeWidth="40" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="relative max-w-2xl">
            <h2 className="nb-h2">Il primo brand kit richiede dieci minuti.</h2>
            <p className="mt-5 text-lg text-white/85 leading-relaxed">
              Rispondi alle domande, ottieni posizionamento, tono e pilastri. Poi riempi la prima settimana del calendario.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/register" className="nb-btn nb-btn--ink">
                Inizia gratis
                <ArrowRight size={18} className="nb-btn__icon" />
              </Link>
              <Link href="/pricing" className="nb-btn border border-white/40 text-white hover:bg-white/10 hover:border-white">
                Confronta i piani
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
