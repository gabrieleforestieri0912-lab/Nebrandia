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
│   ├── settings/               Impostazioni account (lingua, tema, password) dentro lo spazio di lavoro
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
│   ├── site.ts                 Nome, URL, email, tagline (IT/EN) e colori: unica fonte di verità
│   ├── theme.ts                Tema chiaro/scuro (script anti-flash, applyTheme)
│   ├── i18n/                   config.ts (lingue, rilevamento), server.ts (getLang), request.ts (lingua nelle API), days.ts, it.json, en.json
│   ├── brand-store.ts          Tipi e persistenza di brand kit e calendario
│   ├── consent.ts              Lettura e scrittura del consenso cookie
│   ├── changelog-data.ts       Dati della pagina /changelog
│   ├── features-data.ts faq-data.ts
│   ├── ai.ts clients.ts email.ts plan.ts
│   ├── social/                 Integrazioni YouTube, Instagram, TikTok
│   └── supabase.ts supabase-client.ts
├── models/                     Query Supabase (User, Notification, SocialMetrics, SocialPost)
├── public/                     nebrandia-mark.png/.webp (logo), icone social
├── proxy.ts                    Lingua alla prima visita e redirect degli utenti già loggati
└── docs/                       Questa documentazione
```

## Lingua e tema

**Lingua.** Italiano e inglese.

1. Alla prima richiesta `proxy.ts` sceglie la lingua: paese da `x-vercel-ip-country` (IT, SM, VA → italiano), altrimenti `Accept-Language`, altrimenti inglese. La salva nel cookie `nb_lang` (un anno) e segna `nb_lang_src=geo`.
2. I componenti server leggono la lingua con `getLang()` (`lib/i18n/server.ts`); i client con `useLanguage()` o `useTx()` (`context/LanguageContext.tsx`). I testi sono scritti accanto al componente come `{ it: …, en: … }`; le chiavi più vecchie restano in `lib/i18n/it.json` e `en.json` e si leggono con `t('chiave')`.
3. Il sito pubblico non ha un selettore di lingua. L'utente la cambia nelle Impostazioni: `setLanguage` riscrive il cookie (`nb_lang_src=user`) e chiama `router.refresh()`.
4. Le route AI aggiungono al prompt di sistema `replyLanguageNote(requestLang(request))`, così le risposte arrivano nella lingua dello spazio di lavoro.

**Tema.** Solo nello spazio di lavoro (`/dashboard`, `/settings`, `/chat`): le pagine pubbliche sono sempre chiare. `components/WorkspaceTheme.tsx` applica il tema scelto entrando nello spazio di lavoro e torna al chiaro uscendone. `data-theme` su `<html>`, impostato da `THEME_SCRIPT` prima del paint in base a `localStorage.nb_theme` o alla preferenza del sistema. Il variant Tailwind `dark:` è legato a `[data-theme="dark"]`.

**Spazio di lavoro.** Chi ha il cookie `token` e apre `/`, `/login` o `/register` viene reindirizzato a `/dashboard` da `proxy.ts`. Dashboard e Impostazioni condividono `components/WorkspaceShell.tsx` (sidebar, intestazione con ricerca, tema e notifiche, navigazione mobile).

## Pubblicazione

`lib/publishing/ayrshare.ts` parla con Ayrshare: un profilo Ayrshare per ogni gruppo di account (`publishing_profiles.profile_key`), link firmato per collegare i social, `POST /post` per pubblicare. `POST /api/publishing/posts` raggruppa gli account scelti per gruppo e chiama Ayrshare in parallelo, poi salva esito e contenuto in `publications`.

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
| Lingua | Cookie `nb_lang`, `nb_lang_src` | `proxy.ts`, `lib/i18n/config.ts` |
| Tema | `localStorage`, chiave `nb_theme` (assente = come il sistema) | `lib/theme.ts` |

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
