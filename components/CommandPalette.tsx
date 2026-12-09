'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Search, LayoutDashboard, BarChart3, Lightbulb, FileText, Link2, Sparkles, Settings, Command, Fingerprint, CalendarDays, Send } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useLanguage } from '@/context/LanguageContext'

interface Action {
  id: string
  label: { it: string; en: string }
  icon: any
  href: string
}

const actions: Action[] = [
  { id: 'dashboard', label: { it: 'Dashboard', en: 'Dashboard' }, icon: LayoutDashboard, href: '/dashboard' },
  { id: 'brand', label: { it: 'Brand kit', en: 'Brand kit' }, icon: Fingerprint, href: '/dashboard/brand' },
  { id: 'calendar', label: { it: 'Calendario editoriale', en: 'Editorial calendar' }, icon: CalendarDays, href: '/dashboard/calendar' },
  { id: 'publish', label: { it: 'Pubblica', en: 'Publish' }, icon: Send, href: '/dashboard/publish' },
  { id: 'analytics', label: { it: 'Analytics', en: 'Analytics' }, icon: BarChart3, href: '/dashboard/analytics' },
  { id: 'strategy', label: { it: 'Strategia', en: 'Strategy' }, icon: Lightbulb, href: '/dashboard/strategy' },
  { id: 'content', label: { it: 'Studio AI', en: 'AI studio' }, icon: FileText, href: '/dashboard/tools/content-generator' },
  { id: 'connect', label: { it: 'Profili collegati', en: 'Connected profiles' }, icon: Link2, href: '/dashboard/connect' },
  { id: 'analyze', label: { it: 'Analizza profilo', en: 'Profile analysis' }, icon: Sparkles, href: '/dashboard/analyze' },
  { id: 'settings', label: { it: 'Impostazioni', en: 'Settings' }, icon: Settings, href: '/settings' },
]

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const { language } = useLanguage()
  const en = language === 'en'

  const filtered = query
    ? actions.filter(a => a.label[language].toLowerCase().includes(query.toLowerCase()))
    : actions

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault()
      setOpen(prev => !prev)
    }
    if (e.key === 'Escape') {
      setOpen(false)
    }
  }, [])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- azzera la ricerca alla chiusura
      setQuery('')
    }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]" onClick={() => setOpen(false)}>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-lg bg-paper border border-line rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="group flex items-center gap-3 px-4 py-3 border-b border-ink/10 bg-ink/[0.02] transition-colors focus-within:bg-ink/[0.05] focus-within:border-flame/30">
          <Search size={18} className="text-slate transition-colors group-focus-within:text-flame" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0) }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIndex(i => Math.min(i + 1, filtered.length - 1)) }
              if (e.key === 'ArrowUp') { e.preventDefault(); setSelectedIndex(i => Math.max(i - 1, 0)) }
              if (e.key === 'Enter' && filtered[selectedIndex]) {
                router.push(filtered[selectedIndex].href)
                setOpen(false)
              }
            }}
            placeholder={en ? 'Where do you want to go?' : 'Dove vuoi andare?'}
            aria-label={en ? 'Search' : 'Cerca'}
            className="flex-1 bg-transparent text-ink placeholder-slate focus:outline-none text-lg caret-flame selection:bg-flame/30"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 bg-ink/5 rounded text-xs text-slate">
            <Command size={12} />K
          </kbd>
        </div>
        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 && (
            <p className="text-center text-slate py-8">{en ? `Nothing matches “${query}”` : `Nessun risultato per “${query}”`}</p>
          )}
          {filtered.map((action, index) => (
            <button
              key={action.id}
              onClick={() => { router.push(action.href); setOpen(false) }}
              onMouseEnter={() => setSelectedIndex(index)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                index === selectedIndex ? 'bg-flame/10 text-ink' : 'text-slate hover:text-ink hover:bg-ink/5'
              }`}
            >
              <action.icon size={18} />
              <span>{action.label[language]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
