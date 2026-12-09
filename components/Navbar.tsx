'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import Logo from '@/components/brand/Logo'
import ThemeToggle from '@/components/ThemeToggle'
import { useLanguage } from '@/context/LanguageContext'

const LINKS = {
  it: [
    { href: '/#prodotto', label: 'Prodotto' },
    { href: '/#metodo', label: 'Metodo' },
    { href: '/pricing', label: 'Prezzi' },
    { href: '/changelog', label: 'Novità' },
    { href: '/help', label: 'Aiuto' },
  ],
  en: [
    { href: '/#prodotto', label: 'Product' },
    { href: '/#metodo', label: 'Method' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/changelog', label: "What's new" },
    { href: '/help', label: 'Help' },
  ],
}

const COPY = {
  it: { main: 'Principale', dashboard: 'Apri la dashboard', settings: 'Impostazioni account', login: 'Accedi', start: 'Inizia gratis', open: 'Apri menu', close: 'Chiudi menu', home: 'Nebrandia, torna alla home' },
  en: { main: 'Main', dashboard: 'Open dashboard', settings: 'Account settings', login: 'Log in', start: 'Start free', open: 'Open menu', close: 'Close menu', home: 'Nebrandia, back to home' },
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { user, loading } = useAuth()
  const { language } = useLanguage()
  const links = LINKS[language]
  const c = COPY[language]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
          scrolled || open ? 'bg-mist/90 backdrop-blur-md shadow-[0_1px_0_var(--nb-line)]' : 'bg-transparent'
        }`}
      >
        <div className="nb-container flex h-16 items-center justify-between gap-6">
          <Logo label={c.home} />

          <nav aria-label={c.main} className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="nb-link text-[0.95rem] text-ink/75 hover:text-ink">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle className="mr-1" />
            {loading ? (
              <div className="hidden md:block h-10 w-28 rounded-xl bg-line/60 animate-pulse" />
            ) : user ? (
              <>
                <Link href="/dashboard" className="nb-btn nb-btn--ink h-10 hidden sm:inline-flex">
                  {c.dashboard}
                  <ArrowRight size={16} className="nb-btn__icon" />
                </Link>
                <Link
                  href="/settings"
                  aria-label={c.settings}
                  className="h-10 w-10 rounded-full overflow-hidden bg-tide text-ink grid place-items-center font-display font-bold ring-2 ring-transparent hover:ring-flame transition-all"
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt="" className="h-full w-full object-cover" />
                  ) : (
                    user.name?.charAt(0)?.toUpperCase() || 'N'
                  )}
                </Link>
              </>
            ) : (
              <>
                <Link href="/login" className="nb-link hidden md:inline-block mx-3 text-[0.95rem] text-ink/80 hover:text-ink">
                  {c.login}
                </Link>
                <Link href="/register" className="nb-btn nb-btn--primary h-10 hidden sm:inline-flex">
                  {c.start}
                </Link>
              </>
            )}
            <button
              className="lg:hidden h-10 w-10 grid place-items-center rounded-xl text-ink hover:bg-paper transition-colors"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? c.close : c.open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-mist lg:hidden"
          >
            <nav aria-label="Mobile" className="nb-container pt-6 pb-10 flex h-full flex-col">
              <ul className="divide-y divide-line">
                {links.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + i * 0.05, duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between py-4 font-display text-3xl font-bold tracking-tight text-ink hover:text-flame transition-colors"
                    >
                      {l.label}
                      <ArrowRight className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto grid gap-3">
                {user ? (
                  <Link href="/dashboard" onClick={() => setOpen(false)} className="nb-btn nb-btn--ink">
                    {c.dashboard}
                  </Link>
                ) : (
                  <>
                    <Link href="/register" onClick={() => setOpen(false)} className="nb-btn nb-btn--primary">
                      {c.start}
                    </Link>
                    <Link href="/login" onClick={() => setOpen(false)} className="nb-btn nb-btn--ghost">
                      {c.login}
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
