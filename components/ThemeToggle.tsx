'use client'

import { useSyncExternalStore } from 'react'
import { applyTheme, currentTheme, subscribeTheme, type Theme } from '@/lib/theme'
import { useLanguage } from '@/context/LanguageContext'

const getServerTheme = (): Theme => 'light'

export function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, getServerTheme)
  return { theme, setTheme: (t: Theme) => applyTheme(t), toggle: () => applyTheme(theme === 'dark' ? 'light' : 'dark') }
}

/** Interruttore sole/luna: il disco scorre e l'icona ruota mentre cambia il tema. */
export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const { language } = useLanguage()
  const dark = theme === 'dark'
  const label =
    language === 'it'
      ? dark ? 'Passa al tema chiaro' : 'Passa al tema scuro'
      : dark ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`group relative inline-flex h-9 w-[3.75rem] shrink-0 items-center rounded-full border border-line bg-paper transition-colors hover:border-ink/40 ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full shadow-sm transition-[left,background-color] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          dark ? 'left-[calc(100%-1.9rem)] bg-tide' : 'left-[0.2rem] bg-flame'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className={`h-4 w-4 text-white transition-transform duration-500 ${dark ? '-rotate-[25deg]' : 'rotate-0'} group-hover:scale-110`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {dark ? (
            <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="currentColor" stroke="none" />
          ) : (
            <>
              <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
              <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
            </>
          )}
        </svg>
      </span>
    </button>
  )
}
