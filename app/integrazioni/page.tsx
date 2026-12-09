import { Metadata } from 'next'
import IntegrationsPage from './IntegrationsPage'
import { getLang } from '@/lib/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang()
  const title = lang === 'en' ? 'Integrations' : 'Integrazioni'
  const description =
    lang === 'en'
      ? 'Connect Instagram, TikTok and YouTube to Nebrandia and get analytics and strategy for your profiles.'
      : 'Collega Instagram, TikTok e YouTube a Nebrandia e ottieni analytics e strategia sui tuoi profili.'
  return { title, description, openGraph: { title: `${title} | Nebrandia`, description } }
}

export default function Page() {
  return <IntegrationsPage />
}
