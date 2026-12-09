import type { Metadata } from 'next'
import WorkspaceShell from '@/components/WorkspaceShell'
import { getLang } from '@/lib/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang()
  return {
    title: 'Dashboard',
    description:
      lang === 'en'
        ? 'Brand kit, editorial calendar, AI studio and analytics for your personal brand.'
        : 'Brand kit, calendario editoriale, studio AI e analytics del tuo personal brand.',
    robots: { index: false, follow: false },
  }
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <WorkspaceShell>{children}</WorkspaceShell>
}
