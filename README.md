# Nebrandia

> Il sistema operativo del tuo personal brand.

Nebrandia è la piattaforma per creator, freelance, founder e coach che vogliono costruire un personal brand con metodo: definisci posizionamento e tono di voce, pianifica i contenuti in un calendario editoriale, scrivi con l'AI e misura cosa funziona su Instagram, TikTok e YouTube.

Il progetto si chiamava **Nexyflow** fino alla versione 0.2.0. Tutte le modifiche del rebrand sono in [CHANGELOG.md](CHANGELOG.md).

## Il prodotto

Nebrandia segue un metodo in quattro passaggi, e ogni passaggio ha il suo strumento:

| Passaggio | Strumento | Dove |
|---|---|---|
| Definisci | Brand kit: posizionamento, pubblico, tono di voce, pilastri, bio | `/dashboard/brand` |
| Pianifica | Calendario editoriale con archivio idee | `/dashboard/calendar` |
| Scrivi | Studio AI: content generator, piano editoriale AI, chat | `/dashboard/tools/content-generator`, `/dashboard/auto-content`, `/chat` |
| Misura | Analytics per piattaforma, strategia settimanale, profili collegati | `/dashboard/analytics`, `/dashboard/strategy`, `/dashboard/connect` |

Piani: Free (0€), Pro (9,99€/mese), Business (19,99€/mese), Enterprise (29,99€/mese), con checkout Stripe.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, React 19, React Compiler) con build `next build --webpack`
- [Tailwind CSS 4](https://tailwindcss.com) con token di design in `app/globals.css`
- [Supabase](https://supabase.com) per utenti, profili collegati e metriche; autenticazione JWT in cookie
- [OpenAI](https://platform.openai.com) per i contenuti AI, [Stripe](https://stripe.com) per i pagamenti, [Resend](https://resend.com) per le email
- [Framer Motion](https://www.framer.com/motion/), [Recharts](https://recharts.org), [Lucide](https://lucide.dev)
- Vercel Analytics e Speed Insights (senza cookie), Google Analytics opzionale e solo con consenso

## Avvio in locale

```bash
npm install
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000). Le variabili d'ambiente vanno in `.env` (mai committato): l'elenco completo è in [docs/DEPLOY.md](docs/DEPLOY.md).

## Script

| Comando | Cosa fa |
|---|---|
| `npm run dev` | Server di sviluppo |
| `npm run build` | Build di produzione (`next build --webpack`) |
| `npm run start` | Avvia la build di produzione |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Controllo dei tipi |

## Documentazione

- [docs/ARCHITETTURA.md](docs/ARCHITETTURA.md): cartelle, flussi principali, dati e dove vivono
- [docs/DESIGN.md](docs/DESIGN.md): identità visiva, token, tipografia, componenti e regole di stile
- [docs/FUNZIONALITA.md](docs/FUNZIONALITA.md): guida alle funzioni del prodotto, pagina per pagina
- [docs/DEPLOY.md](docs/DEPLOY.md): variabili d'ambiente, deploy su Vercel, servizi terzi, cron
- [CHANGELOG.md](CHANGELOG.md): storico delle versioni

## Note sul rebrand

- Repository: `github.com/gabrieleforestieri0912-lab/Nebrandia`; progetto Vercel `nebrandia` su `nebrandia.vercel.app` (vedi [docs/DEPLOY.md](docs/DEPLOY.md)).
- Il dominio predefinito nel codice è `https://nebrandia.vercel.app` (`lib/site.ts`); in produzione impostalo con `NEXT_PUBLIC_APP_URL`.
- L'indirizzo `hello@nebrandia.it` è usato nel sito ma va creato; privacy, termini e contatti mostrano ancora l'email personale del titolare.
