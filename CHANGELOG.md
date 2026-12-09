# Changelog

Tutte le modifiche rilevanti a Nebrandia (ex Nexyflow). Il formato segue [Keep a Changelog](https://keepachangelog.com/it-IT/1.1.0/) e il progetto usa il [Semantic Versioning](https://semver.org/lang/it/).

La versione pubblica e sintetica di questo file è la pagina `/changelog` (dati in `lib/changelog-data.ts`): quando aggiungi una versione, aggiorna entrambi.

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
- Nuovo logo vettoriale `public/nebrandia.svg` e componente `components/brand/Logo.tsx` (`Logo`, `BrandMark`).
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
