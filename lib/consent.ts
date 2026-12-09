// Cookie consent helpers. Google Analytics is only loaded after explicit consent.
// Vercel Analytics / Speed Insights are cookieless and always on.

export type ConsentValue = 'accepted' | 'rejected'
export const CONSENT_KEY = 'nb_cookie_consent'
export const CONSENT_EVENT = 'nb-consent-change'

export function readConsent(): ConsentValue | null {
  if (typeof window === 'undefined') return null
  try {
    const v = window.localStorage.getItem(CONSENT_KEY)
    return v === 'accepted' || v === 'rejected' ? v : null
  } catch {
    return null
  }
}

export function writeConsent(value: ConsentValue) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value)
  } catch {}
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }))
}
