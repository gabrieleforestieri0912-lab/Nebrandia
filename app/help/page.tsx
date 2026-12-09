'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ChevronDown, MessageCircle, HelpCircle, CreditCard, User, Shield, Link2, CalendarDays, type LucideIcon } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import type { Lang } from '@/lib/i18n/config'
import Link from 'next/link'

type Category = { category: string; icon: LucideIcon; questions: { q: string; a: string }[] }

const FAQS: Record<Lang, Category[]> = {
  it: [
    { category: 'Primi passi', icon: HelpCircle, questions: [
      { q: 'Come creo un account?', a: 'Clicca su «Inizia gratis» e inserisci nome, email e password. Puoi anche registrarti con Google in un clic.' },
      { q: 'Come funziona Nebrandia?', a: 'Segui il metodo in quattro passaggi: compila il brand kit, pianifica i contenuti nel calendario, scrivi le bozze con lo studio AI e collega i profili per misurare i risultati.' },
    ] },
    { category: 'Brand kit e calendario', icon: CalendarDays, questions: [
      { q: 'Dove vengono salvati brand kit e calendario?', a: 'Per ora nel tuo browser (localStorage), collegati al tuo account. Se cambi dispositivo o cancelli i dati del browser non li ritrovi: la sincronizzazione sul cloud è in arrivo.' },
      { q: 'Quanti pilastri di contenuto posso creare?', a: 'Da uno a cinque. Ne consigliamo tre: abbastanza per variare, pochi abbastanza per essere riconoscibile.' },
      { q: 'Il calendario pubblica i contenuti al posto mio?', a: 'No. Il calendario serve a pianificare e a tenere traccia dello stato di ogni contenuto. La pubblicazione resta sulle singole piattaforme.' },
    ] },
    { category: 'Account', icon: User, questions: [
      { q: 'Come cambio la password?', a: 'Vai su Impostazioni › Sicurezza, inserisci la password attuale e quella nuova.' },
      { q: 'Come cambio lingua o tema?', a: 'Dalle impostazioni del tuo workspace. La lingua di partenza dipende da dove ti colleghi; il tema segue quello del tuo dispositivo finché non lo cambi.' },
      { q: 'Posso cancellare il mio account?', a: 'Sì, scrivici e lo cancelliamo. Tutti i tuoi dati vengono eliminati in modo definitivo.' },
    ] },
    { category: 'Piani e fatturazione', icon: CreditCard, questions: [
      { q: 'Quali piani offrite?', a: 'Free (gratis, 3 richieste AI al giorno), Pro (9,99€/mese), Business (19,99€/mese) ed Enterprise (29,99€/mese). Il confronto completo è nella pagina Prezzi.' },
      { q: 'Posso cambiare piano?', a: 'Sì, puoi passare a un piano superiore o inferiore in qualsiasi momento dalle impostazioni.' },
    ] },
    { category: 'Piattaforme', icon: Link2, questions: [
      { q: 'Quali piattaforme supportate?', a: 'Instagram, TikTok e YouTube, con analytics e strategia personalizzata.' },
      { q: 'Come collego i miei profili?', a: 'Vai su Dashboard › Connetti, scegli la piattaforma e segui le istruzioni.' },
    ] },
    { category: 'Dati e privacy', icon: Shield, questions: [
      { q: 'Ogni quanto si aggiornano i dati?', a: 'Ogni volta che avvii un’analisi, più un aggiornamento automatico periodico.' },
      { q: 'Come vengono usati i miei dati?', a: 'Solo per generare analytics e strategie nel tuo workspace. Non li vendiamo e non salviamo le password dei social. I dettagli sono nella Privacy policy.' },
      { q: 'Potete eliminare i miei dati?', a: 'Sì, su richiesta eliminiamo tutti i tuoi dati entro 30 giorni.' },
    ] },
  ],
  en: [
    { category: 'Getting started', icon: HelpCircle, questions: [
      { q: 'How do I create an account?', a: 'Click “Start free” and enter your name, email and password. You can also sign up with Google in one click.' },
      { q: 'How does Nebrandia work?', a: 'Follow the four-step method: fill in your brand kit, plan posts in the calendar, draft with the AI studio and connect your profiles to measure results.' },
    ] },
    { category: 'Brand kit and calendar', icon: CalendarDays, questions: [
      { q: 'Where are my brand kit and calendar stored?', a: 'For now in your browser (localStorage), tied to your account. If you switch device or clear your browser data you won’t find them: cloud sync is on its way.' },
      { q: 'How many content pillars can I create?', a: 'One to five. We recommend three: enough variety, few enough to be recognizable.' },
      { q: 'Does the calendar publish posts for me?', a: 'No. The calendar is for planning and tracking each post’s status. Publishing stays on each platform.' },
    ] },
    { category: 'Account', icon: User, questions: [
      { q: 'How do I change my password?', a: 'Go to Settings › Security, enter your current password and the new one.' },
      { q: 'How do I change language or theme?', a: 'From your workspace settings. Your starting language depends on where you connect from; the theme follows your device until you change it.' },
      { q: 'Can I delete my account?', a: 'Yes, write to us and we’ll delete it. All your data is permanently removed.' },
    ] },
    { category: 'Plans and billing', icon: CreditCard, questions: [
      { q: 'Which plans do you offer?', a: 'Free (3 AI requests a day), Pro (€9.99/month), Business (€19.99/month) and Enterprise (€29.99/month). The full comparison is on the Pricing page.' },
      { q: 'Can I change plan?', a: 'Yes, you can upgrade or downgrade at any time from settings.' },
    ] },
    { category: 'Platforms', icon: Link2, questions: [
      { q: 'Which platforms do you support?', a: 'Instagram, TikTok and YouTube, with analytics and a personalized strategy.' },
      { q: 'How do I connect my profiles?', a: 'Go to Dashboard › Connect, pick the platform and follow the steps.' },
    ] },
    { category: 'Data and privacy', icon: Shield, questions: [
      { q: 'How often is the data refreshed?', a: 'Every time you run an analysis, plus a periodic automatic refresh.' },
      { q: 'How is my data used?', a: 'Only to generate analytics and strategies in your workspace. We don’t sell it and we don’t store your social passwords. Details are in the Privacy policy.' },
      { q: 'Can you delete my data?', a: 'Yes, on request we delete all your data within 30 days.' },
    ] },
  ],
}

const COPY = {
  it: { title: 'Centro assistenza', lede: 'Come possiamo aiutarti?', search: 'Cerca nella guida…', none: 'Nessuna risposta per questa ricerca.', notFound: 'Non hai trovato la risposta?', team: 'Scrivici: ti risponde una persona.', contact: 'Contattaci' },
  en: { title: 'Help center', lede: 'How can we help?', search: 'Search the guide…', none: 'No answers match this search.', notFound: 'Didn’t find your answer?', team: 'Write to us: a person will reply.', contact: 'Contact us' },
}


export default function HelpPage() {
  const [search, setSearch] = useState('')
  const [openFaq, setOpenFaq] = useState<string | null>(null)
  const { language } = useLanguage()
  const faqs = FAQS[language]
  const c = COPY[language]

  const filtered = search
    ? faqs.map(cat => ({
        ...cat,
        questions: cat.questions.filter(q =>
          q.q.toLowerCase().includes(search.toLowerCase()) ||
          q.a.toLowerCase().includes(search.toLowerCase())
        ),
      })).filter(cat => cat.questions.length > 0)
    : faqs

  return (
    <div className="nb-page min-h-screen pt-28 pb-16">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="nb-h2 mb-4">{c.title}</h1>
          <p className="text-slate mb-8">{c.lede}</p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate/75" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={c.search}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-line bg-paper text-ink focus:border-flame focus:ring-2 focus:ring-flame/20 outline-none transition-all"
            />
          </div>
        </div>

        <div className="space-y-8">
          {filtered.length === 0 && <p className="text-center text-slate">{c.none}</p>}
          {filtered.map((category) => (
            <div key={category.category}>
              <div className="flex items-center gap-2 mb-4">
                <category.icon className="w-5 h-5 text-flame" />
                <h2 className="text-lg font-normal text-ink">{category.category}</h2>
              </div>
              <div className="space-y-2">
                {category.questions.map((faq) => (
                  <div
                    key={faq.q}
                    className="border border-line rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === faq.q ? null : faq.q)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-mist transition-colors"
                    >
                      <span className="font-medium text-ink">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-slate/75 transition-transform ${openFaq === faq.q ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {openFaq === faq.q && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="px-4 pb-4 text-slate text-sm">{faq.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 p-8 bg-paper border border-line rounded-2xl">
          <MessageCircle className="w-8 h-8 text-flame mx-auto mb-3" />
          <h3 className="text-lg font-normal text-ink mb-2">{c.notFound}</h3>
          <p className="text-slate mb-4">{c.team}</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-flame text-white font-medium hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            {c.contact}
          </Link>
        </div>
      </div>
    </div>
  )
}
