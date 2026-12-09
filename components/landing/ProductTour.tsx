'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import type { Lang } from '@/lib/i18n/config'

type TabId = 'brand' | 'calendario' | 'studio' | 'analytics'
type Tab = { id: TabId; label: string; title: string; body: string; points: string[]; href: string; cta: string }

const TABS: Record<Lang, Tab[]> = {
  it: [
    {
      id: 'brand',
      label: 'Brand kit',
      title: 'Chi sei, scritto una volta sola.',
      body: 'Il brand kit raccoglie posizionamento, pubblico, tono di voce e pilastri. Tutti gli altri strumenti lo leggono, così non ripeti mai il contesto.',
      points: ['Frase di posizionamento guidata', 'Tono di voce su quattro assi', 'Bio pronte per ogni piattaforma'],
      href: '/dashboard/brand',
      cta: 'Prova il brand kit',
    },
    {
      id: 'calendario',
      label: 'Calendario',
      title: 'La settimana, vista dall’alto.',
      body: 'Idee, bozze e contenuti programmati nello stesso calendario. Filtra per piattaforma o pilastro e capisci dove stai pubblicando troppo, o troppo poco.',
      points: ['Vista mese con stati del contenuto', 'Archivio idee sempre a portata', 'Equilibrio dei pilastri a colpo d’occhio'],
      href: '/dashboard/calendar',
      cta: 'Prova il calendario',
    },
    {
      id: 'studio',
      label: 'Studio AI',
      title: 'Una prima bozza che suona come te.',
      body: 'Hook, caption, script e piani settimanali generati a partire dal tuo brand kit e dai contenuti che hanno funzionato di più.',
      points: ['Hook, caption e script', 'Piano editoriale settimanale', 'Chat con i tuoi dati'],
      href: '/dashboard/tools/content-generator',
      cta: 'Prova lo studio AI',
    },
    {
      id: 'analytics',
      label: 'Analytics',
      title: 'Numeri letti per pilastro, non per vanità.',
      body: 'Collega i tuoi profili e scopri quali temi fanno crescere il pubblico. Ogni lunedì ricevi un report con tre azioni concrete.',
      points: ['Instagram, TikTok e YouTube', 'Storico e contenuti migliori', 'Strategia aggiornata ogni settimana'],
      href: '/dashboard/analytics',
      cta: 'Prova gli analytics',
    },
  ],
  en: [
    {
      id: 'brand',
      label: 'Brand kit',
      title: 'Who you are, written down once.',
      body: 'The brand kit holds your positioning, audience, tone of voice and content pillars. Every other tool reads it, so you never repeat the context.',
      points: ['Guided positioning statement', 'Tone of voice on four axes', 'Ready-made bios for every platform'],
      href: '/dashboard/brand',
      cta: 'Try the brand kit',
    },
    {
      id: 'calendario',
      label: 'Calendar',
      title: 'Your week, from above.',
      body: 'Ideas, drafts and scheduled posts in the same calendar. Filter by platform or pillar and see where you post too much, or too little.',
      points: ['Month view with post status', 'Idea backlog always at hand', 'Pillar balance at a glance'],
      href: '/dashboard/calendar',
      cta: 'Try the calendar',
    },
    {
      id: 'studio',
      label: 'AI studio',
      title: 'A first draft that sounds like you.',
      body: 'Hooks, captions, scripts and weekly plans generated from your brand kit and the posts that performed best.',
      points: ['Hooks, captions and scripts', 'Weekly editorial plan', 'Chat with your own data'],
      href: '/dashboard/tools/content-generator',
      cta: 'Try the AI studio',
    },
    {
      id: 'analytics',
      label: 'Analytics',
      title: 'Numbers read by pillar, not by vanity.',
      body: 'Connect your profiles and find out which topics grow your audience. Every Monday you get a report with three concrete actions.',
      points: ['Instagram, TikTok and YouTube', 'History and top posts', 'Strategy refreshed every week'],
      href: '/dashboard/analytics',
      cta: 'Try analytics',
    },
  ],
}

const COPY = {
  it: {
    title: 'Tutto quello che serve a un personal brand. Niente di più.',
    lede: 'Quattro strumenti che si parlano tra loro, invece di dieci app che non si conoscono.',
    tablist: 'Strumenti di Nebrandia',
    positioning: 'Posizionamento',
    statement: 'Aiuto i freelance creativi a farsi pagare il giusto, senza sembrare venditori.',
    axes: [['Formale', 'Colloquiale'], ['Serio', 'Ironico'], ['Prudente', 'Netto'], ['Tecnico', 'Semplice']],
    pillars: ['Prezzi e preventivi', 'Dietro le quinte', 'Errori da evitare'],
    month: 'Dicembre',
    monthCount: '13 contenuti',
    weekdays: ['L', 'M', 'M', 'G', 'V', 'S', 'D'],
    prompt: 'Hook per un carosello sui preventivi, pilastro «Prezzi e preventivi»',
    hooks: [
      'Il preventivo più basso non ti fa vincere il cliente. Ti fa perdere il prossimo.',
      'Tre frasi che uso quando un cliente mi chiede lo sconto.',
      'Ho alzato i prezzi del 30% e ho perso un solo cliente. Ecco perché.',
    ],
    growth: 'Nuovi follower per pilastro, ultimi 30 giorni',
    sample: 'Dati di esempio. Con i tuoi profili collegati vedi i tuoi.',
  },
  en: {
    title: 'Everything a personal brand needs. Nothing more.',
    lede: 'Four tools that talk to each other, instead of ten apps that have never met.',
    tablist: 'Nebrandia tools',
    positioning: 'Positioning',
    statement: 'I help creative freelancers get paid fairly, without sounding like salespeople.',
    axes: [['Formal', 'Casual'], ['Serious', 'Playful'], ['Cautious', 'Bold'], ['Technical', 'Simple']],
    pillars: ['Pricing and quotes', 'Behind the scenes', 'Mistakes to avoid'],
    month: 'December',
    monthCount: '13 posts',
    weekdays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    prompt: 'Hooks for a carousel about quotes, pillar “Pricing and quotes”',
    hooks: [
      'The cheapest quote doesn’t win you the client. It loses you the next one.',
      'Three lines I use when a client asks for a discount.',
      'I raised my prices by 30% and lost just one client. Here’s why.',
    ],
    growth: 'New followers by pillar, last 30 days',
    sample: 'Sample data. Connect your profiles to see yours.',
  },
}

type Copy = (typeof COPY)['it']

function BrandPreview({ c }: { c: Copy }) {
  const values = [72, 58, 80, 64]
  const axes = c.axes.map(([l, r], i) => ({ l, r, v: values[i] }))
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-snow/50">{c.positioning}</p>
        <p className="mt-2 font-display text-2xl font-semibold leading-snug tracking-tight">
          {c.statement}
        </p>
      </div>
      <div className="space-y-3.5">
        {axes.map((a) => (
          <div key={a.l}>
            <div className="mb-1.5 flex justify-between text-xs text-snow/55">
              <span>{a.l}</span>
              <span>{a.r}</span>
            </div>
            <div className="relative h-1.5 rounded-full bg-white/10">
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: `${a.v}%` }}
                transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                className="absolute inset-y-0 left-0 rounded-full bg-tide"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {c.pillars.map((p) => (
          <span key={p} className="rounded-lg border border-white/15 px-3 py-1.5 text-sm">
            {p}
          </span>
        ))}
      </div>
    </div>
  )
}

function CalendarPreview({ c }: { c: Copy }) {
  const marks: Record<number, string> = { 2: 'bg-flame', 4: 'bg-tide', 5: 'bg-flame', 9: 'bg-snow', 11: 'bg-flame', 12: 'bg-tide', 16: 'bg-flame', 18: 'bg-snow', 19: 'bg-tide', 23: 'bg-flame', 25: 'bg-tide', 26: 'bg-flame', 30: 'bg-snow' }
  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between">
        <p className="font-display text-2xl font-semibold tracking-tight">{c.month}</p>
        <p className="text-xs text-snow/55">{c.monthCount}</p>
      </div>
      <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] text-snow/45">
        {c.weekdays.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
        <span aria-hidden="true" />
        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
          <motion.span
            key={d}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: d * 0.012 }}
            className={`relative aspect-square rounded-md pt-1 text-snow/70 ${d === 8 ? 'ring-1 ring-flame' : 'bg-white/[0.04]'}`}
          >
            {d}
            {marks[d] && <span className={`absolute bottom-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full ${marks[d]}`} />}
          </motion.span>
        ))}
      </div>
    </div>
  )
}

function StudioPreview({ c }: { c: Copy }) {
  const hooks = c.hooks
  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white/[0.06] px-4 py-3 text-sm text-snow/70">
        {c.prompt}
      </div>
      <ul className="space-y-2.5">
        {hooks.map((h, i) => (
          <motion.li
            key={h}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.18, duration: 0.4 }}
            className="group flex gap-3 rounded-xl border border-white/10 px-4 py-3 text-[0.95rem] leading-snug hover:border-tide/60 hover:bg-white/[0.04] transition-colors"
          >
            <span className="font-display font-bold text-tide">{i + 1}</span>
            {h}
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

function AnalyticsPreview({ c }: { c: Copy }) {
  const rows = [
    { p: c.pillars[0], v: 92, n: '+412' },
    { p: c.pillars[2], v: 61, n: '+268' },
    { p: c.pillars[1], v: 28, n: '+121' },
  ]
  return (
    <div>
      <p className="text-xs text-snow/50">{c.growth}</p>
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
                className={`h-full rounded-full ${i === 0 ? 'bg-flame' : 'bg-tide'}`}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-snow/60">{c.sample}</p>
    </div>
  )
}

const previews: Record<TabId, (props: { c: Copy }) => React.ReactElement> = {
  brand: BrandPreview,
  calendario: CalendarPreview,
  studio: StudioPreview,
  analytics: AnalyticsPreview,
}

export default function ProductTour() {
  const { language } = useLanguage()
  const c = COPY[language]
  const tabs = TABS[language]
  const [active, setActive] = useState<TabId>('brand')
  const tab = tabs.find((t) => t.id === active)!
  const Preview = previews[active]

  return (
    <section id="prodotto" className="nb-dark nb-section scroll-mt-16">
      <div className="nb-container">
        <div className="max-w-2xl">
          <h2 className="nb-h2">{c.title}</h2>
          <p className="mt-5 text-snow/65 leading-relaxed">
            {c.lede}
          </p>
        </div>

        <div role="tablist" aria-label={c.tablist} className="mt-12 flex gap-1 overflow-x-auto border-b border-white/10">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setActive(t.id)}
              className={`relative shrink-0 px-4 py-3.5 text-[0.95rem] transition-colors ${
                active === t.id ? 'text-snow' : 'text-snow/50 hover:text-snow/85'
              }`}
            >
              {t.label}
              {active === t.id && (
                <motion.span layoutId="tour-underline" className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-flame" />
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
              <p className="mt-4 text-snow/70 leading-relaxed">{tab.body}</p>
              <ul className="mt-7 space-y-3">
                {tab.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-snow/85">
                    <Check size={18} className="mt-0.5 shrink-0 text-flame" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link href={tab.href} className="nb-btn nb-btn--light mt-9">
                {tab.cta}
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
              className="lg:col-span-7 rounded-2xl border border-white/10 bg-night-2 p-6 sm:p-8"
            >
              <Preview c={c} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
