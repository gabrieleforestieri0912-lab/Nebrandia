# Design di Nebrandia

## Idea

Nebrandia parla a persone che ci mettono la faccia. Il sito non deve sembrare un tool di analytics generico: mostra subito l'oggetto concreto del lavoro, una **settimana editoriale** già pianificata, e tiene tutto il resto calmo e ordinato. Una sola cosa memorabile per pagina, il resto in secondo piano.

Principi:

1. **Un solo momento animato al caricamento.** Nella home è la board dell'hero: i contenuti "cadono" nei giorni e la linea di copertura si disegna. Le altre animazioni rispondono a un'azione dell'utente (hover, schede, FAQ, dialog).
2. **Le strutture portano informazione.** I numeri compaiono solo dove c'è una sequenza vera (il metodo in quattro passaggi, le versioni del changelog). Niente etichette maiuscole sopra i titoli, niente card identiche ripetute: si usano elenchi con righe sottili, schede e tabelle.
3. **Il colore ha un compito.** I colori vengono dal logo: la fiamma arancione indica l'azione principale e lo stato attivo; la marea ciano è il secondo colore (dati, pilastri, tema scuro); l'inchiostro dà profondità alle sezioni scure.
4. **Testi in prima persona plurale, frasi brevi, verbi concreti.** I pulsanti dicono cosa succede ("Crea il tuo brand kit", "Aggiungi al calendario").

## Colori

I token sono variabili CSS in `app/globals.css`: `:root` definisce il tema chiaro, `[data-theme="dark"]` lo scuro. Le utility Tailwind (`text-ink`, `bg-paper`, `border-line`…) puntano alle variabili, quindi un componente scritto con i token funziona in entrambi i temi senza classi `dark:`.

| Token | Chiaro | Scuro | Uso |
|---|---|---|---|
| `ink` | `#0C1626` | `#E9EFF6` | Testo principale |
| `ink-2` | `#1B2840` | `#C3CEDC` | Testo forte secondario |
| `mist` | `#F5F7FA` | `#07101C` | Fondo pagina |
| `paper` | `#FFFFFF` | `#0E1828` | Superfici, pannelli, dialog |
| `slate` | `#586377` | `#94A2B6` | Testo secondario |
| `line` | `#DDE3EB` | `#1F2D42` | Bordi e divisori |
| `night` / `night-2` | `#0B1524` / `#15233A` | `#0F1C2F` / `#182945` | Sezioni scure (CTA, pannello auth) |
| `snow` | `#EEF3F8` | `#EEF3F8` | Testo sulle sezioni scure |
| `flame` | `#FF5A1F` | `#FF6A33` | Colore firma: CTA, stato attivo |
| `flame-deep` | `#E2440D` | `#FF5A1F` | Hover delle CTA |
| `tide` | `#0FA9C6` | `#2EC4DF` | Secondo colore: dati, cursori, tema scuro |
| `cobalt` | `#1663C7` | `#4F8FE8` | Terzo colore dei dati |

Regole pratiche per lo spazio di lavoro:

- Per le sfumature usa l'inchiostro con opacità (`bg-ink/5`, `border-ink/10`): si inverte da solo con il tema.
- Testo su un fondo pieno colorato (`bg-flame`, gradienti delle piattaforme) resta `text-white`.
- Niente `bg-night` per pannelli e dialog: usa `bg-paper`.

Colori dei pilastri (`PILLAR_COLORS` in `lib/brand-store.ts`): `#FF5A1F`, `#0FA9C6`, `#F2B84B`, `#5CC8A8`, `#7DA7F5`.

## Tipografia

- **Bricolage Grotesque** (`--font-bricolage`, classe `font-display`) per titoli e numeri: pesi 600–800, interlinea stretta, tracking negativo.
- **Geist** (`--font-geist-sans`) per testo e interfaccia.

Scala:

| Classe | Dimensione | Uso |
|---|---|---|
| `.nb-h1` | `clamp(2.6rem, 5.6vw, 4.9rem)`, 700, -0.045em | Titolo della pagina |
| `.nb-h2` | `clamp(2rem, 4vw, 3.25rem)`, 700, -0.035em | Titolo di sezione |
| `.nb-h3` | `1.375rem`, 600 | Sottotitoli |
| `.nb-lede` | `clamp(1.05rem, 1.4vw, 1.25rem)`, max 34rem | Paragrafo introduttivo |

Le righe di testo restano sotto gli 80 caratteri (`max-w-xl`, `max-w-2xl`).

## Tema

- `lib/theme.ts`: `THEME_SCRIPT` (eseguito in `<head>` prima del paint), `applyTheme('light' | 'dark' | 'system')`, `subscribeTheme`.
- `components/ThemeToggle.tsx`: interruttore sole/luna e hook `useTheme()`. Il disco scorre e cambia colore (fiamma con il sole, marea con la luna).
- Durante il cambio di tema la classe `.nb-theme-switching` anima per 400 ms colori e fondi; con `prefers-reduced-motion` il cambio è immediato.

## Componenti CSS (`app/globals.css`)

Tutte le classi `nb-*` sono in `@layer components`, quindi le utility Tailwind possono sovrascriverle (`h-10`, `hidden`, `sm:inline-flex`).

- `.nb-container`: larghezza massima 76rem con padding laterale.
- `.nb-section`: spaziatura verticale delle sezioni.
- `.nb-btn` con varianti `--primary` (corallo), `--ink`, `--ghost`, `--light`. Hover: sollevamento di 2px, ombra colorata, icona `.nb-btn__icon` che si sposta di 3px.
- `.nb-link`: sottolineatura che si disegna da sinistra al passaggio del mouse.
- `.nb-panel`: superficie bianca con bordo `line`, raggio 1.25rem e ombra tinta d'inchiostro.
- `.nb-row`: riga di elenco che si illumina e rientra all'hover, con freccia che appare.
- `.nb-chip`: chip della board che si solleva e ruota leggermente.
- `.nb-dark`: sezione scura.
- Animazioni: `.nb-rise` (entrata), `.nb-drop` (chip della board), `.nb-draw` (linea SVG). Tutte disattivate con `prefers-reduced-motion`.

Raggi: pulsanti 0.8rem, chip 0.5rem, pannelli 1.25rem, blocchi grandi (prezzi, CTA) 1.5–1.75rem.

## Logo

Il marchio arancione-ciano: `public/nebrandia-mark.webp` (usato in pagina) e `public/nebrandia-mark.png` (manifest, JSON-LD). Le favicon sono `app/icon.png` (64px) e `app/apple-icon.png` (180px), generate dallo stesso file.

`components/brand/Logo.tsx` esporta `BrandMark` (solo marchio) e `Logo` (marchio e nome, ruota leggermente all'hover). La banda CTA della landing usa il marchio grande che esce dal bordo in basso a destra: è il momento "forte" della pagina, il resto resta sobrio.

## Accessibilità

- Focus visibile su tutti gli elementi interattivi (anello fiamma).
- Schede del tour con `role="tablist"`, `aria-selected`, `aria-controls`.
- FAQ con `aria-expanded`; dialog del calendario con `role="dialog"` e `aria-modal`, chiusura con Esc o clic fuori.
- La board dell'hero è un'illustrazione: ha `role="img"` e un'etichetta descrittiva.
- Contrasto: testo `slate` su `mist` supera AA per il corpo del testo.
