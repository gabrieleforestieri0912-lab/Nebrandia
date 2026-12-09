import type { Metadata } from 'next'
import { getLang } from '@/lib/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang()
  return lang === 'en'
    ? { title: 'Terms of service', description: 'Terms and conditions for using Nebrandia.' }
    : { title: 'Termini di servizio', description: 'Termini e condizioni d’uso di Nebrandia.' }
}

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children
}
