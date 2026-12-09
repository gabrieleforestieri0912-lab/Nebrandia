'use client'

import { CONSENT_EVENT, CONSENT_KEY } from '@/lib/consent'
import { useLanguage } from '@/context/LanguageContext'

export default function CookiePrefsButton({ className = '' }: { className?: string }) {
  const { language } = useLanguage()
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
      {language === 'it' ? 'Preferenze cookie' : 'Cookie preferences'}
    </button>
  )
}
