# Changelog

Tutte le modifiche rilevanti a Nebrandia (ex Nexyflow). Il formato segue [Keep a Changelog](https://keepachangelog.com/it-IT/1.1.0/) e il progetto usa il [Semantic Versioning](https://semver.org/lang/it/).

La versione pubblica e sintetica di questo file è la pagina `/changelog` (dati in `lib/changelog-data.ts`): quando aggiungi una versione, aggiorna entrambi.

## [0.5.0] - 2026-12-09

Pubblicazione su più account e landing sempre chiara.

### Aggiunto

- **Pubblica** (`/dashboard/publish`): scrivi un post una volta e pubblicalo insieme su tutti gli account scelti (Instagram, TikTok, YouTube, LinkedIn, Facebook, Threads, X, Pinterest, Bluesky), subito o a un'ora programmata. Mostra i limiti di caratteri per piattaforma, avvisa quando una piattaforma richiede un'immagine o un video, riporta l'esito per ogni account e tiene lo storico delle pubblicazioni.
- **Gruppi di account**: ogni gruppo contiene un account per piattaforma; più gruppi permettono di gestire più profili della stessa piattaforma (es. personale e aziendale). Gruppi per piano: Free 1, Pro 2, Business 5.
- Il collegamento degli account avviene sulla pagina sicura di Ayrshare (`lib/publishing/ayrshare.ts`): Nebrandia non vede né salva le password dei social.
- Dal calendario editoriale, "Pubblica" apre il compositore con titolo e note del contenuto.
- API `GET/POST /api/publishing/accounts`, `DELETE /api/publishing/accounts/[id]`, `POST /api/publishing/accounts/[id]/link`, `GET/POST /api/publishing/posts`; tabelle `publishing_profiles` e `publications` (`supabase-publishing-migration.sql`).

### Modificato

- La landing e le pagine pubbliche restano sempre in tema chiaro; il tema scuro vale solo nello spazio di lavoro (dashboard, impostazioni, chat). Tolto l'interruttore dalla navbar della landing.

## [0.4.0] - 2026-12-09

Tema scuro, versione inglese e ritorno al logo arancione-ciano.

### Aggiunto

- **Tema chiaro e scuro** in tutto il sito e nello spazio di lavoro. Interruttore sole/luna nella navbar della landing e nell'intestazione della dashboard; nelle Impostazioni si sceglie tra Chiaro, Scuro e "Come il dispositivo". La scelta è salvata in `localStorage` (`nb_theme`) e applicata prima del primo paint da uno script inline, così la pagina non lampeggia (`lib/theme.ts`, `components/ThemeToggle.tsx`).
- **Inglese** accanto all'italiano. Alla prima visita `proxy.ts` sceglie la lingua dal paese (`x-vercel-ip-country`: Italia, San Marino e Città del Vaticano → italiano) o, in mancanza, da `Accept-Language`, e la salva nel cookie `nb_lang`. Il sito pubblico non ha un selettore: la lingua si cambia solo nelle Impostazioni dello spazio di lavoro.
- **Le risposte dell'AI** (chat, strategia, piano editoriale, analisi profilo, studio AI) seguono la lingua dello spazio di lavoro (`lib/i18n/request.ts`).
- Sezioni **Lingua** e **Aspetto** nelle Impostazioni, che ora stanno dentro lo spazio di lavoro con sidebar e intestazione (`components/WorkspaceShell.tsx`, `app/settings/layout.tsx`).
- Hook `useTx()` in `context/LanguageContext.tsx` per i testi bilingue nei componenti client; `getLang()` (`lib/i18n/server.ts`) per i componenti server.

### Modificato

- **Logo**: torna il marchio arancione-ciano di sempre (`public/nebrandia-mark.png` e `.webp`, favicon `app/icon.png`, `app/apple-icon.png`).
- **Palette** ricavata dal logo: fiamma `#FF5A1F` per le azioni, marea `#0FA9C6` come secondo colore, cobalto `#1663C7` per i dati, inchiostro `#0C1626` e nebbia `#F5F7FA` per testo e fondi. I token `coral` e `wisteria` sono diventati `flame` e `tide`.
- **Chi ha già fatto l'accesso** viene portato direttamente alla dashboard se apre la landing, il login o la registrazione.
- Lo spazio di lavoro usa i token del tema (`ink`, `paper`, `mist`, `line`, `slate`) al posto dei colori fissi, quindi funziona in entrambi i temi; la sidebar non è più sempre scura.
- Ricerca nell'intestazione della dashboard: solo icona sotto i 640px, così il titolo della pagina resta leggibile.
- Il calendario mostra mesi, giorni, formati e stati nella lingua dell'utente; le bio del brand kit e la frase di posizionamento vengono generate in italiano o in inglese.
- La chat AI si presenta come "Nebrandia AI" (era rimasto il nome di un vecchio progetto) e "Torna alla dashboard" sostituisce il link alla home.
- FAQ: tolte due affermazioni non vere (crittografia end-to-end, AI che usa solo dati pubblici).

### Rimosso

- Il logo vettoriale `public/nebrandia.svg` introdotto nella 0.3.0.

## [0.3.0] - 2026-12-08

Rebrand da **Nexyflow** a **Nebrandia** e riposizionamento da "analisi social con AI" a "piattaforma per il personal brand e i contenuti".

### Aggiunto

- **Brand kit** (`/dashboard/brand`): posizionamento guidato in quattro domande con frase generata dal vivo, tono di voce su quattro assi, parole da usare ed evitare, da 1 a 5 pilastri di contenuto con colore, bio pronte per Instagram, TikTok, LinkedIn e YouTube con copia negli appunti, indicatore di completezza.
- **Calendario editoriale** (`/dashboard/calendar`): vista mese (lunedì come primo giorno), creazione e modifica dei contenuti in un dialog (titolo, data, ora, piattaforma, formato, pilastro, stato, note), quattro stati (idea, bozza, programmato, pubblicato), archivio idee senza data, filtro per piattaforma, barra "Equilibrio del mese" per pilastro, elenco agenda su mobile.
- `lib/brand-store.ts`: tipi, costanti e hook `useLocalStore` per salvare brand kit e calendario in `localStorage`, separati per utente.
- Pagine pubbliche **Chi siamo** (`/about`), **Novità** (`/changelog`) e **Cookie policy** (`/cookie`).
- **Banner cookie** (`components/CookieConsent.tsx`) con scelta "Solo necessari" / "Accetta" e pulsante "Preferenze cookie" nel footer e nella cookie policy. Google Analytics viene caricato solo dopo il consenso (`lib/consent.ts`, `components/GAProvider.tsx`).
- Pagine funzionalità `/features/brand-kit` e `/features/calendario-editoriale`.
- `app/manifest.ts` (web app manifest) e `lib/site.ts` con nome, URL, email, tagline e colori del brand in un solo posto.
- Nuovo logo vettoriale `public/nebrandia.svg` (sostituito nella 0.4.0) e componente `components/brand/Logo.tsx` (`Logo`, `BrandMark`).
- FAQ e centro assistenza: domande su brand kit, calendario e differenze rispetto agli strumenti di programmazione.

### Modificato

- **Nome del prodotto** da Nexyflow a Nebrandia in UI, metadata, JSON-LD, Open Graph, email transazionali, prompt dell'AI, export CSV, `package.json` (`nebrandia@0.3.0`) e documentazione. Dominio di riferimento: `https://nebrandia.vercel.app` (sovrascrivibile con `NEXT_PUBLIC_APP_URL`). Email di contatto: `hello@nebrandia.it`.
- **Identità visiva**: palette inchiostro `#17142B`, nebbia `#F1F1F6`, corallo `#E4405F` (colore firma mantenuto), glicine `#B9AEF2`; titoli in Bricolage Grotesque, testo in Geist. I token sono in `app/globals.css` (variabili `--nb-*` e colori Tailwind `ink`, `mist`, `coral`, `wisteria`, `slate`, `line`).
- **Landing page** riscritta: hero con "settimana editoriale" animata, tour del prodotto a schede (Brand kit, Calendario, Studio AI, Analytics), metodo in quattro passaggi, sezione "Per chi", prezzi, FAQ, banda CTA, footer completo.
- **Navbar** più semplice con menu mobile a schermo intero; **footer** con colonne Prodotto, Risorse, Azienda, Legale.
- **Prezzi**: tabella a quattro colonne con piano Pro in evidenza, testi dei piani aggiornati al nuovo posizionamento. Logica di checkout Stripe invariata.
- **Dashboard**: sidebar organizzata in tre gruppi (Brand, Crea, Cresci), nuova palette, sfondo più calmo; navigazione mobile con Brand e Calendario; command palette e breadcrumb includono le nuove pagine.
- **Onboarding** allineato al metodo: brand kit, prima settimana nel calendario, collegamento dei profili.
- Pagine login, registrazione e recupero password con pannello laterale del brand; pagine legali, aiuto, contatti, integrazioni e funzionalità con la nuova tipografia.
- Il gradiente "Instagram" usato come colore del brand è stato sostituito dai token Nebrandia in tutta l'app (le pagine analytics di Instagram mantengono i colori della piattaforma).
- Chat AI: lo storico salvato con la vecchia chiave `nexyflow_chats` viene migrato automaticamente a `nebrandia_chats`.
- CSS: la regola globale `* { min-width: 0 }` e gli stili base dei titoli sono ora in `@layer base`, così le utility Tailwind (es. `min-w-*`, `hidden`) non vengono più sovrascritte.

### Rimosso

- **Video di sfondo** della home (MP4 esterno su CloudFront), poster `public/hero-poster.jpg`, componente `LiquidGlassCard` e tutti gli stili collegati (`.hero-video`, hero "Terranova", pulsanti chamfer, card vetro, menu overlay, filtro SVG di rifrazione e rumore nel layout).
- Vecchio logo `public/nexyflow.png`.
- Sezioni landing non più usate: `HowItWorksSection`, `PlatformsSection`, `FeaturesSection`, `AIChatSection`.
- Link al blog nel footer (la pagina non esiste) e link social generici a instagram.com, tiktok.com e youtube.com.

### Corretto

- Google Analytics non riceve più nome ed email dell'utente: `identifyGA` invia solo il piano.

## [0.2.0] - 2026-08-30

### Aggiunto

- Vercel Analytics e Vercel Speed Insights.
- Icone social ufficiali (Simple Icons).
- `vercel.json` con build `next build --webpack` e Cron Jobs (`daily-sync`, `weekly-report`).

### Modificato

- AI solo con OpenAI (`OPENAI_API_KEY`, `OPENAI_MODEL`).
- Variabili d'ambiente consolidate in un unico `.env`.
- Menu e footer senza effetto vetro, contrasto del testo migliorato.

### Corretto

- Build su Vercel: client esterni (Supabase, Stripe, Resend) inizializzati in modo lazy.

## [0.1.0] - 2026-08-06

### Aggiunto

- Prima versione (nome di lavoro NextBrand, poi Nexyflow): registrazione e login con email o Google, recupero password, analytics di Instagram, TikTok e YouTube, chat AI, strategia, piano editoriale AI, content generator, abbonamenti Stripe (Free, Pro, Business, Enterprise).

[0.3.0]: https://github.com/gabrieleforestieri0912-lab/Nebrandia/compare/3015a3a...HEAD
[0.2.0]: https://github.com/gabrieleforestieri0912-lab/Nebrandia/compare/a635bdd...3015a3a
[0.1.0]: https://github.com/gabrieleforestieri0912-lab/Nebrandia/commit/a635bdd
