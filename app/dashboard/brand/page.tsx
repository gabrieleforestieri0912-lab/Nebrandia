'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Check, Copy, Plus, Trash2, CalendarDays } from 'lucide-react'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { useLanguage, useTx } from '@/context/LanguageContext'
import {
  BrandKit,
  PILLAR_COLORS,
  TONE_AXES,
  brandKitCompletion,
  buildBios,
  emptyBrandKitFor,
  positioningSentence,
  uid,
  useLocalStore,
} from '@/lib/brand-store'

const field =
  'w-full rounded-xl border border-ink/10 bg-ink/[0.04] px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink/30 outline-none transition-colors hover:border-ink/20 focus:border-tide focus:bg-ink/[0.06]'

function Section({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-ink/[0.08] bg-ink/[0.02] p-6 sm:p-7">
      <h2 className="font-display text-xl font-semibold tracking-tight text-ink">{title}</h2>
      <p className="mt-1 text-sm text-ink/50">{hint}</p>
      <div className="mt-6 space-y-4">{children}</div>
    </section>
  )
}

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm text-ink/70">
      {children}
    </label>
  )
}

export default function BrandKitPage() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const { language } = useLanguage()
  const tx = useTx()
  const [kit, setKit, ready] = useLocalStore<BrandKit>('brandkit', user?.id, emptyBrandKitFor(language))
  const [copied, setCopied] = useState<string | null>(null)

  const update = <K extends keyof BrandKit>(k: K, v: BrandKit[K]) =>
    setKit((prev) => ({ ...prev, [k]: v, updatedAt: new Date().toISOString() }))

  const sentence = positioningSentence(kit, language)
  const bios = useMemo(() => buildBios(kit, language), [kit, language])
  const completion = brandKitCompletion(kit)

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(id)
      setTimeout(() => setCopied(null), 1600)
    } catch {
      showToast(tx({ it: "Copia non riuscita: seleziona il testo e copialo a mano.", en: "Couldn’t copy. Select the text and copy it by hand." }), 'error')
    }
  }

  const addPillar = () => {
    if (kit.pillars.length >= 5) return
    update('pillars', [
      ...kit.pillars,
      { id: uid(), name: '', description: '', color: PILLAR_COLORS[kit.pillars.length % PILLAR_COLORS.length] },
    ])
  }

  if (!ready) {
    return (
      <ProtectedRoute>
        <div className="h-96 animate-pulse rounded-2xl bg-ink/[0.03]" />
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="space-y-8">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">Brand kit</h1>
            <p className="mt-2 max-w-xl text-ink/55">
              {tx({
                it: 'Chi sei, per chi e come parli. Lo studio AI e il calendario usano queste risposte. Le modifiche si salvano da sole.',
                en: 'Who you are, who you’re for and how you talk. The AI studio and the calendar use these answers. Changes save on their own.',
              })}
            </p>
          </div>
          <div className="min-w-[200px]">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-ink/60">{tx({ it: "Completezza", en: "Complete" })}</span>
              <span className="font-display text-lg font-bold text-ink">{completion}%</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-flame transition-[width] duration-500"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
          <div className="space-y-6">
            <Section title={tx({ it: "Chi sei", en: "Who you are" })} hint={tx({ it: "Come vuoi essere presentato in una riga.", en: "How you want to be introduced, in one line." })}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="bk-name">{tx({ it: "Nome pubblico", en: "Public name" })}</Label>
                  <input id="bk-name" className={field} value={kit.name} onChange={(e) => update('name', e.target.value)} placeholder="Giulia Rossi" />
                </div>
                <div>
                  <Label htmlFor="bk-role">{tx({ it: "Ruolo", en: "Role" })}</Label>
                  <input id="bk-role" className={field} value={kit.role} onChange={(e) => update('role', e.target.value)} placeholder={tx({ it: "Illustratrice freelance", en: "Freelance illustrator" })} />
                </div>
              </div>
            </Section>

            <Section title={tx({ it: "Posizionamento", en: "Positioning" })} hint={tx({ it: "Quattro risposte brevi. Sotto vedi la frase che ne esce.", en: "Four short answers. The sentence they make appears below." })}>
              <div>
                <Label htmlFor="bk-aud">{tx({ it: "Chi aiuti?", en: "Who do you help?" })}</Label>
                <input id="bk-aud" className={field} value={kit.audience} onChange={(e) => update('audience', e.target.value)} placeholder={tx({ it: "i freelance creativi", en: "creative freelancers" })} />
              </div>
              <div>
                <Label htmlFor="bk-out">{tx({ it: "A ottenere cosa?", en: "To get what?" })}</Label>
                <input id="bk-out" className={field} value={kit.outcome} onChange={(e) => update('outcome', e.target.value)} placeholder={tx({ it: "farsi pagare il giusto", en: "get paid what they’re worth" })} />
              </div>
              <div>
                <Label htmlFor="bk-met">{tx({ it: "Grazie a cosa? (il tuo metodo o la tua esperienza)", en: "Through what? (your method or experience)" })}</Label>
                <input id="bk-met" className={field} value={kit.method} onChange={(e) => update('method', e.target.value)} placeholder={tx({ it: "dieci anni di preventivi e trattative", en: "ten years of quotes and negotiations" })} />
              </div>
              <div>
                <Label htmlFor="bk-pro">{tx({ it: "Senza quale problema?", en: "Without which problem?" })}</Label>
                <input id="bk-pro" className={field} value={kit.problem} onChange={(e) => update('problem', e.target.value)} placeholder={tx({ it: "sembrare venditori", en: "sounding salesy" })} />
              </div>
              <blockquote className="rounded-xl border-l-2 border-flame bg-ink/[0.03] px-5 py-4 font-display text-lg leading-snug text-ink">
                {sentence || <span className="text-ink/35">{tx({ it: "La tua frase di posizionamento apparirà qui.", en: "Your positioning sentence will appear here." })}</span>}
              </blockquote>
            </Section>

            <Section title={tx({ it: "Tono di voce", en: "Tone of voice" })} hint={tx({ it: "Sposta i cursori verso il modo in cui parli davvero.", en: "Move the sliders toward how you actually talk." })}>
              {TONE_AXES.map((axis) => (
                <div key={axis.id}>
                  <div className="mb-2 flex justify-between text-sm text-ink/60">
                    <span>{tx(axis.left)}</span>
                    <span>{tx(axis.right)}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={kit.tone[axis.id]}
                    aria-label={tx({ it: `${axis.left.it} o ${axis.right.it}`, en: `${axis.left.en} or ${axis.right.en}` })}
                    onChange={(e) => update('tone', { ...kit.tone, [axis.id]: Number(e.target.value) })}
                    className="w-full accent-tide cursor-pointer"
                  />
                </div>
              ))}
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                <div>
                  <Label htmlFor="bk-words">{tx({ it: "Parole ed espressioni che usi", en: "Words and phrases you use" })}</Label>
                  <textarea id="bk-words" rows={3} className={field} value={kit.words} onChange={(e) => update('words', e.target.value)} placeholder={tx({ it: "onesto, su misura, ti spiego perché", en: "honest, tailored, here’s why" })} />
                </div>
                <div>
                  <Label htmlFor="bk-avoid">{tx({ it: "Parole da evitare", en: "Words to avoid" })}</Label>
                  <textarea id="bk-avoid" rows={3} className={field} value={kit.avoid} onChange={(e) => update('avoid', e.target.value)} placeholder={tx({ it: "guru, hack, segreto", en: "guru, hack, secret" })} />
                </div>
              </div>
            </Section>

            <Section title={tx({ it: "Pilastri di contenuto", en: "Content pillars" })} hint={tx({ it: "Da tre a cinque temi su cui torni sempre. Li ritrovi nel calendario.", en: "Three to five themes you keep coming back to. You’ll find them in the calendar." })}>
              <ul className="space-y-3">
                {kit.pillars.map((p, i) => (
                  <li key={p.id} className="group grid grid-cols-[auto_1fr_auto] items-start gap-3 rounded-xl border border-ink/[0.06] bg-ink/[0.02] p-3">
                    <button
                      type="button"
                      aria-label={tx({ it: "Cambia colore", en: "Change colour" })}
                      onClick={() => {
                        const next = PILLAR_COLORS[(PILLAR_COLORS.indexOf(p.color) + 1) % PILLAR_COLORS.length]
                        update('pillars', kit.pillars.map((x) => (x.id === p.id ? { ...x, color: next } : x)))
                      }}
                      className="mt-2.5 h-5 w-5 rounded-full ring-2 ring-ink/10 transition-transform hover:scale-125"
                      style={{ background: p.color }}
                    />
                    <div className="grid gap-2 sm:grid-cols-[200px_1fr]">
                      <input
                        aria-label={tx({ it: `Nome pilastro ${i + 1}`, en: `Pillar ${i + 1} name` })}
                        className={field + ' py-2'}
                        value={p.name}
                        placeholder={tx({ it: "Nome", en: "Name" })}
                        onChange={(e) => update('pillars', kit.pillars.map((x) => (x.id === p.id ? { ...x, name: e.target.value } : x)))}
                      />
                      <input
                        aria-label={tx({ it: `Descrizione pilastro ${i + 1}`, en: `Pillar ${i + 1} description` })}
                        className={field + ' py-2'}
                        value={p.description}
                        placeholder={tx({ it: "Di cosa parli in questo pilastro", en: "What this pillar is about" })}
                        onChange={(e) => update('pillars', kit.pillars.map((x) => (x.id === p.id ? { ...x, description: e.target.value } : x)))}
                      />
                    </div>
                    <button
                      type="button"
                      aria-label={tx({ it: `Elimina pilastro ${p.name || i + 1}`, en: `Delete pillar ${p.name || i + 1}` })}
                      onClick={() => update('pillars', kit.pillars.filter((x) => x.id !== p.id))}
                      className="mt-1.5 grid h-9 w-9 place-items-center rounded-lg text-ink/40 transition-colors hover:bg-flame/15 hover:text-flame"
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
              {kit.pillars.length < 5 && (
                <button
                  type="button"
                  onClick={addPillar}
                  className="inline-flex items-center gap-2 rounded-xl border border-dashed border-ink/20 px-4 py-2.5 text-sm text-ink/70 transition-colors hover:border-tide hover:text-ink"
                >
                  <Plus size={16} /> {tx({ it: 'Aggiungi pilastro', en: 'Add a pillar' })}
                </button>
              )}
            </Section>
          </div>

          <aside className="space-y-6 xl:sticky xl:top-24 xl:self-start">
            <section className="rounded-2xl border border-line bg-mist p-6 text-ink">
              <h2 className="font-display text-xl font-bold tracking-tight">{tx({ it: "Bio pronte", en: "Ready-made bios" })}</h2>
              <p className="mt-1 text-sm text-slate">{tx({ it: "Generate dal tuo brand kit. Copiale e adattale.", en: "Built from your brand kit. Copy them and adjust." })}</p>
              <ul className="mt-5 space-y-4">
                {(Object.keys(bios) as (keyof typeof bios)[]).map((k) => (
                  <li key={k} className="rounded-xl border border-line bg-paper p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium capitalize">{k === 'tiktok' ? 'TikTok' : k === 'youtube' ? 'YouTube' : k === 'linkedin' ? 'LinkedIn' : 'Instagram'}</span>
                      <button
                        type="button"
                        onClick={() => copy(k, bios[k])}
                        disabled={!bios[k]}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-slate transition-colors hover:bg-night hover:text-white disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate"
                      >
                        {copied === k ? <Check size={13} /> : <Copy size={13} />}
                        {copied === k ? tx({ it: "Copiata", en: "Copied" }) : tx({ it: "Copia", en: "Copy" })}
                      </button>
                    </div>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed">
                      {bios[k] || <span className="text-slate">{tx({ it: "Compila il posizionamento per vedere la bio.", en: "Fill in your positioning to see the bio." })}</span>}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <Link
              href="/dashboard/calendar"
              className="group flex items-center justify-between rounded-2xl border border-ink/10 bg-ink/[0.02] p-5 transition-all hover:-translate-y-0.5 hover:border-tide/50"
            >
              <span>
                <span className="block font-display text-lg font-semibold text-ink">{tx({ it: "Pianifica la settimana", en: "Plan the week" })}</span>
                <span className="text-sm text-ink/50">{tx({ it: "Usa i tuoi pilastri nel calendario", en: "Use your pillars in the calendar" })}</span>
              </span>
              <CalendarDays className="text-ink/50 transition-colors group-hover:text-tide" />
            </Link>
          </aside>
        </div>
      </div>
    </ProtectedRoute>
  )
}
