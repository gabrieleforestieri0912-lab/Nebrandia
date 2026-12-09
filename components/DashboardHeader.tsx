'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Search, ChevronRight, Home, CheckCircle, Info, AlertTriangle, AlertCircle, Command } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useLanguage } from '@/context/LanguageContext'
import ThemeToggle from '@/components/ThemeToggle'

interface Notification {
  id: string
  user_id: string
  text: string
  type: string
  read: boolean
  created_at: string
}

const CRUMBS: Record<string, { it: string; en: string }> = {
  '/settings': { it: 'Impostazioni', en: 'Settings' },
  '/dashboard': { it: 'Dashboard', en: 'Dashboard' },
  '/dashboard/analytics': { it: 'Analytics', en: 'Analytics' },
  '/dashboard/analytics/instagram': { it: 'Analytics Instagram', en: 'Instagram analytics' },
  '/dashboard/analytics/tiktok': { it: 'Analytics TikTok', en: 'TikTok analytics' },
  '/dashboard/analytics/youtube': { it: 'Analytics YouTube', en: 'YouTube analytics' },
  '/dashboard/publish': { it: 'Pubblica', en: 'Publish' },
  '/dashboard/strategy': { it: 'Strategia', en: 'Strategy' },
  '/dashboard/brand': { it: 'Brand kit', en: 'Brand kit' },
  '/dashboard/calendar': { it: 'Calendario editoriale', en: 'Editorial calendar' },
  '/dashboard/connect': { it: 'Connetti', en: 'Connect' },
  '/dashboard/analyze': { it: 'Analizza profilo', en: 'Profile analysis' },
  '/dashboard/auto-content': { it: 'Piano editoriale AI', en: 'AI content plan' },
  '/dashboard/tools/content-generator': { it: 'Studio AI', en: 'AI studio' },
  '/dashboard/tools': { it: 'Strumenti AI', en: 'AI tools' },
}

function getNotificationIcon(type: string) {
  switch (type) {
    case 'success': return { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/15' }
    case 'warning': return { icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-500/15' }
    case 'error': return { icon: AlertCircle, color: 'text-red-400', bg: 'bg-red-500/15' }
    default: return { icon: Info, color: 'text-flame', bg: 'bg-flame/15' }
  }
}

function formatTime(dateString: string, lang: 'it' | 'en') {
  const diff = Math.floor((Date.now() - new Date(dateString).getTime()) / 1000)
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto', style: 'short' })
  if (diff < 60) return rtf.format(0, 'second')
  if (diff < 3600) return rtf.format(-Math.floor(diff / 60), 'minute')
  if (diff < 86400) return rtf.format(-Math.floor(diff / 3600), 'hour')
  return rtf.format(-Math.floor(diff / 86400), 'day')
}

export default function DashboardHeader() {
  const pathname = usePathname()
  const { user } = useAuth()
  const { language } = useLanguage()
  const en = language === 'en'
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const notificationsRef = useRef<HTMLDivElement>(null)

  const crumbLabel = CRUMBS[pathname]?.[language] || pathname.split('/').filter(Boolean).pop() || 'Dashboard'

  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/notifications')
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      if (Array.isArray(data)) {
        setNotifications(data)
        setUnreadCount(data.filter((n: Notification) => !n.read).length)
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error)
    }
  }

  const markAsRead = async () => {
    if (unreadCount === 0) return
    try {
      const res = await fetch('/api/notifications', { method: 'PUT' })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setUnreadCount(0)
      setNotifications(prev => prev.map(n => ({ ...n, read: true })))
    } catch (error) {
      console.error('Failed to mark notifications as read:', error)
    }
  }

  useEffect(() => {
    if (user) {
      fetchNotifications()
      const interval = setInterval(fetchNotifications, 60000)
      return () => clearInterval(interval)
    }
  }, [user])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const openCommandPalette = useCallback(() => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, metaKey: true, bubbles: true }))
  }, [])

  return (
    <header className="sticky top-0 z-20 bg-paper border-b border-ink/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Breadcrumb / page title */}
        <div className="flex items-center gap-2 min-w-0">
          <Link href="/dashboard" className="flex items-center gap-1.5 text-slate hover:text-ink transition-colors flex-shrink-0" title="Home" aria-label="Home">
            <Home className="w-4 h-4" />
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate flex-shrink-0" />
          <h1 className="text-base font-normal text-ink truncate">{crumbLabel}</h1>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Search / Command palette trigger */}
          <button
            onClick={openCommandPalette}
            className="flex items-center gap-2 px-3.5 h-10 rounded-xl bg-ink/5 border border-ink/8 text-slate hover:text-ink hover:bg-ink/10 hover:border-ink/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-flame/50 focus-visible:border-flame/40 focus-visible:bg-ink/[0.08] active:scale-[0.98] transition-all text-sm sm:w-56"
            aria-label={en ? 'Search or jump to' : 'Cerca o vai a'}
          >
            <Search className="w-4 h-4 flex-shrink-0" />
            <span className="hidden sm:inline truncate">{en ? 'Search or jump to…' : 'Cerca o vai a…'}</span>
            <kbd className="ml-auto hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-ink/8 rounded-md text-[10px] text-slate">
              <Command size={10} />K
            </kbd>
          </button>

          <ThemeToggle />

          {/* Notifications */}
          <div className="relative" ref={notificationsRef}>
            <button
              onClick={() => {
                setNotificationsOpen(!notificationsOpen)
                if (!notificationsOpen) markAsRead()
              }}
              aria-label={en ? 'Notifications' : 'Notifiche'}
              className="relative p-2.5 rounded-xl bg-ink/5 border border-ink/8 hover:bg-ink/10 hover:border-ink/15 transition-all text-slate hover:text-ink"
            >
              <Bell className={`w-[18px] h-[18px] ${unreadCount > 0 ? 'text-flame' : ''}`} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                </span>
              )}
            </button>

            <AnimatePresence>
              {notificationsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-3 w-80 bg-paper border border-ink/10 rounded-2xl shadow-2xl overflow-hidden origin-top-right"
                >
                  <div className="px-5 py-3 border-b border-ink/10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-flame" />
                      <p className="text-sm font-normal text-ink">{en ? 'Notifications' : 'Notifiche'}</p>
                      {unreadCount > 0 && (
                        <span className="text-[10px] font-normal text-white bg-flame px-1.5 py-0.5 rounded-full">{unreadCount}</span>
                      )}
                    </div>
                    {notifications.length > 0 && (
                      <button onClick={() => setNotificationsOpen(false)} className="text-[10px] font-normal text-flame hover:underline">{en ? 'Close' : 'Chiudi'}</button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-ink/5">
                    {notifications.length > 0 ? (
                      notifications.map(n => {
                        const { icon: Icon, color, bg } = getNotificationIcon(n.type)
                        return (
                          <div key={n.id} className={`px-5 py-3.5 hover:bg-ink/5 ${!n.read ? 'bg-gradient-to-r from-flame/[0.06] to-transparent' : ''}`}>
                            <div className="flex gap-3">
                              <div className={`w-8 h-8 rounded-xl ${bg} flex items-center justify-center shrink-0 mt-0.5`}>
                                <Icon className={`w-4 h-4 ${color}`} />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className={`text-sm leading-snug ${!n.read ? 'font-normal text-ink' : 'text-slate'}`}>{n.text}</p>
                                <div className="flex items-center gap-2 mt-1.5">
                                  <p className="text-[11px] text-slate font-medium">{formatTime(n.created_at, language)}</p>
                                  {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-flame" />}
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      })
                    ) : (
                      <div className="px-5 py-12 text-center">
                        <div className="w-12 h-12 rounded-2xl bg-ink/5 flex items-center justify-center mx-auto mb-4">
                          <Bell className="w-6 h-6 text-slate" />
                        </div>
                        <p className="text-sm font-normal text-ink mb-1">{en ? 'No notifications yet' : 'Nessuna notifica'}</p>
                        <p className="text-xs text-slate">{en ? 'Updates about your brand will show up here.' : 'Gli aggiornamenti sul tuo brand compariranno qui.'}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  )
}
