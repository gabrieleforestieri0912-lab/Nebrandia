'use client'

import { CONSENT_EVENT, CONSENT_KEY } from '@/lib/consent'

export default function CookiePrefsButton({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        try {
          window.localStorage.removeItem(CONSENT_KEY)
        } catch {}
        window.dispatchEvent(new CustomEvent(CONSENT_EVENT))
      }}
    >
      Preferenze cookie
    </button>
  )
}
