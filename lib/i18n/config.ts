export type Lang = 'it' | 'en'

export const LANGS: Lang[] = ['it', 'en']
export const DEFAULT_LANG: Lang = 'it'

/** Lingua attiva. La imposta il proxy dalla posizione del visitatore, o l'utente dal suo workspace. */
export const LANG_COOKIE = 'nb_lang'
/** 'geo' = scelta automatica dal proxy, 'user' = scelta esplicita nelle impostazioni del workspace. */
export const LANG_SOURCE_COOKIE = 'nb_lang_src'

/** Paesi in cui l'italiano è lingua principale. */
const ITALIAN_COUNTRIES = new Set(['IT', 'SM', 'VA'])

export function isLang(value: unknown): value is Lang {
  return value === 'it' || value === 'en'
}

/**
 * Decide la lingua da dove si collega il visitatore: paese (header di Vercel) prima,
 * poi le lingue del browser se il paese non è noto o è multilingue (es. Svizzera).
 */
export function detectLang(country: string | null, acceptLanguage: string | null): Lang {
  if (country && ITALIAN_COUNTRIES.has(country.toUpperCase())) return 'it'
  const prefersItalian = (acceptLanguage ?? '')
    .split(',')
    .map((part) => part.trim().toLowerCase())
    .slice(0, 2)
    .some((part) => part.startsWith('it'))
  return prefersItalian ? 'it' : 'en'
}

/** Imposta la lingua dal client (workspace). Vale un anno. */
export function persistLangCookie(lang: Lang) {
  const maxAge = 60 * 60 * 24 * 365
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=${maxAge}; samesite=lax`
  document.cookie = `${LANG_SOURCE_COOKIE}=user; path=/; max-age=${maxAge}; samesite=lax`
}
