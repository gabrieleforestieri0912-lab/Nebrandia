import { Metadata } from 'next'
import IntegrationsPage from './IntegrationsPage'

export const metadata: Metadata = {
  title: 'Integrazioni',
  description: 'Connetti Instagram, TikTok e YouTube a Nebrandia e ottieni analisi AI sui tuoi profili social.',
  openGraph: {
    title: 'Integrazioni | Nebrandia',
    description: 'Connetti Instagram, TikTok e YouTube a Nebrandia.',
  },
}

export default function Page() {
  return <IntegrationsPage />
}
