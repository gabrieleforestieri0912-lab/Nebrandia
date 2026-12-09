# Funzionalità di Nebrandia

Guida alle funzioni del prodotto, nell'ordine del metodo: definisci, pianifica, scrivi, misura.

## Sito pubblico

| Pagina | Contenuto |
|---|---|
| `/` | Hero con settimana editoriale di esempio, tour del prodotto a schede, metodo, per chi è, prezzi, FAQ, invito finale |
| `/pricing` | Piani Free, Pro, Business, Enterprise con checkout Stripe, FAQ |
| `/features/[slug]` | Dettaglio di ogni funzione (brand kit, calendario editoriale, strategie AI, analisi, content generator e altre) |
| `/integrazioni` | Come collegare Instagram, TikTok e YouTube |
| `/about` | Chi siamo e in cosa crediamo |
| `/changelog` | Novità del prodotto, versione per versione |
| `/help` | Centro assistenza con ricerca |
| `/contact` | Modulo di contatto (invio con Resend) |
| `/privacy`, `/terms`, `/cookie` | Pagine legali |

Il banner cookie compare alla prima visita (non nella dashboard). La scelta si può cambiare dal link "Preferenze cookie" nel footer o dalla pagina `/cookie`.

## Onboarding

Al primo accesso alla dashboard compare una procedura in quattro passi: benvenuto, brand kit, prima settimana nel calendario, collegamento dei profili. Al termine viene chiamato `POST /api/auth/onboarding` e la procedura non riappare.

## Definisci: Brand kit (`/dashboard/brand`)

- **Chi sei**: nome pubblico e ruolo.
- **Posizionamento**: quattro domande (chi aiuti, a ottenere cosa, grazie a cosa, senza quale problema). La frase "Aiuto … a … grazie a …, senza …" si compone mentre scrivi.
- **Tono di voce**: quattro cursori (formale/colloquiale, serio/ironico, prudente/netto, tecnico/semplice), parole da usare e da evitare.
- **Pilastri di contenuto**: da 1 a 5, ognuno con nome, descrizione e colore (clic sul pallino per cambiarlo).
- **Bio pronte** per Instagram, TikTok, LinkedIn e YouTube, generate dalle risposte, con pulsante Copia.
- **Completezza**: percentuale dei campi essenziali compilati.

Il salvataggio è automatico a ogni modifica.

## Pianifica: Calendario editoriale (`/dashboard/calendar`)

- Vista mese con navigazione e pulsante "Oggi"; il giorno corrente è evidenziato.
- Clic su un giorno o su "Nuovo contenuto" per aprire il dialog: titolo, data, ora, piattaforma (Instagram, TikTok, YouTube, LinkedIn), formato (dipende dalla piattaforma), pilastro, stato, note.
- **Stati**: idea (bordo tratteggiato), bozza, programmato (bordo glicine), pubblicato (barrato).
- **Archivio idee**: i contenuti senza data. Per pianificarli basta assegnare una data.
- **Equilibrio del mese**: barra con la quota di contenuti per pilastro, per accorgersi se un tema domina.
- **Filtro** per piattaforma.
- Su mobile la griglia scorre in orizzontale e sotto compare l'elenco agenda del mese.

## Scrivi: Studio AI

- **Content generator** (`/dashboard/tools/content-generator`): hook, caption e script.
- **Piano editoriale AI** (`/dashboard/auto-content`): idee per la settimana per piattaforma.
- **Chat AI** (`/chat`): domande libere sui tuoi dati e sulla tua strategia; lo storico resta nel browser.
- **Analizza profilo** (`/dashboard/analyze`): analisi AI di un profilo.

Il piano Free include 3 richieste AI al giorno; i piani a pagamento non hanno limite.

## Pubblica: più account insieme (`/dashboard/publish`)

- Compositore unico: testo, link a immagini o video, scelta degli account, pubblicazione immediata o programmata.
- Controlli prima dell'invio: limite di caratteri per piattaforma, media obbligatori per Instagram, TikTok, YouTube e Pinterest.
- Esito per ogni account, con link al post pubblicato, e storico delle ultime pubblicazioni.
- Gruppi di account (uno per piattaforma ciascuno) per gestire più profili della stessa piattaforma. Il collegamento passa dalla pagina di Ayrshare.

## Misura: Analytics e strategia

- **Profili collegati** (`/dashboard/connect`): collega Instagram, TikTok e YouTube. Senza chiavi API configurate vengono mostrati dati simulati coerenti.
- **Analytics** (`/dashboard/analytics` e pagine per piattaforma): follower, visualizzazioni, engagement, storico, contenuti migliori, export CSV.
- **Strategia** (`/dashboard/strategy`): insight, competitor e piano di lavoro settimanale.
- **Report settimanale** via email il lunedì (cron `weekly-report`).

## Account

- `/settings`: profilo, password, lingua, piano.
- Notifiche nell'header della dashboard.
- Command palette con `Ctrl/Cmd + K` per spostarsi tra le pagine.
