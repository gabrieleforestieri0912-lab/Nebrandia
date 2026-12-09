'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/context/LanguageContext'
import { LayoutDashboard, BarChart3, Fingerprint, CalendarDays, FileText } from 'lucide-react'

const tabs = [
  { href: '/dashboard', label: { it: 'Home', en: 'Home' }, icon: LayoutDashboard, color: '#FF5A1F' },
  { href: '/dashboard/brand', label: { it: 'Brand', en: 'Brand' }, icon: Fingerprint, color: '#FF5A1F' },
  { href: '/dashboard/calendar', label: { it: 'Calendario', en: 'Calendar' }, icon: CalendarDays, color: '#0FA9C6' },
  { href: '/dashboard/tools/content-generator', label: { it: 'Studio', en: 'Studio' }, icon: FileText, color: '#0FA9C6' },
  { href: '/dashboard/analytics', label: { it: 'Analytics', en: 'Analytics' }, icon: BarChart3, color: '#FF5A1F' },
]

export default function MobileNav() {
  const pathname = usePathname()
  const { language } = useLanguage()

  if (!pathname.startsWith('/dashboard') && !pathname.startsWith('/settings')) return null

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-mist border-t border-ink/10">
      <div className="flex items-center justify-around py-2 px-2 safe-area-inset-bottom">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 min-w-[52px] ${
                isActive ? 'text-ink' : 'text-slate hover:text-slate'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-200 ${
                  isActive ? 'scale-110' : ''
                }`}
                style={isActive ? {
                  background: `${tab.color}20`,
                  border: `1px solid ${tab.color}30`,
                } : {}}
              >
                <tab.icon
                  size={18}
                  style={isActive ? { color: tab.color } : {}}
                />
              </div>
              <span className={`text-[10px] font-normal leading-none ${
                isActive ? 'text-ink' : 'text-slate'
              }`}>
                {tab.label[language]}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
