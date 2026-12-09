import type { Metadata } from 'next'
import WorkspaceShell from '@/components/WorkspaceShell'
import { getLang } from '@/lib/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang()
  return {
    title: lang === 'en' ? 'Settings' : 'Impostazioni',
    robots: { index: false, follow: false },
  }
}

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return <WorkspaceShell onboarding={false}>{children}</WorkspaceShell>
}
