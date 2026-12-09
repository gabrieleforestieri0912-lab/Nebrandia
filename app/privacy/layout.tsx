import type { Metadata } from 'next'
import { getLang } from '@/lib/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang()
  return lang === 'en'
    ? { title: 'Privacy policy', description: 'How Nebrandia collects, uses and protects your data.' }
    : { title: 'Privacy policy', description: 'Come Nebrandia raccoglie, usa e protegge i tuoi dati.' }
}

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children
}
