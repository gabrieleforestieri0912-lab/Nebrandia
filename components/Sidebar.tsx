'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import {
  LayoutDashboard, BarChart3, Lightbulb, FileText,
  Link2, Sparkles, Settings, CreditCard, Calendar, Fingerprint, CalendarDays, Send
} from 'lucide-react'
import Image from 'next/image'
import { BrandMark } from '@/components/brand/Logo'
import { useLanguage } from '@/context/LanguageContext'

type L = { it: string; en: string }

const brandNav = [
  { href: '/dashboard', label: { it: 'Panoramica', en: 'Overview' }, icon: LayoutDashboard, color: '#FF5A1F' },
  { href: '/dashboard/brand', label: { it: 'Brand kit', en: 'Brand kit' }, icon: Fingerprint, color: '#FF5A1F' },
  { href: '/dashboard/calendar', label: { it: 'Calendario', en: 'Calendar' }, icon: CalendarDays, color: '#0FA9C6' },
]

const aiNav = [
  { href: '/dashboard/tools/content-generator', label: { it: 'Studio AI', en: 'AI studio' }, icon: FileText, color: '#0FA9C6' },
  { href: '/dashboard/publish', label: { it: 'Pubblica', en: 'Publish' }, icon: Send, color: '#FF5A1F' },
  { href: '/dashboard/auto-content', label: { it: 'Piano editoriale AI', en: 'AI content plan' }, icon: Calendar, color: '#0FA9C6' },
  { href: '/dashboard/analyze', label: { it: 'Analizza profilo', en: 'Profile analysis' }, icon: Sparkles, color: '#FF5A1F' },
]

const growthNav = [
  { href: '/dashboard/analytics', label: { it: 'Analytics', en: 'Analytics' }, icon: BarChart3, color: '#0FA9C6' },
  { href: '/dashboard/strategy', label: { it: 'Strategia', en: 'Strategy' }, icon: Lightbulb, color: '#FF5A1F' },
  { href: '/dashboard/connect', label: { it: 'Profili collegati', en: 'Connected profiles' }, icon: Link2, color: '#0FA9C6' },
]

const bottomNav = [
  { href: '/pricing', label: { it: 'Piani e prezzi', en: 'Plans and pricing' }, icon: CreditCard, color: '#0FA9C6' },
  { href: '/settings', label: { it: 'Impostazioni', en: 'Settings' }, icon: Settings, color: '#0FA9C6' },
]

function Group({ title, items, pathname }: { title: string; items: typeof brandNav; pathname: string }) {
  const { language } = useLanguage()
  return (
    <div className="pt-4 first:pt-0">
      <p className="px-3 pb-2 text-xs text-ink/35">{title}</p>
      <div className="space-y-0.5">
        {items.map((item) => (
          <NavItem key={item.href} {...item} label={item.label[language]} isActive={pathname === item.href} />
        ))}
      </div>
    </div>
  )
}

function NavItem({ href, label, icon: Icon, color, isActive }: {
  href: string; label: string; icon: any; color: string; isActive: boolean
}) {
  return (
    <Link
      href={href}
      className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-normal transition-all duration-200 relative overflow-hidden ${
        isActive
          ? 'bg-ink/[0.08] text-ink'
          : 'text-ink/55 hover:text-ink hover:bg-ink/[0.04] hover:translate-x-0.5'
      }`}
    >
      {/* Left accent bar for active */}
      {isActive && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-flame" />
      )}
      <span
        className="flex items-center justify-center w-7 h-7 rounded-lg transition-all duration-200 flex-shrink-0"
      >
        <Icon
          size={16}
          style={{ color: isActive ? color : undefined }}
          className={isActive ? '' : 'text-ink/40 group-hover:text-ink/80 transition-colors'}
        />
      </span>
      <span className={isActive ? 'text-ink' : ''}>{label}</span>
    </Link>
  )
}

export default function Sidebar() {
  const pathname = usePathname()
  const { user } = useAuth()
  const { language } = useLanguage()
  const en = language === 'en'

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 z-40 bg-paper border-r border-line">
      {/* Logo */}
      <div className="p-5 pb-4 border-b border-ink/5">
        <Link href="/dashboard" className="flex items-center gap-3">
          <BrandMark size={30} className="ring-1 ring-ink/10 rounded-[10px]" />
          <span className="font-display text-ink font-bold text-xl tracking-[-0.04em]">Nebrandia</span>
        </Link>
      </div>

      {/* User card at top */}
      {user && (
        <div className="px-4 py-3 border-b border-ink/5">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-ink/5 border border-ink/8">
            {user.avatar ? (
              <Image
                src={user.avatar}
                alt={user.name || 'User'}
                width={34}
                height={34}
                className="rounded-full ring-1 ring-ink/20 object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-[34px] h-[34px] rounded-full bg-tide text-night flex items-center justify-center text-white text-sm font-normal flex-shrink-0 ring-1 ring-ink/10">
                {user.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-ink text-sm font-normal truncate leading-tight">{user.name}</p>
              <span className={`text-[11px] font-normal capitalize px-1.5 py-0.5 rounded-md ${
                user.plan === 'pro' || user.plan === 'business' || user.plan === 'enterprise'
                  ? 'bg-flame text-white'
                  : 'bg-ink/10 text-ink/60'
              }`}>
                {user.plan || 'Free'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto sidebar-scrollbar">
        <Group title="Brand" items={brandNav} pathname={pathname} />
        <Group title={en ? 'Create' : 'Crea'} items={aiNav} pathname={pathname} />
        <Group title={en ? 'Grow' : 'Cresci'} items={growthNav} pathname={pathname} />
      </nav>

      {/* Bottom nav */}
      <div className="px-3 pb-3 space-y-1 border-t border-ink/5 pt-3">
        {bottomNav.map((item) => (
          <NavItem
            key={item.href}
            href={item.href}
            label={item.label[language]}
            icon={item.icon}
            color={item.color}
            isActive={pathname.startsWith(item.href)}
          />
        ))}
      </div>
    </aside>
  )
}
