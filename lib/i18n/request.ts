import type { NextRequest } from 'next/server'
import { DEFAULT_LANG, LANG_COOKIE, type Lang } from './config'

/** Lingua scelta dall'utente (cookie impostato da proxy.ts o dalle impostazioni). */
export function requestLang(req: NextRequest): Lang {
  const v = req.cookies.get(LANG_COOKIE)?.value
  return v === 'en' || v === 'it' ? v : DEFAULT_LANG
}

/** Riga da aggiungere ai prompt di sistema: l'AI risponde nella lingua del workspace. */
export function replyLanguageNote(lang: Lang) {
  return lang === 'en'
    ? '\n\nWrite every user-facing text in English, whatever language the instructions above are in.'
    : '\n\nScrivi tutti i testi rivolti all’utente in italiano.'
}
