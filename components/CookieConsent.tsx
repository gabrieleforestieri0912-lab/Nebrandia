'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { CONSENT_EVENT, readConsent, writeConsent } from '@/lib/consent'
import { useLanguage } from '@/context/LanguageContext'

export default function CookieConsent() {
  const pathname = usePathname()
  const { language } = useLanguage()
  const it = language === 'it'
  // Server snapshot: 'pending' hides the banner until the client knows the stored choice.
  const consent = useSyncExternalStore(
    (cb) => {
      window.addEventListener(CONSENT_EVENT, cb)
      return () => window.removeEventListener(CONSENT_EVENT, cb)
    },
    () => readConsent() ?? 'unset',
    () => 'pending'
  )

  if (consent !== 'unset' || pathname?.startsWith('/dashboard')) return null

  const choose = (v: 'accepted' | 'rejected') => writeConsent(v)

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={it ? 'Preferenze cookie' : 'Cookie preferences'}
      className="nb-rise fixed z-[60] bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-sm rounded-2xl bg-night text-snow p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)]"
    >
      <p className="text-sm leading-relaxed text-snow/80">
        {it
          ? 'Usiamo cookie tecnici per farti accedere e, solo se accetti, Google Analytics per capire come migliorare il prodotto.'
          : 'We use technical cookies to sign you in and, only if you accept, Google Analytics to learn how to improve the product.'}{' '}
        <Link href="/cookie" className="text-snow underline underline-offset-2 hover:text-tide transition-colors">
          Cookie policy
        </Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button onClick={() => choose('rejected')} className="nb-btn h-10 flex-1 border border-white/15 text-snow hover:bg-white/10 hover:border-white/30">
          {it ? 'Solo necessari' : 'Necessary only'}
        </button>
        <button onClick={() => choose('accepted')} className="nb-btn nb-btn--light h-10 flex-1">
          {it ? 'Accetta' : 'Accept'}
        </button>
      </div>
    </div>
  )
}
