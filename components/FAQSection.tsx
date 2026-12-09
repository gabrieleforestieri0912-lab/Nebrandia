'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqsByLang } from '@/lib/faq-data'
import { useLanguage } from '@/context/LanguageContext'

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0)
  const { language } = useLanguage()
  const faqs = faqsByLang[language]
  const it = language === 'it'

  return (
    <section id="faq" className="nb-section scroll-mt-16">
      <div className="nb-container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="nb-h2">{it ? 'Domande frequenti' : 'Frequently asked questions'}</h2>
          <p className="mt-5 max-w-sm text-slate leading-relaxed">
            {it ? 'Non trovi la risposta? Scrivici dal' : 'Can’t find the answer? Write to us from the'}{' '}
            <Link href="/help" className="text-ink underline underline-offset-4 decoration-flame hover:text-flame transition-colors">
              {it ? 'centro assistenza' : 'help center'}
            </Link>
            {it ? ': ti risponde una persona, non un bot.' : '. A person answers, not a bot.'}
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
                    <span className="text-lg font-medium transition-colors group-hover:text-flame">{f.q}</span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        isOpen ? 'rotate-45 border-flame bg-flame text-white' : 'border-line group-hover:border-ink'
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
