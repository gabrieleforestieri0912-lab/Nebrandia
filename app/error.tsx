'use client'

import { TriangleAlert } from 'lucide-react'
import { useTx } from '@/context/LanguageContext'

export default function Error({ reset }: { error: Error; reset: () => void }) {
  const tx = useTx()
  return (
    <div className="nb-page min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-4 flex justify-center">
          <div className="w-16 h-16 rounded-2xl bg-flame/10 flex items-center justify-center">
            <TriangleAlert className="w-8 h-8 text-flame" />
          </div>
        </div>
        <h1 className="nb-h3">{tx({ it: 'Qualcosa è andato storto', en: 'Something went wrong' })}</h1>
        <p className="mt-3 text-slate">
          {tx({
            it: 'Si è verificato un errore imprevisto. Riprova o scrivici se il problema continua.',
            en: 'An unexpected error occurred. Try again, or write to us if it keeps happening.',
          })}
        </p>
        <button onClick={reset} className="nb-btn nb-btn--primary mt-8">
          {tx({ it: 'Riprova', en: 'Try again' })}
        </button>
      </div>
    </div>
  )
}
