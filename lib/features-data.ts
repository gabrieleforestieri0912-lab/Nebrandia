import { Brain, BarChart3, Zap, TrendingUp, Shield, Fingerprint, CalendarDays, Wand2, type LucideIcon } from 'lucide-react'
import type { Lang } from '@/lib/i18n/config'

export interface FeatureCopy {
  title: string
  description: string
  longDescription: string
  tags: string[]
  benefits: string[]
  howItWorks: string[]
}

export interface Feature {
  slug: string
  icon: LucideIcon
  copy: Record<Lang, FeatureCopy>
}

export const features: Feature[] = [
  {
    slug: 'brand-kit',
    icon: Fingerprint,
    copy: {
      it: {
        title: 'Brand kit',
        description: 'Posizionamento, pubblico, tono di voce e pilastri di contenuto in un unico documento vivo.',
        longDescription: 'Il brand kit è il punto di partenza di Nebrandia. Rispondi a poche domande guidate e ottieni una frase di posizionamento, la descrizione del tuo pubblico, un tono di voce misurato su quattro assi e da tre a cinque pilastri di contenuto. Tutti gli altri strumenti lo leggono, così non devi mai rispiegare chi sei.',
        tags: ['Posizionamento', 'Tono di voce', 'Pilastri', 'Bio'],
        benefits: ['Una promessa chiara da ripetere ovunque', 'Contenuti AI coerenti con il tuo modo di parlare', 'Bio pronte per Instagram, TikTok, YouTube e LinkedIn'],
        howItWorks: ['Rispondi alle domande guidate', 'Rivedi posizionamento, tono e pilastri', 'Copia le bio e usa il kit in tutti gli strumenti'],
      },
      en: {
        title: 'Brand kit',
        description: 'Positioning, audience, tone of voice and content pillars in one living document.',
        longDescription: 'The brand kit is where Nebrandia starts. Answer a few guided questions and get a positioning statement, a description of your audience, a tone of voice measured on four axes and three to five content pillars. Every other tool reads it, so you never have to explain who you are again.',
        tags: ['Positioning', 'Tone of voice', 'Pillars', 'Bios'],
        benefits: ['A clear promise to repeat everywhere', 'AI content that matches how you talk', 'Ready-made bios for Instagram, TikTok, YouTube and LinkedIn'],
        howItWorks: ['Answer the guided questions', 'Review positioning, tone and pillars', 'Copy your bios and use the kit in every tool'],
      },
    },
  },
  {
    slug: 'calendario-editoriale',
    icon: CalendarDays,
    copy: {
      it: {
        title: 'Calendario editoriale',
        description: 'Idee, bozze e contenuti programmati in una vista mese, filtrabile per piattaforma e pilastro.',
        longDescription: 'Il calendario editoriale di Nebrandia mostra la tua settimana e il tuo mese a colpo d’occhio. Ogni contenuto ha uno stato (idea, bozza, programmato, pubblicato), una piattaforma, un formato e un pilastro del brand kit, così vedi subito se stai parlando sempre dello stesso tema o se una piattaforma è rimasta indietro.',
        tags: ['Pianificazione', 'Archivio idee', 'Stati del contenuto'],
        benefits: ['Costanza senza fogli di calcolo', 'Pilastri bilanciati settimana dopo settimana', 'Le idee non si perdono più nelle note del telefono'],
        howItWorks: ['Annota le idee nell’archivio', 'Assegna data, piattaforma e pilastro', 'Aggiorna lo stato quando pubblichi'],
      },
      en: {
        title: 'Editorial calendar',
        description: 'Ideas, drafts and scheduled posts in a month view, filterable by platform and pillar.',
        longDescription: 'Nebrandia’s editorial calendar shows your week and month at a glance. Every post has a status (idea, draft, scheduled, published), a platform, a format and a brand-kit pillar, so you see right away if you keep talking about the same topic or a platform has fallen behind.',
        tags: ['Planning', 'Idea backlog', 'Post status'],
        benefits: ['Consistency without spreadsheets', 'Balanced pillars week after week', 'Ideas no longer get lost in your phone notes'],
        howItWorks: ['Jot ideas down in the backlog', 'Assign date, platform and pillar', 'Update the status when you publish'],
      },
    },
  },
  {
    slug: 'strategie-ai',
    icon: Brain,
    copy: {
      it: {
        title: 'Strategia AI',
        description: 'Un piano di crescita settimanale costruito sui tuoi dati e sui tuoi pilastri.',
        longDescription: 'La strategia AI legge i numeri dei tuoi profili, li confronta con i pilastri del brand kit e ti propone azioni concrete per la settimana: cosa pubblicare di più, cosa smettere di fare e quando pubblicare.',
        tags: ['Strategia', 'Insight', 'Azioni settimanali'],
        benefits: ['Tre azioni concrete ogni settimana', 'Priorità basate sui tuoi dati', 'Collegata ai tuoi pilastri'],
        howItWorks: ['Collega i tuoi profili', 'L’AI analizza i dati', 'Ricevi la strategia ogni lunedì'],
      },
      en: {
        title: 'AI strategy',
        description: 'A weekly growth plan built on your data and your pillars.',
        longDescription: 'The AI strategy reads the numbers from your profiles, compares them with your brand-kit pillars and suggests concrete actions for the week: what to post more of, what to stop doing and when to post.',
        tags: ['Strategy', 'Insights', 'Weekly actions'],
        benefits: ['Three concrete actions every week', 'Priorities based on your data', 'Tied to your pillars'],
        howItWorks: ['Connect your profiles', 'The AI analyzes the data', 'Get your strategy every Monday'],
      },
    },
  },
  {
    slug: 'analisi-dettagliata',
    icon: BarChart3,
    copy: {
      it: {
        title: 'Analytics',
        description: 'Follower, engagement, visualizzazioni e trend per Instagram, TikTok e YouTube.',
        longDescription: 'Tutte le metriche che contano per ogni piattaforma, organizzate in report chiari: follower, engagement, visualizzazioni, contenuti migliori e andamento settimanale.',
        tags: ['Instagram', 'TikTok', 'YouTube'],
        benefits: ['Metriche complete', 'Report chiari', 'Trend settimanali'],
        howItWorks: ['Scegli la piattaforma', 'Leggi il report', 'Esporta i dati'],
      },
      en: {
        title: 'Analytics',
        description: 'Followers, engagement, views and trends for Instagram, TikTok and YouTube.',
        longDescription: 'Every metric that matters on each platform, organized into clear reports: followers, engagement, views, top posts and weekly trends.',
        tags: ['Instagram', 'TikTok', 'YouTube'],
        benefits: ['Complete metrics', 'Clear reports', 'Weekly trends'],
        howItWorks: ['Pick a platform', 'Read the report', 'Export the data'],
      },
    },
  },
  {
    slug: 'real-time-analytics',
    icon: Zap,
    copy: {
      it: {
        title: 'Aggiornamenti automatici',
        description: 'I dati si aggiornano da soli e ricevi una notifica quando qualcosa cambia.',
        longDescription: 'I numeri dei tuoi profili si aggiornano automaticamente e Nebrandia ti avvisa quando c’è un picco o un calo, così puoi reagire mentre conta.',
        tags: [],
        benefits: ['Dati sempre aggiornati', 'Notifiche quando serve', 'Nessun controllo manuale'],
        howItWorks: ['Collega i profili', 'Ricevi le notifiche', 'Agisci subito'],
      },
      en: {
        title: 'Automatic updates',
        description: 'Data refreshes on its own and you get notified when something changes.',
        longDescription: 'Your profile numbers refresh automatically and Nebrandia tells you about spikes or drops, so you can react while it matters.',
        tags: [],
        benefits: ['Always up-to-date data', 'Notifications when they matter', 'No manual checking'],
        howItWorks: ['Connect your profiles', 'Get notified', 'Act right away'],
      },
    },
  },
  {
    slug: 'growth-tracking',
    icon: TrendingUp,
    copy: {
      it: {
        title: 'Crescita nel tempo',
        description: 'Grafici e confronti tra periodi per capire cosa ti fa crescere.',
        longDescription: 'Segui l’andamento della tua crescita con grafici interattivi, confronta periodi diversi e scopri quali contenuti hanno fatto la differenza.',
        tags: [],
        benefits: ['Grafici interattivi', 'Confronti tra periodi', 'Obiettivi personali'],
        howItWorks: ['Scegli il periodo', 'Guarda la crescita', 'Correggi la strategia'],
      },
      en: {
        title: 'Growth over time',
        description: 'Charts and period comparisons to understand what makes you grow.',
        longDescription: 'Follow your growth with interactive charts, compare periods and find out which posts made the difference.',
        tags: [],
        benefits: ['Interactive charts', 'Period comparisons', 'Personal goals'],
        howItWorks: ['Pick a period', 'Watch your growth', 'Adjust your strategy'],
      },
    },
  },
  {
    slug: 'dati-sicuri',
    icon: Shield,
    copy: {
      it: {
        title: 'Dati al sicuro',
        description: 'Non vendiamo i tuoi dati e non salviamo le password dei social.',
        longDescription: 'I tuoi dati servono solo a far funzionare il tuo workspace. Le connessioni ai social usano i login ufficiali delle piattaforme, non salviamo password e puoi eliminare tutto quando vuoi.',
        tags: [],
        benefits: ['Login ufficiali delle piattaforme', 'Nessuna vendita di dati', 'Cancellazione in un clic'],
        howItWorks: ['Registrati', 'Collega i profili con il login ufficiale', 'Elimina i dati quando vuoi'],
      },
      en: {
        title: 'Your data, safe',
        description: 'We don’t sell your data and we don’t store your social passwords.',
        longDescription: 'Your data only runs your workspace. Social connections use each platform’s official login, we never store passwords and you can delete everything whenever you want.',
        tags: [],
        benefits: ['Official platform logins', 'No data selling', 'One-click deletion'],
        howItWorks: ['Sign up', 'Connect profiles with the official login', 'Delete your data whenever you want'],
      },
    },
  },
  {
    slug: 'content-generator',
    icon: Wand2,
    copy: {
      it: {
        title: 'Studio AI',
        description: 'Hook, caption, script e idee scritte a partire dal tuo brand kit.',
        longDescription: 'Lo studio AI genera idee, hook, caption e script completi per ogni piattaforma, partendo dal tuo tono di voce e dai tuoi pilastri. Tu correggi e pubblichi.',
        tags: ['Idee per video', 'Script', 'Caption Instagram', 'Hook TikTok', 'Titoli YouTube'],
        benefits: ['Bozze che suonano come te', 'Caption pronte per ogni piattaforma', 'Script completi in pochi secondi'],
        howItWorks: ['Scegli il pilastro', 'Seleziona piattaforma e formato', 'Genera e rifinisci'],
      },
      en: {
        title: 'AI studio',
        description: 'Hooks, captions, scripts and ideas written from your brand kit.',
        longDescription: 'The AI studio generates ideas, hooks, captions and full scripts for each platform, starting from your tone of voice and pillars. You edit and publish.',
        tags: ['Video ideas', 'Scripts', 'Instagram captions', 'TikTok hooks', 'YouTube titles'],
        benefits: ['Drafts that sound like you', 'Captions ready for every platform', 'Full scripts in seconds'],
        howItWorks: ['Pick a pillar', 'Choose platform and format', 'Generate and refine'],
      },
    },
  },
]
