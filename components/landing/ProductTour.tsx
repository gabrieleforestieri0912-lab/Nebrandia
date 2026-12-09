'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'

type TabId = 'brand' | 'calendario' | 'studio' | 'analytics'

const tabs: { id: TabId; label: string; title: string; body: string; points: string[]; href: string }[] = [
  {
    id: 'brand',
    label: 'Brand kit',
    title: 'Chi sei, scritto una volta sola.',
    body: 'Il brand kit raccoglie posizionamento, pubblico, tono di voce e pilastri. Tutti gli altri strumenti lo leggono, così non ripeti mai il contesto.',
    points: ['Frase di posizionamento guidata', 'Tono di voce su quattro assi', 'Bio pronte per ogni piattaforma'],
    href: '/dashboard/brand',
  },
  {
    id: 'calendario',
    label: 'Calendario',
    title: 'La settimana, vista dall’alto.',
    body: 'Idee, bozze e contenuti programmati nello stesso calendario. Filtra per piattaforma o pilastro e capisci dove stai pubblicando troppo, o troppo poco.',
    points: ['Vista mese con stati del contenuto', 'Archivio idee sempre a portata', 'Equilibrio dei pilastri a colpo d’occhio'],
    href: '/dashboard/calendar',
  },
  {
    id: 'studio',
    label: 'Studio AI',
    title: 'Una prima bozza che suona come te.',
    body: 'Hook, caption, script e piani settimanali generati a partire dal tuo brand kit e dai contenuti che hanno funzionato di più.',
    points: ['Hook, caption e script', 'Piano editoriale settimanale', 'Chat con i tuoi dati'],
    href: '/dashboard/tools/content-generator',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    title: 'Numeri letti per pilastro, non per vanità.',
    body: 'Collega i tuoi profili e scopri quali temi fanno crescere il pubblico. Ogni lunedì ricevi un report con tre azioni concrete.',
    points: ['Instagram, TikTok e YouTube', 'Storico e contenuti migliori', 'Strategia aggiornata ogni settimana'],
    href: '/dashboard/analytics',
  },
]

function BrandPreview() {
  const axes = [
    { l: 'Formale', r: 'Colloquiale', v: 72 },
    { l: 'Serio', r: 'Ironico', v: 58 },
    { l: 'Prudente', r: 'Netto', v: 80 },
    { l: 'Tecnico', r: 'Semplice', v: 64 },
  ]
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-mist/50">Posizionamento</p>
        <p className="mt-2 font-display text-2xl font-semibold leading-snug tracking-tight">
          Aiuto i freelance creativi a farsi pagare il giusto, senza sembrare venditori.
        </p>
      </div>
      <div className="space-y-3.5">
        {axes.map((a) => (
          <div key={a.l}>
            <div className="mb-1.5 flex justify-between text-xs text-mist/55">
              <span>{a.l}</span>
              <span>{a.r}</span>
            </div>
            <div className="relative h-1.5 rounded-full bg-white/10">
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: `${a.v}%` }}
                transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                className="absolute inset-y-0 left-0 rounded-full bg-wisteria"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {['Prezzi e preventivi', 'Dietro le quinte', 'Errori da evitare'].map((p) => (
          <span key={p} className="rounded-lg border border-white/15 px-3 py-1.5 text-sm">
            {p}
          </span>
        ))}
      </div>
    </div>
  )
}

function CalendarPreview() {
  const marks: Record<number, string> = { 2: 'bg-coral', 4: 'bg-wisteria', 5: 'bg-coral', 9: 'bg-mist', 11: 'bg-coral', 12: 'bg-wisteria', 16: 'bg-coral', 18: 'bg-mist', 19: 'bg-wisteria', 23: 'bg-coral', 25: 'bg-wisteria', 26: 'bg-coral', 30: 'bg-mist' }
  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between">
        <p className="font-display text-2xl font-semibold tracking-tight">Dicembre</p>
        <p className="text-xs text-mist/55">13 contenuti</p>
      </div>
      <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] text-mist/45">
        {['L', 'M', 'M', 'G', 'V', 'S', 'D'].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
        <span aria-hidden="true" />
        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
          <motion.span
            key={d}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: d * 0.012 }}
            className={`relative aspect-square rounded-md pt-1 text-mist/70 ${d === 8 ? 'ring-1 ring-coral' : 'bg-white/[0.04]'}`}
          >
            {d}
            {marks[d] && <span className={`absolute bottom-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full ${marks[d]}`} />}
          </motion.span>
        ))}
      </div>
    </div>
  )
}

function StudioPreview() {
  const hooks = [
    'Il preventivo più basso non ti fa vincere il cliente. Ti fa perdere il prossimo.',
    'Tre frasi che uso quando un cliente mi chiede lo sconto.',
    'Ho alzato i prezzi del 30% e ho perso un solo cliente. Ecco perché.',
  ]
  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white/[0.06] px-4 py-3 text-sm text-mist/70">
        Hook per un carosello sui preventivi, pilastro &laquo;Prezzi e preventivi&raquo;
      </div>
      <ul className="space-y-2.5">
        {hooks.map((h, i) => (
          <motion.li
            key={h}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.18, duration: 0.4 }}
            className="group flex gap-3 rounded-xl border border-white/10 px-4 py-3 text-[0.95rem] leading-snug hover:border-wisteria/60 hover:bg-white/[0.04] transition-colors"
          >
            <span className="font-display font-bold text-wisteria">{i + 1}</span>
            {h}
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

function AnalyticsPreview() {
  const rows = [
    { p: 'Prezzi e preventivi', v: 92, n: '+412' },
    { p: 'Errori da evitare', v: 61, n: '+268' },
    { p: 'Dietro le quinte', v: 28, n: '+121' },
  ]
  return (
    <div>
      <p className="text-xs text-mist/50">Nuovi follower per pilastro, ultimi 30 giorni</p>
      <ul className="mt-5 space-y-5">
        {rows.map((r, i) => (
          <li key={r.p}>
            <div className="mb-2 flex items-baseline justify-between">
              <span className="text-sm">{r.p}</span>
              <span className="font-display text-lg font-bold tracking-tight">{r.n}</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${r.v}%` }}
                transition={{ delay: i * 0.12, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                className={`h-full rounded-full ${i === 0 ? 'bg-coral' : 'bg-wisteria'}`}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-mist/60">Dati di esempio. Con i tuoi profili collegati vedi i tuoi.</p>
    </div>
  )
}

const previews: Record<TabId, () => React.ReactElement> = {
  brand: BrandPreview,
  calendario: CalendarPreview,
  studio: StudioPreview,
  analytics: AnalyticsPreview,
}

export default function ProductTour() {
  const [active, setActive] = useState<TabId>('brand')
  const tab = tabs.find((t) => t.id === active)!
  const Preview = previews[active]

  return (
    <section id="prodotto" className="nb-dark nb-section scroll-mt-16">
      <div className="nb-container">
        <div className="max-w-2xl">
          <h2 className="nb-h2">Tutto quello che serve a un personal brand. Niente di più.</h2>
          <p className="mt-5 text-mist/65 leading-relaxed">
            Quattro strumenti che si parlano tra loro, invece di dieci app che non si conoscono.
          </p>
        </div>

        <div role="tablist" aria-label="Strumenti di Nebrandia" className="mt-12 flex gap-1 overflow-x-auto border-b border-white/10">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setActive(t.id)}
              className={`relative shrink-0 px-4 py-3.5 text-[0.95rem] transition-colors ${
                active === t.id ? 'text-mist' : 'text-mist/50 hover:text-mist/85'
              }`}
            >
              {t.label}
              {active === t.id && (
                <motion.span layoutId="tour-underline" className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-coral" />
              )}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id + '-copy'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-5"
            >
              <h3 className="font-display text-3xl font-bold leading-tight tracking-tight">{tab.title}</h3>
              <p className="mt-4 text-mist/70 leading-relaxed">{tab.body}</p>
              <ul className="mt-7 space-y-3">
                {tab.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-mist/85">
                    <Check size={18} className="mt-0.5 shrink-0 text-coral" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link href={tab.href} className="nb-btn nb-btn--light mt-9">
                Prova {tab.label.toLowerCase()}
                <ArrowRight size={17} className="nb-btn__icon" />
              </Link>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id + '-preview'}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-7 rounded-2xl border border-white/10 bg-ink-2 p-6 sm:p-8"
            >
              <Preview />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
