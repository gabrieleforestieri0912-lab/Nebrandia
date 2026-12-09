import type { Metadata } from 'next'
import { getLang } from '@/lib/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang()
  return lang === 'en'
    ? { title: 'Contact', description: 'Get in touch with the Nebrandia team for support or questions.' }
    : { title: 'Contattaci', description: 'Scrivi al team di Nebrandia per supporto o domande.' }
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
