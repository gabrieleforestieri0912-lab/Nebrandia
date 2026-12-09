'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import {
  LayoutDashboard, BarChart3, Lightbulb, FileText,
  Link2, Sparkles, Settings, CreditCard, Calendar, Fingerprint, CalendarDays
} from 'lucide-react'
import Image from 'next/image'
import { BrandMark } from '@/components/brand/Logo'

const brandNav = [
  { href: '/dashboard', label: 'Panoramica', icon: LayoutDashboard, color: '#E4405F' },
  { href: '/dashboard/brand', label: 'Brand kit', icon: Fingerprint, color: '#E4405F' },
  { href: '/dashboard/calendar', label: 'Calendario', icon: CalendarDays, color: '#B9AEF2' },
]

const aiNav = [
  { href: '/dashboard/tools/content-generator', label: 'Studio AI', icon: FileText, color: '#B9AEF2' },
  { href: '/dashboard/auto-content', label: 'Piano editoriale AI', icon: Calendar, color: '#B9AEF2' },
  { href: '/dashboard/analyze', label: 'Analizza profilo', icon: Sparkles, color: '#E4405F' },
]

const growthNav = [
  { href: '/dashboard/analytics', label: 'Analytics', icon: BarChart3, color: '#B9AEF2' },
  { href: '/dashboard/strategy', label: 'Strategia', icon: Lightbulb, color: '#E4405F' },
  { href: '/dashboard/connect', label: 'Profili collegati', icon: Link2, color: '#B9AEF2' },
]

const bottomNav = [
  { href: '/pricing', label: 'Piani e prezzi', icon: CreditCard, color: '#B9AEF2' },
  { href: '/settings', label: 'Impostazioni', icon: Settings, color: '#B9AEF2' },
]

function Group({ title, items, pathname }: { title: string; items: typeof brandNav; pathname: string }) {
  return (
    <div className="pt-4 first:pt-0">
      <p className="px-3 pb-2 text-xs text-white/35">{title}</p>
      <div className="space-y-0.5">
        {items.map((item) => (
          <NavItem key={item.href} {...item} isActive={pathname === item.href} />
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
          ? 'bg-white/[0.08] text-white'
          : 'text-white/55 hover:text-white hover:bg-white/[0.04] hover:translate-x-0.5'
      }`}
    >
      {/* Left accent bar for active */}
      {isActive && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-[#E4405F]" />
      )}
      <span
        className="flex items-center justify-center w-7 h-7 rounded-lg transition-all duration-200 flex-shrink-0"
      >
        <Icon
          size={16}
          style={{ color: isActive ? color : undefined }}
          className={isActive ? '' : 'text-white/40 group-hover:text-white/80 transition-colors'}
        />
      </span>
      <span className={isActive ? 'text-white' : ''}>{label}</span>
    </Link>
  )
}

export default function Sidebar() {
  const pathname = usePathname()
  const { user } = useAuth()

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 z-40 bg-[#17142B] border-r border-white/[0.06]">
      {/* Logo */}
      <div className="p-5 pb-4 border-b border-white/5">
        <Link href="/dashboard" className="flex items-center gap-3">
          <BrandMark size={30} className="ring-1 ring-white/10 rounded-[10px]" />
          <span className="font-display text-white font-bold text-xl tracking-[-0.04em]">Nebrandia</span>
        </Link>
      </div>

      {/* User card at top */}
      {user && (
        <div className="px-4 py-3 border-b border-white/5">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5 border border-white/8">
            {user.avatar ? (
              <Image
                src={user.avatar}
                alt={user.name || 'User'}
                width={34}
                height={34}
                className="rounded-full ring-1 ring-white/20 object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-[34px] h-[34px] rounded-full bg-[#B9AEF2] text-[#17142B] flex items-center justify-center text-white text-sm font-normal flex-shrink-0 ring-1 ring-white/10">
                {user.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-normal truncate leading-tight">{user.name}</p>
              <span className={`text-[11px] font-normal capitalize px-1.5 py-0.5 rounded-md ${
                user.plan === 'pro' || user.plan === 'business' || user.plan === 'enterprise'
                  ? 'bg-[#E4405F] text-white'
                  : 'bg-white/10 text-white/60'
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
        <Group title="Crea" items={aiNav} pathname={pathname} />
        <Group title="Cresci" items={growthNav} pathname={pathname} />
      </nav>

      {/* Bottom nav */}
      <div className="px-3 pb-3 space-y-1 border-t border-white/5 pt-3">
        {bottomNav.map((item) => (
          <NavItem
            key={item.href}
            href={item.href}
            label={item.label}
            icon={item.icon}
            color={item.color}
            isActive={pathname === item.href}
          />
        ))}
      </div>
    </aside>
  )
}
