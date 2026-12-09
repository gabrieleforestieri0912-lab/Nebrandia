# Deploy e configurazione

## Variabili d'ambiente

Vanno in `.env` in locale (il file è in `.gitignore`) e in Vercel > Project Settings > Environment Variables in produzione.

| Variabile | Tipo | Note |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | Pubblica, **obbligatoria** | URL di produzione, es. `https://nebrandia.vercel.app`. Usata da metadata, sitemap, robots, JSON-LD (`lib/site.ts`) e link nelle email |
| `NEXT_PUBLIC_SUPABASE_URL` | Pubblica | |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Pubblica | |
| `SUPABASE_SERVICE_ROLE_KEY` | **Segreta** | Solo lato server |
| `JWT_SECRET` | **Segreta** | Genera con `openssl rand -hex 32` |
| `OPENAI_API_KEY` | **Segreta** | Unico provider AI supportato |
| `AYRSHARE_API_KEY` | **Segreta** | Pubblicazione multi-account. Serve il piano Ayrshare con profili utente (Business). Senza, la pagina Pubblica mostra un avviso |
| `AYRSHARE_PRIVATE_KEY` | **Segreta** | Chiave privata per la pagina di collegamento degli account (i ritorni a capo possono essere scritti come `\n`) |
| `AYRSHARE_DOMAIN` | Pubblica | Dominio assegnato da Ayrshare alla pagina di collegamento |
| `OPENAI_MODEL` | Opzionale | Predefinito `gpt-4o-mini` |
| `GOOGLE_CLIENT_ID`, `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Pubblica | Login con Google |
| `GOOGLE_CLIENT_SECRET` | **Segreta** | |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Pubblica | |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | **Segrete** | |
| `RESEND_API_KEY` | **Segreta** | Email di benvenuto, recupero password, contatti |
| `CONTACT_EMAIL` | Opzionale | Destinatario del modulo contatti |
| `NEXT_PUBLIC_GA_ID` | Opzionale | Google Analytics, caricato solo con consenso |
| `YOUTUBE_API_KEY`, `INSTAGRAM_*`, `TIKTOK_*` | Opzionali | Dati reali dai social; senza, dati simulati |
| `CRON_SECRET` | **Segreta** | Protegge i Cron Jobs |

> `NEXT_PUBLIC_APP_URL` va impostata a `https://nebrandia.vercel.app` (o al dominio personalizzato): metadata, sitemap e link nelle email la usano.

## Deploy su Vercel

Il progetto si pubblica con l'integrazione Git di Vercel. `vercel.json` imposta `next build --webpack` e i Cron Jobs.

1. Verifica in locale: `npx tsc --noEmit` e `npm run build`.
2. Imposta le variabili d'ambiente nel progetto Vercel.
3. Pubblica il branch `main`: Vercel avvia la build.

### Rinominare progetto e dominio

Il remote locale punta a `github.com/gabrieleforestieri0912-lab/Nebrandia`. Il vecchio repository `NexyFlow` e il vecchio progetto Vercel non esistono più, quindi non c'è nulla da rinominare: si crea il repository `Nebrandia`, si fa il push e si importa su Vercel come progetto `nebrandia` (dominio `nebrandia.vercel.app`).

- Impostare `NEXT_PUBLIC_APP_URL` nel progetto Vercel.
- Aggiornare i redirect nei servizi esterni (sotto).

## Servizi esterni da aggiornare per il dominio di produzione

- **Stripe**: webhook `https://<dominio>/api/webhooks/stripe` con evento `checkout.session.completed`; secret in `STRIPE_WEBHOOK_SECRET`. Aggiorna il nome dei prodotti se li hai creati nel dashboard (il checkout usa `Nebrandia Pro`, `Nebrandia Business`, `Nebrandia Enterprise`).
- **Google OAuth**: aggiungi il dominio a Authorized JavaScript origins e Authorized redirect URIs.
- **Instagram, TikTok, YouTube**: aggiorna redirect URI e domini autorizzati (`INSTAGRAM_REDIRECT_URI`).
- **Supabase Auth**: aggiungi il dominio agli Allowed Redirect URLs.
- **Resend**: le email partono da `onboarding@resend.dev`; per usare `hello@nebrandia.it` verifica il dominio su Resend e aggiorna `from` in `lib/email.ts`, `app/api/contact/route.ts` e `app/api/auth/send-code/route.ts`.

## Pubblicazione multi-account (Ayrshare)

1. Esegui `supabase-publishing-migration.sql` nell'SQL editor di Supabase (crea `publishing_profiles` e `publications`).
2. Su Ayrshare attiva i profili utente, scarica la chiave privata e annota il dominio di collegamento.
3. Aggiungi `AYRSHARE_API_KEY`, `AYRSHARE_PRIVATE_KEY` e `AYRSHARE_DOMAIN` su Vercel e rifai il deploy.

## Cron Jobs

| Percorso | Quando | Cosa fa |
|---|---|---|
| `/api/cron/daily-sync` | Ogni giorno alle 06:00 | Aggiorna le metriche dei profili collegati |
| `/api/cron/weekly-report` | Ogni lunedì alle 08:00 | Invia il report settimanale |

Le richieste devono avere `Authorization: Bearer <CRON_SECRET>`. Per disattivarli rimuovi la sezione `crons` da `vercel.json`.

## Checklist prima del rilascio

- [ ] `npx tsc --noEmit` senza errori
- [ ] `npm run build` completato
- [ ] Home, prezzi, login e dashboard controllati su desktop e mobile
- [ ] Banner cookie: "Solo necessari" non carica Google Analytics
- [ ] Voce aggiunta in `CHANGELOG.md` e in `lib/changelog-data.ts`
