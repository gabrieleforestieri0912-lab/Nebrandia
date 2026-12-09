'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqs } from '@/lib/faq-data'

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="nb-section scroll-mt-16">
      <div className="nb-container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="nb-h2">Domande frequenti</h2>
          <p className="mt-5 max-w-sm text-slate leading-relaxed">
            Non trovi la risposta? Scrivici dal{' '}
            <Link href="/help" className="text-ink underline underline-offset-4 decoration-coral hover:text-coral transition-colors">
              centro assistenza
            </Link>{' '}
            : ti risponde una persona, non un bot.
          </p>
        </div>

        <ul className="lg:col-span-8 border-t border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="text-lg font-medium transition-colors group-hover:text-coral">{f.q}</span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        isOpen ? 'rotate-45 border-ink bg-ink text-mist' : 'border-line group-hover:border-ink'
                      }`}
                    >
                      <Plus size={16} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-slate">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
