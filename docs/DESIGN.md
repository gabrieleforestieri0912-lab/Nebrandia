# Design di Nebrandia

## Idea

Nebrandia parla a persone che ci mettono la faccia. Il sito non deve sembrare un tool di analytics generico: mostra subito l'oggetto concreto del lavoro, una **settimana editoriale** già pianificata, e tiene tutto il resto calmo e ordinato. Una sola cosa memorabile per pagina, il resto in secondo piano.

Principi:

1. **Un solo momento animato al caricamento.** Nella home è la board dell'hero: i contenuti "cadono" nei giorni e la linea di copertura si disegna. Le altre animazioni rispondono a un'azione dell'utente (hover, schede, FAQ, dialog).
2. **Le strutture portano informazione.** I numeri compaiono solo dove c'è una sequenza vera (il metodo in quattro passaggi, le versioni del changelog). Niente etichette maiuscole sopra i titoli, niente card identiche ripetute: si usano elenchi con righe sottili, schede e tabelle.
3. **Il colore ha un compito.** Il corallo indica l'azione principale e lo stato attivo; il glicine è il secondo colore dei dati e dei pilastri; l'inchiostro dà profondità alle sezioni scure.
4. **Testi in prima persona plurale, frasi brevi, verbi concreti.** I pulsanti dicono cosa succede ("Crea il tuo brand kit", "Aggiungi al calendario").

## Colori

| Token | Hex | Uso |
|---|---|---|
| `ink` / `--nb-ink` | `#17142B` | Testo, sezioni scure, sidebar della dashboard |
| `ink-2` / `--nb-ink-2` | `#262241` | Pannelli su fondo scuro |
| `mist` / `--nb-mist` | `#F1F1F6` | Fondo pagina |
| `paper` / `--nb-paper` | `#FFFFFF` | Superfici, pannelli |
| `coral` / `--nb-coral` | `#E4405F` | Colore firma: CTA, stato attivo, evidenze |
| `coral-deep` | `#C42A4A` | Hover delle CTA |
| `wisteria` / `--nb-wisteria` | `#B9AEF2` | Accento secondario, dati, cursori |
| `slate` / `--nb-slate` | `#5F5B76` | Testo secondario |
| `line` / `--nb-line` | `#DEDCE8` | Bordi e divisori |

La dashboard usa lo stesso sistema in versione scura: fondo `#120F22`, sidebar `#17142B`, testo bianco con opacità 85/55/40%.

Colori dei pilastri (`PILLAR_COLORS` in `lib/brand-store.ts`): `#E4405F`, `#B9AEF2`, `#F2B84B`, `#5CC8A8`, `#7DA7F5`.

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

`public/nebrandia.svg` e `components/brand/Logo.tsx`: una "N" chiara su tessera inchiostro, con la diagonale in corallo e un punto glicine in alto a destra. Il punto è la "stella" del nome (nebula + brand). Il componente `Logo` ruota leggermente il marchio all'hover.

## Accessibilità

- Focus visibile su tutti gli elementi interattivi (anello corallo).
- Schede del tour con `role="tablist"`, `aria-selected`, `aria-controls`.
- FAQ con `aria-expanded`; dialog del calendario con `role="dialog"` e `aria-modal`, chiusura con Esc o clic fuori.
- La board dell'hero è un'illustrazione: ha `role="img"` e un'etichetta descrittiva.
- Contrasto: testo `slate` su `mist` supera AA per il corpo del testo.
