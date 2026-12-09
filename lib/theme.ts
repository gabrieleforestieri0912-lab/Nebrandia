export type Theme = 'light' | 'dark'
export type ThemePreference = Theme | 'system'

export const THEME_KEY = 'nb_theme'

/** Il tema scuro vale solo nello spazio di lavoro: landing e pagine pubbliche restano chiare. */
export const WORKSPACE_PATH = /^\/(dashboard|settings|chat)(\/|$)/

const inWorkspace = () => WORKSPACE_PATH.test(window.location.pathname)

/**
 * Script eseguito prima del primo paint: applica il tema salvato (o quello del sistema)
 * così la pagina non lampeggia nel tema sbagliato.
 */
export const THEME_SCRIPT = `(function(){try{if(!/^\\/(dashboard|settings|chat)(\\/|$)/.test(location.pathname)){document.documentElement.dataset.theme='light';return;}var p=localStorage.getItem('${THEME_KEY}');var d=p==='dark'||((!p||p==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';}catch(e){document.documentElement.dataset.theme='light';}})();`

export function readPreference(): ThemePreference {
  try {
    const p = localStorage.getItem(THEME_KEY)
    return p === 'light' || p === 'dark' ? p : 'system'
  } catch {
    return 'system'
  }
}

export function resolveTheme(pref: ThemePreference): Theme {
  if (pref !== 'system') return pref
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** Applica e salva il tema, con una transizione breve solo durante il cambio. */
export function applyTheme(pref: ThemePreference) {
  const root = document.documentElement
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reduce) root.classList.add('nb-theme-switching')
  root.dataset.theme = inWorkspace() ? resolveTheme(pref) : 'light'
  try {
    if (pref === 'system') localStorage.removeItem(THEME_KEY)
    else localStorage.setItem(THEME_KEY, pref)
  } catch {}
  if (!reduce) window.setTimeout(() => root.classList.remove('nb-theme-switching'), 400)
}

export function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  const onSystem = () => {
    if (readPreference() === 'system') applyTheme('system')
  }
  mq.addEventListener('change', onSystem)
  return () => {
    observer.disconnect()
    mq.removeEventListener('change', onSystem)
  }
}

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

/** Applica il tema salvato entrando nello spazio di lavoro e torna al chiaro uscendone. */
export function enterWorkspaceTheme() {
  document.documentElement.dataset.theme = resolveTheme(readPreference())
  return () => {
    document.documentElement.dataset.theme = 'light'
  }
}
