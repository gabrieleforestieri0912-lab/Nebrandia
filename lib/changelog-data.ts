// Public product changelog, rendered at /changelog.
// Keep in sync with CHANGELOG.md (the developer-facing, more detailed version).
import type { Lang } from '@/lib/i18n/config'

export type ChangeKind = 'new' | 'improved' | 'removed' | 'fixed'

export interface ChangelogEntry {
  version: string
  date: string // ISO
  title: string
  summary: string
  changes: { kind: ChangeKind; text: string }[]
}

export const KIND_LABEL: Record<Lang, Record<ChangeKind, string>> = {
  it: { new: 'Nuovo', improved: 'Migliorato', removed: 'Rimosso', fixed: 'Corretto' },
  en: { new: 'New', improved: 'Improved', removed: 'Removed', fixed: 'Fixed' },
}

export const changelogByLang: Record<Lang, ChangelogEntry[]> = {
  it: [
    {
      version: '0.5.0',
      date: '2026-12-09',
      title: 'Pubblica su più account insieme',
      summary: 'Scrivi un post una volta e pubblicalo su tutti i tuoi profili nello stesso momento, o programmalo.',
      changes: [
        { kind: 'new', text: 'Nuova pagina Pubblica: un solo compositore per Instagram, TikTok, YouTube, LinkedIn, Facebook, Threads, X, Pinterest e Bluesky.' },
        { kind: 'new', text: 'Gruppi di account per gestire più profili della stessa piattaforma, come personale e aziendale.' },
        { kind: 'new', text: 'Dal calendario puoi aprire un contenuto direttamente nel compositore.' },
        { kind: 'improved', text: 'Il sito pubblico resta sempre chiaro; il tema scuro vale nello spazio di lavoro.' },
      ],
    },
    {
      version: '0.4.0',
      date: '2026-12-09',
      title: 'Tema scuro, inglese e il logo di sempre',
      summary: 'Torna il logo arancio-ciano, i colori del sito ripartono da lì. Arrivano il tema scuro e la versione in inglese.',
      changes: [
        { kind: 'new', text: 'Tema chiaro e scuro: segue il sistema e si cambia dall’interruttore in alto o dalle impostazioni.' },
        { kind: 'new', text: 'Nebrandia in italiano e in inglese: la lingua si sceglie da dove ti colleghi e si cambia dalle impostazioni del workspace.' },
        { kind: 'improved', text: 'Torna il logo originale a nastro arancio e ciano, e la palette del sito ne riprende i colori.' },
        { kind: 'improved', text: 'Dopo l’accesso entri direttamente nel tuo workspace.' },
      ],
    },
    {
      version: '0.3.0',
      date: '2026-12-08',
      title: 'Nexyflow diventa Nebrandia',
      summary: 'Da strumento di analisi social a piattaforma per il personal brand: nuovo nome, brand kit e calendario editoriale.',
      changes: [
        { kind: 'new', text: 'Brand kit: posizionamento guidato, tono di voce su quattro assi, pilastri di contenuto e bio pronte per ogni piattaforma.' },
        { kind: 'new', text: 'Calendario editoriale con vista mese, archivio idee, stati del contenuto ed equilibrio dei pilastri.' },
        { kind: 'new', text: 'Pagine Chi siamo, Novità e Cookie policy. Banner cookie: Google Analytics parte solo dopo il consenso.' },
        { kind: 'improved', text: 'Nuova landing page e tipografia Bricolage Grotesque.' },
        { kind: 'improved', text: 'Dashboard riorganizzata in tre aree: Brand, Crea, Cresci. Onboarding allineato al metodo in quattro passaggi.' },
        { kind: 'removed', text: 'Video di sfondo della home e relativi effetti vetro: la pagina è più leggera e più veloce.' },
        { kind: 'fixed', text: 'Google Analytics non riceve più nome ed email degli utenti.' },
      ],
    },
    {
      version: '0.2.0',
      date: '2026-08-30',
      title: 'Pronti per la produzione',
      summary: 'Deploy su Vercel, misurazione delle prestazioni e integrazioni social più affidabili.',
      changes: [
        { kind: 'new', text: 'Vercel Analytics e Speed Insights.' },
        { kind: 'new', text: 'Icone social ufficiali e generazione AI con OpenAI.' },
        { kind: 'improved', text: 'Build stabile su Vercel con client esterni inizializzati solo quando servono.' },
        { kind: 'improved', text: 'Menu e footer più leggibili.' },
      ],
    },
    {
      version: '0.1.0',
      date: '2026-08-06',
      title: 'Prima versione',
      summary: 'Accesso con Google, analytics di Instagram, TikTok e YouTube, chat AI e content generator.',
      changes: [
        { kind: 'new', text: 'Accesso con email o Google e recupero password.' },
        { kind: 'new', text: 'Analytics per Instagram, TikTok e YouTube con storico.' },
        { kind: 'new', text: 'Chat AI, strategia settimanale, piano editoriale AI e content generator.' },
        { kind: 'new', text: 'Abbonamenti con Stripe: Free, Pro, Business, Enterprise.' },
      ],
    },
  ],
  en: [
    {
      version: '0.5.0',
      date: '2026-12-09',
      title: 'Publish to several accounts at once',
      summary: 'Write a post once and publish it to all your profiles at the same moment, or schedule it.',
      changes: [
        { kind: 'new', text: 'New Publish page: one composer for Instagram, TikTok, YouTube, LinkedIn, Facebook, Threads, X, Pinterest and Bluesky.' },
        { kind: 'new', text: 'Account groups let you run several profiles on the same platform, such as personal and business.' },
        { kind: 'new', text: 'Open a calendar post straight in the composer.' },
        { kind: 'improved', text: 'The public site always stays light; dark mode applies inside the workspace.' },
      ],
    },
    {
      version: '0.4.0',
      date: '2026-12-09',
      title: 'Dark theme, English and the original logo',
      summary: 'The orange-and-cyan logo is back, and the site colors now start from it. Dark theme and an English version arrive.',
      changes: [
        { kind: 'new', text: 'Light and dark theme: follows your system, switch it from the toggle at the top or from settings.' },
        { kind: 'new', text: 'Nebrandia in Italian and English: the language is picked from where you connect and can be changed in your workspace settings.' },
        { kind: 'improved', text: 'The original orange-and-cyan ribbon logo is back, and the site palette takes its colors.' },
        { kind: 'improved', text: 'After logging in you go straight to your workspace.' },
      ],
    },
    {
      version: '0.3.0',
      date: '2026-12-08',
      title: 'Nexyflow becomes Nebrandia',
      summary: 'From a social analytics tool to a personal brand platform: new name, brand kit and editorial calendar.',
      changes: [
        { kind: 'new', text: 'Brand kit: guided positioning, tone of voice on four axes, content pillars and ready-made bios for every platform.' },
        { kind: 'new', text: 'Editorial calendar with month view, idea backlog, post status and pillar balance.' },
        { kind: 'new', text: 'About, What’s new and Cookie policy pages. Cookie banner: Google Analytics only loads after consent.' },
        { kind: 'improved', text: 'New landing page and Bricolage Grotesque typography.' },
        { kind: 'improved', text: 'Dashboard reorganized into three areas: Brand, Create, Grow. Onboarding follows the four-step method.' },
        { kind: 'removed', text: 'Home background video and glass effects: the page is lighter and faster.' },
        { kind: 'fixed', text: 'Google Analytics no longer receives users’ names and emails.' },
      ],
    },
    {
      version: '0.2.0',
      date: '2026-08-30',
      title: 'Ready for production',
      summary: 'Deploy on Vercel, performance monitoring and more reliable social integrations.',
      changes: [
        { kind: 'new', text: 'Vercel Analytics and Speed Insights.' },
        { kind: 'new', text: 'Official social icons and AI generation with OpenAI.' },
        { kind: 'improved', text: 'Stable Vercel build, with external clients initialized only when needed.' },
        { kind: 'improved', text: 'More readable menus and footer.' },
      ],
    },
    {
      version: '0.1.0',
      date: '2026-08-06',
      title: 'First release',
      summary: 'Google sign-in, Instagram, TikTok and YouTube analytics, AI chat and content generator.',
      changes: [
        { kind: 'new', text: 'Sign in with email or Google, and password recovery.' },
        { kind: 'new', text: 'Analytics for Instagram, TikTok and YouTube with history.' },
        { kind: 'new', text: 'AI chat, weekly strategy, AI editorial plan and content generator.' },
        { kind: 'new', text: 'Stripe subscriptions: Free, Pro, Business, Enterprise.' },
      ],
    },
  ],
}

export const changelog = changelogByLang.it
