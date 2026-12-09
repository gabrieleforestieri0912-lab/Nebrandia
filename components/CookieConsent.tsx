'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { CONSENT_EVENT, readConsent, writeConsent } from '@/lib/consent'

export default function CookieConsent() {
  const pathname = usePathname()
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
      aria-label="Preferenze cookie"
      className="nb-rise fixed z-[60] bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-sm rounded-2xl bg-ink text-mist p-5 shadow-[0_24px_60px_-20px_rgba(23,20,43,0.8)]"
    >
      <p className="text-sm leading-relaxed text-mist/80">
        Usiamo cookie tecnici per farti accedere e, solo se accetti, Google Analytics per capire come migliorare il prodotto.{' '}
        <Link href="/cookie" className="text-mist underline underline-offset-2 hover:text-wisteria transition-colors">
          Cookie policy
        </Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button onClick={() => choose('rejected')} className="nb-btn h-10 flex-1 border border-white/15 text-mist hover:bg-white/10 hover:border-white/30">
          Solo necessari
        </button>
        <button onClick={() => choose('accepted')} className="nb-btn nb-btn--light h-10 flex-1">
          Accetta
        </button>
      </div>
    </div>
  )
}
