import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import HeroBoard from '@/components/landing/HeroBoard'
import { getLang } from '@/lib/i18n/server'

const COPY = {
  it: {
    title: 'Il tuo nome merita un piano editoriale.',
    lede: "Nebrandia tiene insieme chi sei, cosa pubblichi e cosa funziona. Definisci il tuo brand, pianifica la settimana, scrivi con l'AI e leggi i numeri di Instagram, TikTok e YouTube in un solo posto.",
    primary: 'Crea il tuo brand kit',
    secondary: 'Guarda come funziona',
    note: 'Piano Free per sempre. Nessuna carta richiesta.',
  },
  en: {
    title: 'Your name deserves an editorial plan.',
    lede: 'Nebrandia keeps who you are, what you publish and what works in one place. Define your brand, plan the week, write with AI and read your Instagram, TikTok and YouTube numbers side by side.',
    primary: 'Build your brand kit',
    secondary: 'See how it works',
    note: 'Free plan forever. No card required.',
  },
}

export default async function HeroSection() {
  const lang = await getLang()
  const c = COPY[lang]
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      {/* Due campi di colore presi dal nastro del logo: ciano dietro la board, arancio che la sfiora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[560px] w-[760px] rounded-[48%] bg-tide/25 blur-3xl dark:bg-tide/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[18%] top-[58%] h-[260px] w-[420px] rounded-[48%] bg-flame/20 blur-3xl"
      />

      <div className="nb-container relative grid items-center gap-14 xl:grid-cols-12 xl:gap-12">
        <div className="xl:col-span-5">
          <h1 className="nb-h1 nb-rise max-w-[12ch]">{c.title}</h1>
          <p className="nb-lede mt-7 nb-rise" style={{ animationDelay: '120ms' }}>
            {c.lede}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3 nb-rise" style={{ animationDelay: '220ms' }}>
            <Link href="/register" className="nb-btn nb-btn--primary">
              {c.primary}
              <ArrowRight size={18} className="nb-btn__icon" />
            </Link>
            <Link href="/#prodotto" className="nb-btn nb-btn--ghost">
              {c.secondary}
            </Link>
          </div>
          <p className="mt-5 text-sm text-slate nb-rise" style={{ animationDelay: '300ms' }}>
            {c.note}
          </p>
        </div>

        <div className="xl:col-span-7 nb-rise max-w-3xl xl:max-w-none" style={{ animationDelay: '200ms' }}>
          <HeroBoard lang={lang} />
        </div>
      </div>
    </section>
  )
}
