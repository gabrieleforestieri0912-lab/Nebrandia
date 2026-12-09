import LegalDoc, { type LegalSection } from '@/components/legal/LegalDoc'
import { getLang } from '@/lib/i18n/server'

const CONTACT = 'gabriele.forestieri0912@gmail.com'

const DOC: Record<'it' | 'en', { title: string; updated: string; sections: LegalSection[] }> = {
  it: {
    title: 'Termini di servizio',
    updated: 'Ultimo aggiornamento: 9 dicembre 2026',
    sections: [
      { title: 'Accettazione dei termini', body: 'Usando Nebrandia accetti questi Termini di servizio. Se non li accetti, non usare il servizio. Nebrandia può modificare questi termini in qualsiasi momento.' },
      { title: 'Descrizione del servizio', body: 'Nebrandia è una piattaforma per costruire il personal brand: brand kit, calendario editoriale, studio AI per scrivere contenuti, analytics e strategie per i social media.' },
      { title: 'Obblighi dell’utente', body: 'Ti impegni a fornire informazioni corrette, mantenere riservate le tue credenziali, usare il servizio nel rispetto delle leggi e non violare i diritti di terzi.' },
      { title: 'Account e sicurezza', body: 'Sei responsabile della sicurezza del tuo account. Nebrandia non risponde di perdite o danni dovuti ad accessi non autorizzati causati da tua negligenza.' },
      { title: 'Limitazione di responsabilità', body: 'Il servizio è fornito «così com’è». Non garantiamo che sia ininterrotto o privo di errori. La responsabilità di Nebrandia è limitata all’importo pagato per il servizio.' },
      { title: 'Risoluzione', body: 'Nebrandia può sospendere o chiudere un account che viola questi termini. Puoi chiudere il tuo account in qualsiasi momento.' },
      { title: 'Contatti', body: `Per domande su questi termini scrivi a ${CONTACT}.` },
    ],
  },
  en: {
    title: 'Terms of service',
    updated: 'Last updated: 9 December 2026',
    sections: [
      { title: 'Acceptance of terms', body: 'By using Nebrandia you accept these Terms of service. If you don’t accept them, don’t use the service. Nebrandia may change these terms at any time.' },
      { title: 'Description of the service', body: 'Nebrandia is a platform for building a personal brand: brand kit, editorial calendar, AI studio for writing content, social media analytics and strategies.' },
      { title: 'User obligations', body: 'You agree to provide accurate information, keep your credentials confidential, use the service lawfully and not infringe on the rights of others.' },
      { title: 'Account and security', body: 'You are responsible for the security of your account. Nebrandia is not liable for losses or damage caused by unauthorized access due to your negligence.' },
      { title: 'Limitation of liability', body: 'The service is provided “as is”. We don’t guarantee it will be uninterrupted or error-free. Nebrandia’s liability is limited to the amount paid for the service.' },
      { title: 'Termination', body: 'Nebrandia may suspend or close an account that violates these terms. You can close your account at any time.' },
      { title: 'Contact', body: `For questions about these terms write to ${CONTACT}.` },
    ],
  },
}

export default async function TermsPage() {
  const doc = DOC[await getLang()]
  return <LegalDoc {...doc} />
}
