import type { Metadata } from 'next'
import { getLang } from '@/lib/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang()
  return lang === 'en'
    ? { title: 'Help center', description: 'Answers to common questions about Nebrandia: account, brand kit, plans, billing and privacy.' }
    : { title: 'Centro assistenza', description: 'Risposte alle domande frequenti su Nebrandia: account, brand kit, piani, fatturazione e privacy.' }
}

export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return children
}
