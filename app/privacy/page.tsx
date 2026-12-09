import Link from 'next/link'
import LegalDoc, { type LegalSection } from '@/components/legal/LegalDoc'
import { getLang } from '@/lib/i18n/server'

const CONTACT = 'gabriele.forestieri0912@gmail.com'
const cookieLink = (label: string) => (
  <Link href="/cookie" className="text-ink underline underline-offset-4 decoration-flame">
    {label}
  </Link>
)

const DOC: Record<'it' | 'en', { title: string; updated: string; sections: LegalSection[] }> = {
  it: {
    title: 'Privacy policy',
    updated: 'Ultimo aggiornamento: 9 dicembre 2026',
    sections: [
      { title: 'Introduzione', body: 'Questa informativa descrive come Nebrandia raccoglie, usa e protegge i dati personali degli utenti. Usando il servizio accetti il trattamento delle informazioni come descritto qui.' },
      { title: 'Dati raccolti', body: 'Nome, indirizzo email, informazioni sui profili social collegati (metriche pubbliche come follower, visualizzazioni ed engagement) e dati di utilizzo della piattaforma. Non raccogliamo password dei social né dati privati non pubblici.' },
      { title: 'Uso dei dati', body: 'Usiamo i dati per fornire analytics e strategie personalizzate, migliorare il servizio, inviarti comunicazioni sul servizio e darti assistenza. Non vendiamo mai i tuoi dati a terzi.' },
      { title: 'Cookie e dati nel browser', body: <>Usiamo cookie tecnici per l’accesso e per ricordare lingua e tema. Google Analytics viene caricato solo se accetti i cookie analitici dal banner; Vercel Analytics e Speed Insights non usano cookie. Brand kit e calendario editoriale sono salvati nel tuo browser (localStorage). Dettagli nella {cookieLink('cookie policy')}.</> },
      { title: 'Condivisione con terze parti', body: 'Condividiamo i dati solo con servizi essenziali al funzionamento della piattaforma (Stripe per i pagamenti, fornitori di hosting e database). Ogni fornitore è vincolato da accordi di riservatezza.' },
      { title: 'Sicurezza', body: 'Adottiamo misure tecniche e organizzative per proteggere i tuoi dati: connessioni cifrate SSL/TLS, accesso autenticato, backup regolari e monitoraggio.' },
      { title: 'I tuoi diritti', body: 'Puoi accedere ai tuoi dati, chiederne la rettifica o la cancellazione, limitare od opporti al trattamento e chiederne la portabilità. Per esercitare questi diritti, scrivici.' },
      { title: 'Contatti', body: `Per domande su questa informativa scrivi a ${CONTACT}.` },
    ],
  },
  en: {
    title: 'Privacy policy',
    updated: 'Last updated: 9 December 2026',
    sections: [
      { title: 'Introduction', body: 'This policy describes how Nebrandia collects, uses and protects users’ personal data. By using the service you agree to the processing of information as described here.' },
      { title: 'Data we collect', body: 'Name, email address, information about connected social profiles (public metrics such as followers, views and engagement) and platform usage data. We never collect social media passwords or private, non-public data.' },
      { title: 'How we use data', body: 'We use data to provide personalized analytics and strategies, improve the service, send you service communications and support you. We never sell your data to third parties.' },
      { title: 'Cookies and browser storage', body: <>We use technical cookies to sign you in and to remember your language and theme. Google Analytics only loads if you accept analytics cookies in the banner; Vercel Analytics and Speed Insights don’t use cookies. Your brand kit and editorial calendar are stored in your browser (localStorage). Details in the {cookieLink('cookie policy')}.</> },
      { title: 'Sharing with third parties', body: 'We only share data with services essential to running the platform (Stripe for payments, hosting and database providers). Every provider is bound by confidentiality agreements.' },
      { title: 'Security', body: 'We take technical and organizational measures to protect your data: SSL/TLS encrypted connections, authenticated access, regular backups and monitoring.' },
      { title: 'Your rights', body: 'You can access your data, ask for it to be corrected or deleted, restrict or object to processing and request portability. To exercise these rights, write to us.' },
      { title: 'Contact', body: `For questions about this policy write to ${CONTACT}.` },
    ],
  },
}

export default async function PrivacyPage() {
  const doc = DOC[await getLang()]
  return <LegalDoc {...doc} />
}
