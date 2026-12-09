# Architettura di Nebrandia

Nebrandia è un'app Next.js (App Router) che unisce un sito marketing pubblico e una dashboard privata. Questo documento descrive dove si trova cosa e come scorrono i dati.

## Cartelle

```
Nebrandia/
├── app/                        App Router: pagine, layout e API
│   ├── page.tsx                Landing (hero, tour prodotto, metodo, per chi, prezzi, FAQ, CTA)
│   ├── about/ changelog/ cookie/ privacy/ terms/ help/ contact/ integrazioni/ pricing/
│   ├── features/[slug]/        Pagine funzionalità generate da lib/features-data.ts
│   ├── login/ register/ recupera-password/ auth-layout.tsx
│   ├── dashboard/              Area privata (layout con Sidebar, header, nav mobile, onboarding)
│   │   ├── brand/              Brand kit
│   │   ├── calendar/           Calendario editoriale
│   │   ├── analytics/          Analytics generali e per piattaforma
│   │   ├── strategy/ connect/ analyze/ auto-content/ tools/content-generator/
│   ├── chat/                   Chat AI a schermo intero
│   ├── settings/               Impostazioni account
│   ├── api/                    Route handler (auth, analytics, AI, Stripe, cron, contatti)
│   ├── layout.tsx              Font, metadata, JSON-LD, provider, banner cookie
│   ├── globals.css             Token di design e classi nb-*
│   ├── sitemap.ts robots.ts manifest.ts opengraph-image.tsx
├── components/
│   ├── brand/Logo.tsx          Logo e marchio
│   ├── landing/                Sezioni della landing (HeroBoard, ProductTour, MethodSection, AudienceSection, CtaBand)
│   ├── Navbar.tsx Footer.tsx HeroSection.tsx PricingSection.tsx FAQSection.tsx
│   ├── CookieConsent.tsx CookiePrefsButton.tsx GAProvider.tsx
│   ├── Sidebar.tsx MobileNav.tsx DashboardHeader.tsx CommandPalette.tsx OnboardingWizard.tsx
│   └── chat/                   Componenti della chat
├── context/                    AuthContext, LanguageContext, ToastContext
├── lib/
│   ├── site.ts                 Nome, URL, email, tagline e colori: unica fonte di verità
│   ├── brand-store.ts          Tipi e persistenza di brand kit e calendario
│   ├── consent.ts              Lettura e scrittura del consenso cookie
│   ├── changelog-data.ts       Dati della pagina /changelog
│   ├── features-data.ts faq-data.ts
│   ├── ai.ts clients.ts email.ts plan.ts
│   ├── social/                 Integrazioni YouTube, Instagram, TikTok
│   └── supabase.ts supabase-client.ts
├── models/                     Query Supabase (User, Notification, SocialMetrics, SocialPost)
├── public/                     nebrandia.svg, icone social
└── docs/                       Questa documentazione
```

## Autenticazione

1. `POST /api/auth/login` (o `/register`, o Google OAuth su `/api/auth/google`) verifica le credenziali su Supabase e firma un JWT con `JWT_SECRET`.
2. Il JWT viene salvato nel cookie `token` (httpOnly, 7 giorni).
3. `AuthContext` chiama `GET /api/auth/me` all'avvio e mette l'utente nel contesto.
4. `ProtectedRoute` reindirizza a `/login` le pagine della dashboard se non c'è un utente.

## Dove vivono i dati

| Dato | Dove | Note |
|---|---|---|
| Utente, piano, piattaforme collegate | Supabase, tabella `users` | Schema in `supabase-migration.sql` |
| Metriche e post social | Supabase (`models/SocialMetrics.ts`, `models/SocialPost.ts`) | Aggiornati da `/api/connect` e dal cron `daily-sync` |
| Notifiche | Supabase (`models/Notification.ts`) | Lette da header e navbar |
| **Brand kit** | `localStorage`, chiave `nb_brandkit_<userId>` | `lib/brand-store.ts` |
| **Calendario editoriale** | `localStorage`, chiave `nb_calendar_<userId>` | `lib/brand-store.ts` |
| Storico chat AI | `localStorage`, chiave `nebrandia_chats` | Migrazione automatica da `nexyflow_chats` |
| Consenso cookie | `localStorage`, chiave `nb_cookie_consent` | `lib/consent.ts` |

### Portare brand kit e calendario su Supabase

Brand kit e calendario sono client-side per poter essere usati senza migrazioni del database. Per sincronizzarli tra dispositivi:

1. Crea le tabelle `brand_kits (user_id pk, data jsonb, updated_at)` e `planned_posts (id, user_id, data jsonb, date, updated_at)` con RLS per `user_id`.
2. Aggiungi le route `GET/PUT /api/brand-kit` e `GET/POST/PATCH/DELETE /api/calendar` che leggono l'utente dal JWT come `/api/auth/me`.
3. Sostituisci in `useLocalStore` la lettura e scrittura di `localStorage` con chiamate a queste route, tenendo `localStorage` come cache e importando i dati locali al primo accesso.

L'interfaccia delle pagine non cambia: usano solo `useLocalStore` e i tipi `BrandKit` e `PlannedPost`.

## AI

`lib/ai.ts` usa OpenAI (`OPENAI_API_KEY`, modello `OPENAI_MODEL`, predefinito `gpt-4o-mini`). Strategia, piano editoriale e content generator hanno un fallback deterministico quando la chiave non è configurata. Il passo successivo naturale è passare il brand kit come contesto ai prompt.

## Pagamenti

`PricingSection` chiama `POST /api/checkout`, che crea una sessione Stripe Checkout. Il webhook `POST /api/webhooks/stripe` (`checkout.session.completed`) aggiorna il piano dell'utente; `/api/checkout/verify` conferma il pagamento al ritorno.

## Analytics e privacy

- Vercel Analytics e Speed Insights sono sempre attivi e non usano cookie.
- Google Analytics (`NEXT_PUBLIC_GA_ID`) si carica solo se l'utente sceglie "Accetta" nel banner. `GAProvider` ascolta l'evento `nb-consent-change`.
- A Google Analytics viene inviato solo il piano dell'utente, mai nome o email.
