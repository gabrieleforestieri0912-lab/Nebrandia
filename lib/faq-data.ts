import type { Lang } from '@/lib/i18n/config'

export interface FaqItem {
  q: string
  a: string
}

export const faqsByLang: Record<Lang, FaqItem[]> = {
  it: [
    {
      q: 'Cos’è Nebrandia, in una frase?',
      a: 'È il posto dove costruisci il tuo personal brand: definisci posizionamento e tono di voce nel brand kit, pianifichi i contenuti nel calendario editoriale, scrivi le bozze con lo studio AI e misuri i risultati di Instagram, TikTok e YouTube.',
    },
    {
      q: 'Devo collegare subito i miei profili social?',
      a: 'No. Brand kit, calendario e studio AI funzionano anche senza profili collegati. Collegarli serve per vedere analytics reali e ricevere una strategia basata sui tuoi dati.',
    },
    {
      q: 'In cosa è diverso da uno strumento di programmazione dei post?',
      a: 'Gli strumenti di programmazione pubblicano. Nebrandia ti aiuta a decidere cosa pubblicare e perché: ogni contenuto è legato a un pilastro del tuo brand, e i numeri ti dicono quali pilastri fanno crescere il pubblico.',
    },
    {
      q: 'Quali piattaforme sono supportate?',
      a: 'Instagram, TikTok e YouTube. Per ognuna trovi analytics, contenuti migliori e suggerimenti di crescita.',
    },
    {
      q: 'Nebrandia è gratuito?',
      a: 'Il piano Free resta gratuito per sempre e include brand kit, calendario e 3 richieste AI al giorno. Pro, Business ed Enterprise aggiungono richieste illimitate, più piattaforme e funzioni per i team.',
    },
    {
      q: 'Come vengono utilizzati i miei dati?',
      a: 'Usiamo i tuoi dati solo per far funzionare il tuo workspace. Non salviamo le password dei social e non vendiamo le tue informazioni. Puoi eliminare account e dati quando vuoi dalle impostazioni.',
    },
    {
      q: 'Posso collegare più account della stessa piattaforma?',
      a: 'Per ora un account per piattaforma. Se gestisci più profili, scrivici: lo vediamo insieme.',
    },
    {
      q: 'Come funziona l’analisi AI?',
      a: 'L’AI legge follower, engagement, visualizzazioni e frequenza di pubblicazione, li confronta con i tuoi pilastri e ti propone azioni concrete per la settimana successiva.',
    },
    {
      q: 'Posso cancellare il mio account?',
      a: 'Sì, in qualsiasi momento dalle impostazioni. Tutti i tuoi dati vengono eliminati in modo definitivo.',
    },
  ],
  en: [
    {
      q: 'What is Nebrandia, in one sentence?',
      a: 'It’s where you build your personal brand: define positioning and tone of voice in the brand kit, plan posts in the editorial calendar, draft with the AI studio and measure results on Instagram, TikTok and YouTube.',
    },
    {
      q: 'Do I need to connect my social profiles right away?',
      a: 'No. The brand kit, calendar and AI studio work without connected profiles. Connecting them gives you real analytics and a strategy based on your own data.',
    },
    {
      q: 'How is it different from a post scheduler?',
      a: 'Schedulers publish. Nebrandia helps you decide what to publish and why: every post belongs to one of your brand pillars, and the numbers show which pillars grow your audience.',
    },
    {
      q: 'Which platforms are supported?',
      a: 'Instagram, TikTok and YouTube. For each one you get analytics, top posts and growth suggestions.',
    },
    {
      q: 'Is Nebrandia free?',
      a: 'The Free plan stays free forever and includes the brand kit, the calendar and 3 AI requests a day. Pro, Business and Enterprise add unlimited requests, more platforms and team features.',
    },
    {
      q: 'How is my data used?',
      a: 'We only use your data to run your workspace. We don’t store your social passwords and we never sell your information. You can delete your account and data at any time from settings.',
    },
    {
      q: 'Can I connect more than one account per platform?',
      a: 'One account per platform for now. If you manage several profiles, write to us and we’ll work it out together.',
    },
    {
      q: 'How does the AI analysis work?',
      a: 'The AI reads followers, engagement, views and posting frequency, compares them with your pillars and suggests concrete actions for the following week.',
    },
    {
      q: 'Can I delete my account?',
      a: 'Yes, at any time from settings. All your data is permanently deleted.',
    },
  ],
}

/** Compatibilità: FAQ in italiano. */
export const faqs = faqsByLang.it
