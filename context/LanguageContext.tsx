'use client'

import { createContext, useContext, useState, ReactNode, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import itTranslations from '@/lib/i18n/it.json'
import enTranslations from '@/lib/i18n/en.json'
import { persistLangCookie, type Lang } from '@/lib/i18n/config'

type Language = Lang

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string, params?: Record<string, string | number>) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const translations: Record<Language, Record<string, any>> = {
  it: itTranslations,
  en: enTranslations,
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function lookup(dict: Record<string, any>, keys: string[]): unknown {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let value: any = dict
  for (const k of keys) value = value?.[k]
  return value
}

export function LanguageProvider({ children, initialLanguage }: { children: ReactNode; initialLanguage: Language }) {
  const router = useRouter()
  const [language, setLanguageState] = useState<Language>(initialLanguage)

  /** Cambio esplicito dal workspace: salva il cookie e ridisegna anche i Server Components. */
  const setLanguage = useCallback(
    (lang: Language) => {
      setLanguageState(lang)
      persistLangCookie(lang)
      document.documentElement.lang = lang
      router.refresh()
    },
    [router]
  )

  const t = useCallback(
    (key: string, params?: Record<string, string | number>): string => {
      const keys = key.split('.')
      let value = lookup(translations[language], keys)
      if (typeof value !== 'string') {
        const fallback = lookup(translations.it, keys)
        value = typeof fallback === 'string' ? fallback : key
      }
      let out = value as string
      if (params) {
        out = out.replace(/\{(\w+)\}/g, (_: string, param: string) => params[param]?.toString() || `{${param}}`)
      }
      return out
    },
    [language]
  )

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

/** Sceglie il testo nella lingua attiva: `const tx = useTx(); tx({ it: '…', en: '…' })`. */
export function useTx() {
  const { language } = useLanguage()
  return useCallback(<T,>(variants: { it: T; en: T }): T => variants[language], [language])
}
