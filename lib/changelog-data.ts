// Public product changelog, rendered at /changelog.
// Keep in sync with CHANGELOG.md (the developer-facing, more detailed version).

export interface ChangelogEntry {
  version: string
  date: string // ISO
  title: string
  summary: string
  changes: { kind: 'Nuovo' | 'Migliorato' | 'Rimosso' | 'Corretto'; text: string }[]
}

export const changelog: ChangelogEntry[] = [
  {
    version: '0.3.0',
    date: '2026-12-08',
    title: 'Nexyflow diventa Nebrandia',
    summary:
      'Da strumento di analisi social a piattaforma per il personal brand: nuovo nome, nuova identità visiva, brand kit e calendario editoriale.',
    changes: [
      { kind: 'Nuovo', text: 'Brand kit: posizionamento guidato, tono di voce su quattro assi, pilastri di contenuto e bio pronte per ogni piattaforma.' },
      { kind: 'Nuovo', text: 'Calendario editoriale con vista mese, archivio idee, stati del contenuto ed equilibrio dei pilastri.' },
      { kind: 'Nuovo', text: 'Pagine Chi siamo, Novità e Cookie policy. Banner cookie: Google Analytics parte solo dopo il consenso.' },
      { kind: 'Migliorato', text: 'Nuova landing page, nuova palette (inchiostro, corallo, glicine) e tipografia Bricolage Grotesque.' },
      { kind: 'Migliorato', text: 'Dashboard riorganizzata in tre aree: Brand, Crea, Cresci. Onboarding allineato al metodo in quattro passaggi.' },
      { kind: 'Migliorato', text: 'Prezzi, FAQ, pagine funzionalità e pagine legali con il nuovo stile.' },
      { kind: 'Rimosso', text: 'Video di sfondo della home e relativi effetti vetro: la pagina è più leggera e più veloce.' },
      { kind: 'Corretto', text: 'Google Analytics non riceve più nome ed email degli utenti.' },
    ],
  },
  {
    version: '0.2.0',
    date: '2026-08-30',
    title: 'Pronti per la produzione',
    summary: 'Deploy su Vercel, misurazione delle prestazioni e integrazioni social più affidabili.',
    changes: [
      { kind: 'Nuovo', text: 'Vercel Analytics e Speed Insights.' },
      { kind: 'Nuovo', text: 'Icone social ufficiali e generazione AI con OpenAI.' },
      { kind: 'Migliorato', text: 'Build stabile su Vercel con client esterni inizializzati solo quando servono.' },
      { kind: 'Migliorato', text: 'Menu e footer più leggibili.' },
    ],
  },
  {
    version: '0.1.0',
    date: '2026-08-06',
    title: 'Prima versione',
    summary: 'Accesso con Google, analytics di Instagram, TikTok e YouTube, chat AI e content generator.',
    changes: [
      { kind: 'Nuovo', text: 'Accesso con email o Google e recupero password.' },
      { kind: 'Nuovo', text: 'Analytics per Instagram, TikTok e YouTube con storico.' },
      { kind: 'Nuovo', text: 'Chat AI, strategia settimanale, piano editoriale AI e content generator.' },
      { kind: 'Nuovo', text: 'Abbonamenti con Stripe: Free, Pro, Business, Enterprise.' },
    ],
  },
]
